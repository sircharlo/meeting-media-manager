// UI Automation helper behind M³'s Zoom Meeting Manager (Windows only).
//
// zoom-helper.ps1 compiles this file with Windows PowerShell's built-in C#
// compiler (C# 5: no string interpolation, `?.`, `nameof` or expression
// bodies), so M³ needs nothing installed beyond Windows itself.
//
// Protocol: one JSON request per line on stdin, one JSON reply per line on
// stdout, logs on stderr. No network port is opened. Requests are handled
// one at a time, which also keeps two actions from stealing each other's
// focus or closing each other's menus.
//
// Zoom Workplace 7 exposes no control IDs, and every visible name is in the
// user's Zoom language. So controls are found only by things that are the
// same in every language:
// - the keyboard shortcuts Zoom appends to button names ("..., Alt+A" for
//   the microphone, "Alt+V" video, "Alt+M" mute everyone);
// - window classes (the join-audio dialog, the mute-everyone dialog, menus);
// - control types and their order in a dialog or menu;
// - titles M³ controls (its media window) or that the user captured in M³'s
//   settings (the microphone and video buttons in each state, the Share
//   entry).
//
// Controls are pressed without moving the user's mouse: through UI
// Automation (Invoke, Toggle, or a control's default action), or else
// through mouse and key messages sent to Zoom's own windows, which Zoom's
// popups take. A real click is the last resort, for a control Zoom answers
// none of those ways. Zoom still brings itself forward when its buttons
// are pressed, so each request gives the focus back afterwards.
//
// It uses the native COM UI Automation API (through an interop assembly
// zoom-helper.ps1 generates from Windows' own UIAutomationCore.dll): the
// managed System.Windows.Automation API is over ten times slower on Zoom's
// windows.

using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using Interop.UIAutomationClient;

namespace M3.ZoomHelper
{
    public class ZoomActionError : Exception
    {
        public ZoomActionError(string message) : base(message) { }

        /// <summary>A failure that also says what the action found in Zoom
        /// (see Seen).</summary>
        public ZoomActionError(string message, Dictionary<string, object> seen) : base(message)
        {
            Seen = seen;
        }

        /// <summary>What the action found in Zoom, for M3's reports: added to
        /// the failure's snapshot (see Snapshot), key by key.</summary>
        public Dictionary<string, object> Seen { get; private set; }
    }

    /// <summary>An element with the properties this helper reads, fetched in
    /// one round trip through a UI Automation cache request.</summary>
    public sealed class El
    {
        public readonly IUIAutomationElement Raw;
        public readonly string Name;
        public readonly int ControlType;
        public readonly string ClassName;
        public readonly tagRECT Rect;

        public El(IUIAutomationElement raw)
        {
            Raw = raw;
            Name = raw.CachedName ?? "";
            ControlType = raw.CachedControlType;
            ClassName = raw.CachedClassName ?? "";
            Rect = raw.CachedBoundingRectangle;
        }

        public int CenterX { get { return (Rect.left + Rect.right) / 2; } }
        public int CenterY { get { return (Rect.top + Rect.bottom) / 2; } }
        public int Area { get { return Math.Max(0, Rect.right - Rect.left) * Math.Max(0, Rect.bottom - Rect.top); } }
    }

    internal static class Native
    {
        public delegate bool EnumWindowsProc(IntPtr hwnd, IntPtr lParam);

        [DllImport("user32.dll")] public static extern bool SetProcessDpiAwarenessContext(IntPtr value);
        [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc callback, IntPtr lParam);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetClassName(IntPtr hwnd, StringBuilder buffer, int max);
        [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr hwnd, StringBuilder buffer, int max);
        [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hwnd, out Rect rect);
        [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr hwnd, IntPtr after, int x, int y, int width, int height, uint flags);
        [DllImport("user32.dll")] public static extern IntPtr WindowFromPoint(Point point);
        [DllImport("user32.dll")] public static extern IntPtr GetAncestor(IntPtr hwnd, uint flags);
        [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr hwnd, int index);
        [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hwnd, int command);
        [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hwnd, IntPtr processId);
        [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint processId);
        [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint attach, uint attachTo, bool doAttach);
        [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();
        [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr hwnd);
        [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int key);
        [DllImport("user32.dll")] public static extern IntPtr MonitorFromWindow(IntPtr hwnd, uint flags);
        [DllImport("user32.dll")] public static extern IntPtr MonitorFromRect(ref Rect rect, uint flags);
        [DllImport("user32.dll")] public static extern bool GetMonitorInfo(IntPtr monitor, ref MonitorInfo info);
        [DllImport("user32.dll")] public static extern bool GetWindowPlacement(IntPtr hwnd, ref WindowPlacement placement);
        [DllImport("user32.dll")] public static extern bool SetWindowPlacement(IntPtr hwnd, ref WindowPlacement placement);
        [DllImport("dwmapi.dll")] public static extern int DwmGetWindowAttribute(IntPtr hwnd, int attribute, out Rect value, int size);
        // Windows 10 2004 and later only (see IsArranged).
        [DllImport("user32.dll")] public static extern bool IsWindowArranged(IntPtr hwnd);

        /// <summary>Brings a window to the front. Windows only lets the
        /// foreground app hand focus over, so this briefly shares the
        /// foreground window's input state. (The usual trick of tapping Alt
        /// must not be used: in Zoom a lone Alt toggles its "Always show
        /// meeting controls" setting.)</summary>
        public static void BringToFront(IntPtr handle)
        {
            var foreground = GetForegroundWindow();
            if (foreground == handle) return;
            var foregroundThread = GetWindowThreadProcessId(foreground, IntPtr.Zero);
            var thisThread = GetCurrentThreadId();
            var attached = foregroundThread != 0 && foregroundThread != thisThread &&
                AttachThreadInput(thisThread, foregroundThread, true);
            try
            {
                BringWindowToTop(handle);
                SetForegroundWindow(handle);
            }
            finally
            {
                if (attached) AttachThreadInput(thisThread, foregroundThread, false);
            }
        }
        [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
        [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr hwnd, uint msg, IntPtr wParam, IntPtr lParam);
        [DllImport("user32.dll")] public static extern IntPtr SendMessage(IntPtr hwnd, uint msg, IntPtr wParam, IntPtr lParam);
        [DllImport("user32.dll")] public static extern bool ScreenToClient(IntPtr hwnd, ref Point point);
        [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr parent, EnumWindowsProc callback, IntPtr lParam);
        [DllImport("user32.dll")] public static extern IntPtr ChildWindowFromPointEx(IntPtr parent, Point point, uint flags);
        public const uint WmKeyDown = 0x0100;
        public const uint WmKeyUp = 0x0101;
        public const uint WmMouseMove = 0x0200;
        public const uint WmLButtonDown = 0x0201;
        public const uint WmLButtonUp = 0x0202;
        public const uint WmLButtonDblClk = 0x0203;
        public const uint WmMouseWheel = 0x020A;
        public const uint WmNull = 0x0000;
        public const uint SmtoAbortIfHung = 0x0002;
        [DllImport("user32.dll")] public static extern IntPtr SendMessageTimeout(IntPtr hwnd, uint msg, UIntPtr wParam, IntPtr lParam, uint flags, uint timeoutMs, out UIntPtr result);
        public const int MkLButton = 0x0001;
        public const uint CwpSkipInvisible = 0x0001;
        public const uint CwpSkipTransparent = 0x0004;
        [DllImport("user32.dll")] public static extern bool GetCursorPos(out Point point);

        [StructLayout(LayoutKind.Sequential)]
        public struct Point
        {
            public int X;
            public int Y;
        }

        [StructLayout(LayoutKind.Sequential)]
        public struct Rect
        {
            public int Left;
            public int Top;
            public int Right;
            public int Bottom;
        }
        [StructLayout(LayoutKind.Sequential)]
        public struct MonitorInfo
        {
            public int Size;
            public Rect Monitor;
            public Rect Work;
            public uint Flags;
        }

        [StructLayout(LayoutKind.Sequential)]
        public struct WindowPlacement
        {
            public int Length;
            public int Flags;
            public int ShowCommand;
            public Point MinPosition;
            public Point MaxPosition;
            public Rect Normal;
        }
        [DllImport("user32.dll")] public static extern void mouse_event(uint flags, int dx, int dy, uint data, UIntPtr extra);
        [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);

        public static readonly IntPtr DpiAwarenessPerMonitorV2 = new IntPtr(-4);
        // SW_SHOWNOACTIVATE: restores a minimized or maximized window without
        // activating it. (SwShowNoActivate below is SW_SHOWNA.)
        public const int SwRestoreNoActivate = 4;
        public const int SwShowNormal = 1;
        public const int SwShowNoActivate = 8;
        public const int SwRestore = 9;
        public const uint SwpNoZOrder = 0x0004;
        public const int DwmwaExtendedFrameBounds = 9;
        public const uint MonitorDefaultToNearest = 2;
        public const uint KeyExtended = 0x0001;
        public const byte VkShift = 0x10;
        public const byte VkControl = 0x11;
        public const byte VkLeftWindows = 0x5B;
        public const byte VkRightWindows = 0x5C;
        public const byte VkLeft = 0x25;
        public const byte VkRight = 0x27;
        public const uint MouseLeftDown = 0x0002;
        public const uint MouseLeftUp = 0x0004;
        public const uint MouseWheel = 0x0800;
        public const int WheelDelta = 120;
        public static readonly IntPtr HwndTopmost = new IntPtr(-1);
        public static readonly IntPtr HwndNoTopmost = new IntPtr(-2);
        public const uint GaRoot = 2;
        public const int GwlStyle = -16;
        public const int WsCaption = 0x00C00000;
        public const int GwlExStyle = -20;
        public const int WsExTopmost = 0x0008;
        public const uint SwpNoSize = 0x0001;
        public const uint SwpNoMove = 0x0002;
        public const uint SwpNoActivate = 0x0010;
        public const uint KeyUp = 0x0002;
        public const byte VkMenu = 0x12; // Alt
        public const byte VkEscape = 0x1B;
        public const byte VkSpace = 0x20;
    }

    public static class Uia
    {
        // UI Automation property, control type and pattern IDs.
        public const int NameProperty = 30005;
        public const int ControlTypeProperty = 30003;
        public const int ClassNameProperty = 30012;
        public const int BoundingRectangleProperty = 30001;
        public const int ButtonType = 50000;
        public const int CheckBoxType = 50002;
        public const int EditType = 50004;
        public const int ListItemType = 50007;
        public const int ListType = 50008;
        public const int MenuItemType = 50011;
        public const int TabItemType = 50019;
        public const int TextType = 50020;
        public const int SplitButtonType = 50031;
        public const int PaneType = 50033;
        public const int ComboBoxType = 50003;
        public const int DataItemType = 50029;
        public const int DocumentType = 50030;
        public const int GroupType = 50026;
        public const int HyperlinkType = 50005;
        public const int ImageType = 50006;
        public const int RadioButtonType = 50013;
        public const int SliderType = 50016;
        public const int ToolBarType = 50021;
        public const int TreeItemType = 50024;
        public const int InvokePattern = 10000;
        public const int LegacyIAccessiblePattern = 10018;
        public const int ScrollItemPattern = 10017;
        public const int SelectionItemPattern = 10010;
        public const int TogglePattern = 10015;

        public static readonly CUIAutomation8 Automation = new CUIAutomation8();
        private static readonly IUIAutomationCacheRequest Cache = CreateCache();

        private static IUIAutomationCacheRequest CreateCache()
        {
            var cache = Automation.CreateCacheRequest();
            cache.AddProperty(NameProperty);
            cache.AddProperty(ControlTypeProperty);
            cache.AddProperty(ClassNameProperty);
            cache.AddProperty(BoundingRectangleProperty);
            return cache;
        }

        public static El FromHandle(IntPtr handle)
        {
            return new El(Automation.ElementFromHandleBuildCache(handle, Cache));
        }

        public static List<El> Descendants(El root, int controlType)
        {
            return FindAll(root, controlType == 0
                ? Automation.CreateTrueCondition()
                : Automation.CreatePropertyCondition(ControlTypeProperty, controlType));
        }

        /// <summary>The descendants of any of these control types.</summary>
        public static List<El> Descendants(El root, int[] controlTypes)
        {
            var condition = Automation.CreatePropertyCondition(ControlTypeProperty, controlTypes[0]);
            for (int i = 1; i < controlTypes.Length; i++)
                condition = Automation.CreateOrCondition(condition, Automation.CreatePropertyCondition(ControlTypeProperty, controlTypes[i]));
            return FindAll(root, condition);
        }

        const int ReadAttempts = 5;
        const int ReadRetryMs = 60;

        /// <summary>What matches below an element. While Zoom draws a panel,
        /// what's found can fail to be read for a moment (COMException
        /// 0x80040201, as the participants list opens): the whole is read
        /// again then, or the action would fail over it.</summary>
        static List<El> FindAll(El root, IUIAutomationCondition condition)
        {
            for (int attempt = 1; ; attempt++)
            {
                try
                {
                    return ReadAll(root, condition);
                }
                catch (COMException)
                {
                    if (attempt == ReadAttempts) throw;
                    Thread.Sleep(ReadRetryMs);
                }
            }
        }

        static List<El> ReadAll(El root, IUIAutomationCondition condition)
        {
            var result = new List<El>();
            IUIAutomationElementArray found;
            try
            {
                found = root.Raw.FindAllBuildCache(TreeScope.TreeScope_Descendants, condition, Cache);
            }
            catch (Exception)
            {
                return result; // the element went away
            }
            if (found == null) return result;
            for (int i = 0; i < found.Length; i++) result.Add(new El(found.GetElement(i)));
            return result;
        }

        public static List<El> Descendants(El root)
        {
            return Descendants(root, 0);
        }

        public static El FirstByClass(El root, string className)
        {
            try
            {
                var condition = Automation.CreatePropertyCondition(ClassNameProperty, className);
                var found = root.Raw.FindFirstBuildCache(TreeScope.TreeScope_Descendants, condition, Cache);
                return found == null ? null : new El(found);
            }
            catch (Exception)
            {
                return null;
            }
        }
    }

    /// <summary>Names of Zoom's controls in the user's language, as M3 has
    /// learned them so far: sent with every request ("titles"), so controls
    /// are found by name rather than by Zoom's shortcuts, which the user may
    /// have changed. Whatever a request learns anew goes back in its reply
    /// ("learned") for M3 to keep.</summary>
    public static class Known
    {
        public static string MicOn;
        public static string MicOff;
        public static string JoinAudio;
        /// <summary>The Participants button's own name, as last found in the
        /// toolbar or picked by the user.</summary>
        public static string Participants;
        /// <summary>The participants panel's title ("Participants" in
        /// "Participants (5)"), which is also what Zoom calls its entry in
        /// "More", where the toolbar's button can read otherwise (see
        /// Helper.IsParticipantsName).</summary>
        public static string ParticipantsPanel;
        public static string MuteAll;
        public static string StopShare;
        public static readonly Dictionary<string, object> Learned = new Dictionary<string, object>();

        public static void Load(Dictionary<string, object> request)
        {
            Learned.Clear();
            object value;
            var titles = request.TryGetValue("titles", out value) ? value as Dictionary<string, object> : null;
            MicOn = Get(titles, "micOn");
            MicOff = Get(titles, "micOff");
            JoinAudio = Get(titles, "joinAudio");
            Participants = Get(titles, "participants");
            ParticipantsPanel = Get(titles, "participantsPanel");
            MuteAll = Get(titles, "muteAll");
            StopShare = Get(titles, "stopShare");
        }

        static string Get(Dictionary<string, object> titles, string key)
        {
            object value;
            if (titles == null || !titles.TryGetValue(key, out value) || value == null) return null;
            var title = Helper.FirstSegment(value.ToString());
            return title.Length == 0 ? null : title;
        }

        public static Dictionary<string, object> Titles()
        {
            return new Dictionary<string, object>
            {
                { "joinAudio", JoinAudio }, { "micOff", MicOff }, { "micOn", MicOn },
                { "muteAll", MuteAll }, { "participants", Participants },
                { "participantsPanel", ParticipantsPanel }, { "stopShare", StopShare },
            };
        }

        /// <summary>Remembers a name just seen, when it's news.</summary>
        public static void Learn(string key, string title)
        {
            if (string.IsNullOrEmpty(title)) return;
            switch (key)
            {
                case "joinAudio": if (JoinAudio == title) return; JoinAudio = title; break;
                case "participants": if (Participants == title) return; Participants = title; break;
                case "participantsPanel": if (ParticipantsPanel == title) return; ParticipantsPanel = title; break;
                case "muteAll": if (MuteAll == title) return; MuteAll = title; break;
                case "stopShare": if (StopShare == title) return; StopShare = title; break;
                default: return;
            }
            Learned[key] = title;
        }
    }

    /// <summary>Notices the user moving or resizing one of Zoom's windows
    /// themselves (by its title bar or borders, including Windows' snapping
    /// by mouse), by window class: Windows reports those, and only those, as
    /// move/size loops, never a program's own moves. M3 then leaves the
    /// window where the user put it rather than putting it back (see
    /// src/helpers/zoom-layout.ts). The hook needs a message loop, so it runs
    /// on a thread of its own, started by the first window-layout request.</summary>
    public static class MoveWatch
    {
        delegate void WinEventProc(IntPtr hook, uint eventType, IntPtr hwnd, int objectId, int childId, uint thread, uint time);

        [StructLayout(LayoutKind.Sequential)]
        struct Message
        {
            public IntPtr Window;
            public uint Id;
            public IntPtr WParam;
            public IntPtr LParam;
            public uint Time;
            public int X;
            public int Y;
        }

        [DllImport("user32.dll")] static extern IntPtr SetWinEventHook(uint min, uint max, IntPtr module, WinEventProc proc, uint processId, uint threadId, uint flags);
        [DllImport("user32.dll")] static extern int GetMessage(out Message message, IntPtr window, uint min, uint max);
        [DllImport("user32.dll")] static extern bool TranslateMessage(ref Message message);
        [DllImport("user32.dll")] static extern IntPtr DispatchMessage(ref Message message);

        const uint EventMoveSizeStart = 0x000A;
        const uint EventMoveSizeEnd = 0x000B;
        const uint OutOfContext = 0x0000;
        const uint SkipOwnProcess = 0x0002;

        // Kept here so the delegate outlives the native hook.
        static WinEventProc callback;
        static int started;
        // By window class: being moved now, and when it was last.
        static readonly Dictionary<string, bool> moving = new Dictionary<string, bool>();
        static readonly Dictionary<string, long> lastEndTicks = new Dictionary<string, long>();

        public static void Start(params string[] classNames)
        {
            if (Interlocked.Exchange(ref started, 1) == 1) return;
            var watched = new HashSet<string>(classNames);
            var thread = new Thread(() => Loop(watched));
            thread.IsBackground = true;
            thread.Start();
        }

        static void Loop(HashSet<string> watched)
        {
            callback = (hook, eventType, hwnd, objectId, childId, thread, time) =>
            {
                if (objectId != 0 || hwnd == IntPtr.Zero) return; // the window itself
                var buffer = new StringBuilder(256);
                Native.GetClassName(hwnd, buffer, buffer.Capacity);
                var className = buffer.ToString();
                if (!watched.Contains(className)) return;
                lock (moving)
                {
                    moving[className] = eventType == EventMoveSizeStart;
                    if (eventType == EventMoveSizeEnd) lastEndTicks[className] = DateTime.UtcNow.Ticks;
                }
            };
            SetWinEventHook(EventMoveSizeStart, EventMoveSizeEnd, IntPtr.Zero, callback, 0, 0, OutOfContext | SkipOwnProcess);
            Message message;
            while (GetMessage(out message, IntPtr.Zero, 0, 0) > 0)
            {
                TranslateMessage(ref message);
                DispatchMessage(ref message);
            }
        }

        /// <summary>Whether the user is moving or resizing a window of the
        /// class right now.</summary>
        public static bool Moving(string className)
        {
            lock (moving)
            {
                bool value;
                return moving.TryGetValue(className, out value) && value;
            }
        }

        /// <summary>How long ago the user last finished moving or resizing a
        /// window of the class, in milliseconds; null if they haven't since
        /// the helper started.</summary>
        public static object MillisecondsSinceMove(string className)
        {
            lock (moving)
            {
                long ticks;
                if (!lastEndTicks.TryGetValue(className, out ticks)) return null;
                return (long)TimeSpan.FromTicks(DateTime.UtcNow.Ticks - ticks).TotalMilliseconds;
            }
        }
    }

    public static class Helper
    {
        const string MeetingWindowClass = "ConfMultiTabContentWndClass";
        const string ControlPanelClass = "ZPControlPanelClass";
        const string JoinAudioDialogClass = "zJoinAudioWndClass";
        const string MuteAllDialogClass = "zChangeNameWndClass";
        const string HostUnmuteDialogClass = "ZPHostWithUnmutePrivacyWndClass";
        const string MenuClass = "WCN_ModelessWnd";
        const string MoreGridClass = "ZGridMultiLevelPopupWndClass";
        const string SharePickerClass = "ZPShareEntranceClass";
        const string ShareToolbarClass = "ZPFloatToolbarClass";
        const string ReactionPanelClass = "ZPReactionWndClass";
        // A panel popped out of the meeting window ("Open in new window"),
        // such as the participants panel, which Zoom then keeps opening there.
        const string PoppedOutPanelClass = "ZPlistPopupContainerWndClass";
        // The video thumbnail Zoom shows in place of the meeting window in
        // its mini view.
        const string FloatVideoClass = "ZPFloatVideoWndClass";
        // Zoom's annotation layer, laid over whatever is being shared, and
        // the annotate button it shows beside it.
        const string AnnotationLayerClass = "ZoomAnnoWindowWndClass";
        const string AnnotateButtonClass = "ZPAnnotateEntryPointClass";

        // Zoom's default shortcuts. They only help find a control the first
        // time: once a control's name (in the user's Zoom language) is
        // learned, it's found by name, so changed shortcuts don't matter.
        const string HotkeyVideo = "Alt+V";
        const string HotkeyMuteAll = "Alt+M";
        const string HotkeyParticipants = "Alt+U";
        const string HotkeyShare = "Alt+S";
        // Zoom's default for its plain Raise hand/Lower hand button, which it
        // shows instead of the Reactions button on accounts without reactions.
        const string HotkeyRaiseHand = "Alt+Y";
        // Toolbar buttons that are clearly neither Share nor React, and in two
        // cases must never be pressed to find out: End (Alt+Q) and Record
        // (Alt+R).
        static readonly string[] OtherButtonHotkeys = { "Alt+Q", "Alt+R", "Alt+H", "Alt+U", "Alt+I" };

        // A trailing "(Ctrl+Alt+Shift+A)" style shortcut in a control name.
        // Key names are matched by shape only, since Zoom may translate them
        // (e.g. "Strg" for Ctrl in German).
        // Japanese Zoom writes it with full-width brackets, "（Alt+I）".
        static readonly Regex TrailingHotkey = new Regex(@"[(（](?:[^()（）\s+]+\+)+[^()（）\s+]+[)）]\s*$");
        // Zoom 7 names its menu separators "4 of 17" in every language.
        static readonly Regex MenuSeparator = new Regex(@"^\d+ of \d+$");
        // "More" menu entries end with a translated "row R, column C N of M ..."
        static readonly Regex GridPositionSuffix = new Regex(@"^(.*?)\s+\S+\s+\d+,\s*\S+\s+\d+\s+\d+\s+\S+\s+\d+(?:\s.*)?$");
        static readonly Regex SectionHeader = new Regex(@"[(（]\d+[)）]");
        // The participants panel's heading, "Participants (3)" in every
        // language (full-width brackets in Japanese), with its title apart.
        static readonly Regex CountedTitle = new Regex(@"^(.*?)\s*[(（]\d+[)）]\s*$");
        // Any keyboard shortcut ("Alt+A", "Ctrl+Alt+Shift+A", "Strg+Umschalt+S").
        static readonly Regex AnyHotkey = new Regex(@"(?<![\w+])[\p{L}]+(?:\+[\p{L}\p{N}]+)+(?![\w+])");
        // The Reactions button's trailing "(Ctrl+Shift+Y)", matched by shape
        // like TrailingHotkey.
        static readonly Regex ReactHotkey = new Regex(@"[(（](?:[^()（）\s+]+\+){2}Y[)）]\s*$");


        // Buttons whose tops are this close (in pixels) count as one row.
        const int RowTolerance = 8;
        const int WaitTimeoutMs = 8000;
        // How long the microphone or camera button gets to change before it's
        // pressed again (see SetButtonState).
        const int RepressAfterMs = 3000;
        const int PollIntervalMs = 200;
        // How long the annotation layer gets to say which window is shared
        // before Zoom's own "Stop share" button is asked instead (StartShare).
        const int ShareWindowGraceMs = 1500;
        // How long Zoom's share picker gets to open before the press is
        // repeated (see OpenSharePickerAndWait).
        const int ShareRepressAfterMs = 3000;

        // --- Waiting and windows ---------------------------------------------

        static T WaitFor<T>(Func<T> read, Func<T, bool> done, int timeoutMs) where T : class
        {
            var deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
            while (true)
            {
                var value = read();
                if (done(value) || DateTime.UtcNow >= deadline) return value;
                Thread.Sleep(PollIntervalMs);
            }
        }

        static bool WaitUntil(Func<bool> condition, int timeoutMs)
        {
            var deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
            while (true)
            {
                if (condition()) return true;
                if (DateTime.UtcNow >= deadline) return false;
                Thread.Sleep(PollIntervalMs);
            }
        }

        /// <summary>Top-level windows of a class, found through Win32 because UI
        /// Automation's desktop listing misses Zoom's popup menus.</summary>
        static List<IntPtr> TopWindows(string className, bool visibleOnly)
        {
            var found = new List<IntPtr>();
            Native.EnumWindows(delegate (IntPtr hwnd, IntPtr lParam)
            {
                if (visibleOnly && !Native.IsWindowVisible(hwnd)) return true;
                var buffer = new StringBuilder(256);
                Native.GetClassName(hwnd, buffer, buffer.Capacity);
                if (buffer.ToString() == className) found.Add(hwnd);
                return true;
            }, IntPtr.Zero);
            return found;
        }

        static string ClassOf(IntPtr handle)
        {
            var buffer = new StringBuilder(256);
            Native.GetClassName(handle, buffer, buffer.Capacity);
            return buffer.ToString();
        }

        static List<IntPtr> TopWindowsTitled(string title)
        {
            var found = new List<IntPtr>();
            Native.EnumWindows(delegate (IntPtr hwnd, IntPtr lParam)
            {
                if (!Native.IsWindowVisible(hwnd)) return true;
                var buffer = new StringBuilder(512);
                Native.GetWindowText(hwnd, buffer, buffer.Capacity);
                if (buffer.ToString() == title) found.Add(hwnd);
                return true;
            }, IntPtr.Zero);
            return found;
        }

        /// <summary>How much two windows cover the same area (intersection over
        /// union, 0 to 1).</summary>
        static double Overlap(IntPtr a, IntPtr b)
        {
            Native.Rect ra, rb;
            if (!Native.GetWindowRect(a, out ra) || !Native.GetWindowRect(b, out rb)) return 0;
            var width = Math.Min(ra.Right, rb.Right) - Math.Max(ra.Left, rb.Left);
            var height = Math.Min(ra.Bottom, rb.Bottom) - Math.Max(ra.Top, rb.Top);
            if (width <= 0 || height <= 0) return 0;
            double shared = (double)width * height;
            double areaA = (double)(ra.Right - ra.Left) * (ra.Bottom - ra.Top);
            double areaB = (double)(rb.Right - rb.Left) * (rb.Bottom - rb.Top);
            return shared / (areaA + areaB - shared);
        }

        static El WaitForWindow(string className, int timeoutMs)
        {
            var handles = WaitFor(
                () => TopWindows(className, true),
                list => list.Count > 0,
                timeoutMs);
            return handles.Count > 0 ? Uia.FromHandle(handles[0]) : null;
        }

        static bool HasHotkey(string name, string hotkey)
        {
            return Regex.IsMatch(name ?? "", @"(?<![\w+])" + Regex.Escape(hotkey) + @"(?![\w+])");
        }

        /// <summary>"Arrêter ma vidéo, Alt+V" -> "Arrêter ma vidéo".</summary>
        // Zoom separates the pieces of a name with a comma: ",", or "、" and
        // "，" in Japanese and Chinese.
        static readonly char[] SegmentSeparators = { ',', '、', '，' };

        static string[] SplitSegments(string name)
        {
            return (name ?? "").Split(SegmentSeparators);
        }

        public static string FirstSegment(string name)
        {
            var first = SplitSegments(name)[0];
            return TrailingHotkey.Replace(first, "").Trim();
        }

        static List<El> OfType(IEnumerable<El> elements, int controlType)
        {
            var result = new List<El>();
            foreach (var element in elements) if (element.ControlType == controlType) result.Add(element);
            return result;
        }

        static List<El> Named(IEnumerable<El> elements)
        {
            var result = new List<El>();
            foreach (var element in elements) if (element.Name.Length > 0) result.Add(element);
            return result;
        }

        // --- Input ------------------------------------------------------------

        // Whether this request moved the mouse (only ever as a last resort),
        // so it's put back afterwards (see RunRestoringInput).
        static bool cursorMoved;

        static void MoveCursor(int x, int y)
        {
            cursorMoved = true;
            Native.SetCursorPos(x, y);
        }

        /// <summary>An element's window handle, read now: zero once the
        /// window is gone, which Zoom's menus can be by the time they're
        /// looked at (UI Automation throws then, see
        /// OpenAudioMenuEntries).</summary>
        static IntPtr HandleOf(El element)
        {
            try { return element.Raw.CurrentNativeWindowHandle; }
            catch (Exception) { return IntPtr.Zero; }
        }

        /// <summary>Brings a window forward, un-minimizing it: for real key
        /// presses and the last-resort mouse paths. Zoom's controls are
        /// otherwise pressed without the focus.</summary>
        static void Focus(El window)
        {
            var handle = window.Raw.CurrentNativeWindowHandle;
            if (handle != IntPtr.Zero)
            {
                if (Native.IsIconic(handle))
                {
                    Native.ShowWindow(handle, Native.SwRestore);
                    Thread.Sleep(400); // let the restore animation finish
                }
                Native.BringToFront(handle);
            }
            Thread.Sleep(200);
        }

        /// <summary>The window an element is drawn in: the nearest one up its
        /// tree (a child window, such as Zoom's toolbar).</summary>
        static IntPtr OwnWindowOf(El element)
        {
            try
            {
                var walker = Uia.Automation.RawViewWalker;
                var current = element.Raw;
                for (int depth = 0; current != null && depth < 30; depth++)
                {
                    var handle = current.CurrentNativeWindowHandle;
                    if (handle != IntPtr.Zero) return handle;
                    current = walker.GetParentElement(current);
                }
            }
            catch (Exception) { }
            return IntPtr.Zero;
        }

        /// <summary>The top-level window an element belongs to.</summary>
        static IntPtr TopWindowOf(El element)
        {
            var own = OwnWindowOf(element);
            return own == IntPtr.Zero ? IntPtr.Zero : Native.GetAncestor(own, Native.GaRoot);
        }

        /// <summary>Whether the window itself shows at the point, rather than
        /// another window in front of it.</summary>
        static bool ShowsAt(IntPtr window, int x, int y)
        {
            var hit = Native.WindowFromPoint(new Native.Point { X = x, Y = y });
            return hit != IntPtr.Zero && Native.GetAncestor(hit, Native.GaRoot) == window;
        }

        /// <summary>Runs a mouse action with the window lifted above
        /// always-on-top windows (such as M³'s own media window on a single
        /// screen), which would otherwise take the mouse input meant for it,
        /// then puts the window back as it was. Only ever around a single
        /// action, so the window can't stay on top should anything go
        /// wrong.</summary>
        static T Lifted<T>(IntPtr window, Func<T> action)
        {
            const uint flags = Native.SwpNoMove | Native.SwpNoSize | Native.SwpNoActivate;
            var wasTopmost = (Native.GetWindowLong(window, Native.GwlExStyle) & Native.WsExTopmost) != 0;
            if (!wasTopmost) Native.SetWindowPos(window, Native.HwndTopmost, 0, 0, 0, 0, flags);
            try
            {
                return action();
            }
            finally
            {
                if (!wasTopmost) Native.SetWindowPos(window, Native.HwndNoTopmost, 0, 0, 0, 0, flags);
            }
        }

        static void ClickAt(int x, int y)
        {
            MoveCursor(x, y);
            Thread.Sleep(50);
            Native.mouse_event(Native.MouseLeftDown, 0, 0, 0, UIntPtr.Zero);
            Native.mouse_event(Native.MouseLeftUp, 0, 0, 0, UIntPtr.Zero);
        }

        /// <summary>A real click: the last resort.</summary>
        static void Click(El element)
        {
            // A control read from Zoom's hidden toolbar (see ControlPanel) is
            // only there to click once the toolbar shows.
            var own = OwnWindowOf(element);
            if (own != IntPtr.Zero && !Native.IsWindowVisible(own) && ClassOf(own) == ControlPanelClass)
            {
                Native.ShowWindow(own, Native.SwShowNoActivate);
                Thread.Sleep(150);
            }
            var window = TopWindowOf(element);
            if (window == IntPtr.Zero || ShowsAt(window, element.CenterX, element.CenterY))
            {
                ClickAt(element.CenterX, element.CenterY);
                return;
            }
            Lifted(window, () =>
            {
                ClickAt(element.CenterX, element.CenterY);
                Thread.Sleep(100);
                return true;
            });
        }

        static void Hover(El element)
        {
            MoveCursor(element.CenterX, element.CenterY);
        }

        // Real key presses go to whatever has the focus: Zoom must have been
        // brought forward. Never post Alt to Zoom instead: posted Alt key
        // messages upset its tracking of a lone Alt, which toggles its
        // "Always show meeting controls" setting.
        static void AltKey(char key)
        {
            byte vk = (byte)char.ToUpperInvariant(key);
            Native.keybd_event(Native.VkMenu, 0, 0, UIntPtr.Zero);
            TapKey(vk);
            Native.keybd_event(Native.VkMenu, 0, Native.KeyUp, UIntPtr.Zero);
        }

        static void TapKey(byte vk)
        {
            Native.keybd_event(vk, 0, 0, UIntPtr.Zero);
            Native.keybd_event(vk, 0, Native.KeyUp, UIntPtr.Zero);
        }

        static void Escape()
        {
            TapKey(Native.VkEscape);
        }

        /// <summary>Escape sent to a window, without the focus: Zoom's popups,
        /// menus and dialogs take it (the meeting window itself doesn't).</summary>
        static void PostEscape(IntPtr handle)
        {
            // lParam: one press of the key with scan code 1 (Escape), then its release.
            Native.PostMessage(handle, Native.WmKeyDown, new IntPtr(Native.VkEscape), new IntPtr(0x00010001));
            Native.PostMessage(handle, Native.WmKeyUp, new IntPtr(Native.VkEscape), new IntPtr(unchecked((int)0xC0010001)));
        }

        /// <summary>Closes one of Zoom's popups or dialogs with Escape: sent to
        /// it, and only if that didn't close it, typed with the window
        /// brought forward. False if it's still open.</summary>
        static bool CloseWithEscape(IntPtr handle)
        {
            PostEscape(handle);
            if (WaitUntil(() => !Native.IsWindowVisible(handle), 1500)) return true;
            Native.BringToFront(handle);
            Thread.Sleep(150);
            Escape();
            return WaitUntil(() => !Native.IsWindowVisible(handle), 1500);
        }

        /// <summary>Closes every open window of a class (Zoom's menus, its
        /// "More" menu) with Escape.</summary>
        static void CloseAll(string className)
        {
            foreach (var handle in TopWindows(className, true)) CloseWithEscape(handle);
        }

        /// <summary>Invokes a control without moving the mouse. False if Zoom
        /// doesn't support Invoke on it (or turns it down).</summary>
        static bool TryInvoke(El element)
        {
            try
            {
                var pattern = element.Raw.GetCurrentPattern(Uia.InvokePattern) as IUIAutomationInvokePattern;
                if (pattern == null) return false;
                pattern.Invoke();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }

        /// <summary>Carries out a control's default action without moving the
        /// mouse: what the entries of Zoom's "More" menu support instead of
        /// Invoke. False if Zoom doesn't support it there (or turns it
        /// down).</summary>
        static bool TryDefaultAction(El element)
        {
            try
            {
                var pattern = element.Raw.GetCurrentPattern(Uia.LegacyIAccessiblePattern) as IUIAutomationLegacyIAccessiblePattern;
                if (pattern == null) return false;
                pattern.DoDefaultAction();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }

        static bool HasKeyboardFocus(El element)
        {
            try
            {
                return element.Raw.CurrentHasKeyboardFocus != 0;
            }
            catch (Exception)
            {
                return false; // the element went away
            }
        }

        /// <summary>Selects a list entry without the mouse, when it supports it.</summary>
        static bool TrySelect(El element)
        {
            try
            {
                var pattern = element.Raw.GetCurrentPattern(Uia.SelectionItemPattern) as IUIAutomationSelectionItemPattern;
                if (pattern == null) return false;
                pattern.Select();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }

        /// <summary>Whether a tab (or a list entry) is the selected one. False
        /// if it can't say.</summary>
        static bool IsSelected(El element)
        {
            try
            {
                var pattern = element.Raw.GetCurrentPattern(Uia.SelectionItemPattern) as IUIAutomationSelectionItemPattern;
                return pattern != null && pattern.CurrentIsSelected != 0;
            }
            catch (Exception)
            {
                return false; // the element went away
            }
        }

        /// <summary>Brings a control into view without the mouse wheel, when it
        /// supports it.</summary>
        static bool TryScrollIntoView(El element)
        {
            try
            {
                var pattern = element.Raw.GetCurrentPattern(Uia.ScrollItemPattern) as IUIAutomationScrollItemPattern;
                if (pattern == null) return false;
                pattern.ScrollIntoView();
                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }

        // Mouse messages sent straight to one of Zoom's windows, without
        // moving the mouse. Zoom's popups (its "More" menu, the share window
        // and toolbar, the mini view) act on them; the meeting window itself
        // only follows the real mouse.

        /// <summary>Zoom's innermost visible window at a screen point, inside
        /// one of its top-level windows: the one that handles the mouse
        /// there.</summary>
        static IntPtr ChildWindowAt(IntPtr top, int x, int y)
        {
            var current = top;
            for (int depth = 0; depth < 10; depth++)
            {
                var client = new Native.Point { X = x, Y = y };
                Native.ScreenToClient(current, ref client);
                var child = Native.ChildWindowFromPointEx(current, client, Native.CwpSkipInvisible | Native.CwpSkipTransparent);
                if (child == IntPtr.Zero || child == current) break;
                current = child;
            }
            return current;
        }

        /// <summary>A screen point as a mouse message's lParam for a window.</summary>
        static IntPtr ClientPoint(IntPtr window, int x, int y)
        {
            var client = new Native.Point { X = x, Y = y };
            Native.ScreenToClient(window, ref client);
            return new IntPtr(((client.Y & 0xFFFF) << 16) | (client.X & 0xFFFF));
        }

        /// <summary>Tells one of Zoom's windows the mouse is over a point, as
        /// hovering it would.</summary>
        static void PostHover(IntPtr top, int x, int y)
        {
            var target = ChildWindowAt(top, x, y);
            for (int i = 0; i < 3; i++)
            {
                Native.PostMessage(target, Native.WmMouseMove, IntPtr.Zero, ClientPoint(target, x + i, y + i));
                Thread.Sleep(40);
            }
        }

        /// <summary>A click sent to the window a control is drawn in, at its
        /// middle. False if it can't be sent: the control has no place on
        /// screen, or its window went away.</summary>
        static bool TryPostClick(El element)
        {
            var top = TopWindowOf(element);
            if (top == IntPtr.Zero || element.Area == 0) return false;
            try
            {
                if (element.Raw.CurrentIsOffscreen != 0) return false;
            }
            catch (Exception)
            {
                return false; // the element went away
            }
            var target = ChildWindowAt(top, element.CenterX, element.CenterY);
            var point = ClientPoint(target, element.CenterX, element.CenterY);
            if (!Native.PostMessage(target, Native.WmMouseMove, IntPtr.Zero, point)) return false;
            Thread.Sleep(50);
            Native.PostMessage(target, Native.WmLButtonDown, new IntPtr(Native.MkLButton), point);
            Thread.Sleep(30);
            return Native.PostMessage(target, Native.WmLButtonUp, IntPtr.Zero, point);
        }

        /// <summary>Whether the control is on screen, where a real click
        /// would land on it.</summary>
        static bool IsOnScreen(El element)
        {
            try { return element.Raw.CurrentIsOffscreen == 0 && element.Area > 0; }
            catch (Exception) { return false; } // the element went away
        }

        /// <summary>A turn of the mouse wheel sent to a window, over a screen
        /// point (wheel messages carry screen coordinates).</summary>
        static void PostWheel(IntPtr window, int x, int y, int delta)
        {
            var wParam = new IntPtr(unchecked((int)((uint)(delta & 0xFFFF) << 16)));
            Native.PostMessage(window, Native.WmMouseWheel, wParam, new IntPtr(((y & 0xFFFF) << 16) | (x & 0xFFFF)));
        }

        /// <summary>Opens the menu behind a control: through Invoke first (no
        /// mouse), and if Zoom takes the Invoke but shows no menu, through a
        /// real click. Null if no menu showed up either way.</summary>
        static El OpenMenuFrom(El control, int timeoutMs)
        {
            if (TryInvoke(control))
            {
                var menu = WaitForWindow(MenuClass, Math.Min(timeoutMs, 1500));
                if (menu != null) return menu;
            }
            Click(control);
            return WaitForWindow(MenuClass, timeoutMs);
        }

        /// <summary>Presses a control without moving the mouse: Invoke, else
        /// its default action (the "More" menu's entries), else a click sent
        /// to its window ("Stop share", the mini view's buttons, which turn
        /// both down). A real click only if none of those can be done.</summary>
        static void Press(El element)
        {
            // Zoom turns some Invoke calls down (COMException, or
            // InvalidOperationException through the interop).
            if (TryInvoke(element) || TryDefaultAction(element) || TryPostClick(element)) return;
            Click(element);
        }

        static bool SetChecked(El checkbox, bool isChecked)
        {
            var pattern = checkbox.Raw.GetCurrentPattern(Uia.TogglePattern) as IUIAutomationTogglePattern;
            var want = isChecked ? ToggleState.ToggleState_On : ToggleState.ToggleState_Off;
            if (pattern != null && pattern.CurrentToggleState == want) return false;
            try
            {
                if (pattern == null) throw new InvalidOperationException();
                pattern.Toggle();
            }
            catch (Exception)
            {
                Press(checkbox);
            }
            return true;
        }

        // --- Dialogs and menus -------------------------------------------------

        /// <summary>A dialog's main action button: the tallest below the
        /// title bar, the rightmost among those about as tall. Not the largest
        /// by area: the join-audio dialog's "Test speaker and microphone" link
        /// is a wide, flat button that outgrows "Join with computer audio" in
        /// some languages (Korean). Nor the widest: while someone is in by
        /// phone, that dialog has "Already joined by phone" to the left of
        /// "Join with computer audio", as big and as long in some languages.</summary>
        static El MainActionButton(El dialog)
        {
            var top = dialog.Raw.CurrentBoundingRectangle.top;
            var buttons = new List<El>();
            var tallest = 0;
            foreach (var button in Uia.Descendants(dialog, Uia.ButtonType))
            {
                if (button.Rect.top < top + 48) continue; // title bar: Close
                buttons.Add(button);
                tallest = Math.Max(tallest, button.Rect.bottom - button.Rect.top);
            }
            El best = null;
            foreach (var button in buttons)
            {
                // About as tall: at least three quarters of the tallest, at any
                // display scale (the links are half as tall).
                if ((button.Rect.bottom - button.Rect.top) * 4 < tallest * 3) continue;
                if (best == null || button.Rect.left > best.Rect.left) best = button;
            }
            return best;
        }

        /// <summary>The join-audio dialog's "Join with computer audio" button,
        /// on its own tab when the meeting can also be joined by phone ("Phone
        /// call", "Computer audio"). Zoom opens the dialog on "Phone call"
        /// while someone who dialed in isn't matched with a participant yet,
        /// and that tab only has the dial-in details (#11181). Zoom puts
        /// "Computer audio" last, so the tabs are tried from there, up to one
        /// that shows a new main button and no input field: a "Call me" tab,
        /// which would have Zoom phone someone, has one for the number. Null
        /// if no tab has that button.</summary>
        static El ComputerAudioButton(El dialog)
        {
            var tabs = Uia.Descendants(dialog, Uia.TabItemType);
            if (tabs.Count == 0) return MainActionButton(dialog);
            tabs.Sort((a, b) => b.Rect.left.CompareTo(a.Rect.left));
            foreach (var tab in tabs)
            {
                // Zoom swaps a tab's content in a moment after selecting it: a
                // main button the previous tab had doesn't count.
                string previousName = null;
                if (!IsSelected(tab))
                {
                    var previous = MainActionButton(dialog);
                    if (previous != null) previousName = previous.Name;
                    if (!TrySelect(tab)) Press(tab);
                }
                El button = null;
                if (WaitUntil(() =>
                {
                    button = MainActionButton(dialog);
                    return button != null && button.Name != previousName && Uia.Descendants(dialog, Uia.EditType).Count == 0;
                }, 2000)) return button;
            }
            return null;
        }

        /// <summary>A dialog's action buttons (e.g. Yes, No), left to right: the
        /// lowest row of buttons. Close buttons, in the title bar or a corner,
        /// sit higher up, and their names can't be relied on.</summary>
        static List<El> ActionRowButtons(El dialog)
        {
            var buttons = Uia.Descendants(dialog, Uia.ButtonType);
            var row = new List<El>();
            if (buttons.Count == 0) return row;
            int lowest = int.MinValue;
            foreach (var button in buttons) lowest = Math.Max(lowest, button.Rect.top);
            foreach (var button in buttons) if (Math.Abs(button.Rect.top - lowest) <= RowTolerance) row.Add(button);
            row.Sort((a, b) => a.Rect.left.CompareTo(b.Rect.left));
            return row;
        }

        /// <summary>A menu's entries, in groups split at its separators. Zoom
        /// 6.5's audio menu has unnamed entries for separators instead
        /// (`unnamedSeparate`); otherwise unnamed entries are just skipped.</summary>
        static List<List<El>> MenuGroups(El menu, bool unnamedSeparate = false)
        {
            var groups = new List<List<El>> { new List<El>() };
            foreach (var item in Uia.Descendants(menu, Uia.MenuItemType))
            {
                if (MenuSeparator.IsMatch(item.Name) || (unnamedSeparate && item.Name.Length == 0)) groups.Add(new List<El>());
                else if (item.Name.Length > 0) groups[groups.Count - 1].Add(item);
            }
            groups.RemoveAll(group => group.Count == 0);
            return groups;
        }

        /// <summary>Whether a menu entry is an on/off option.</summary>
        static bool IsToggleItem(El item)
        {
            try { return item.Raw.GetCurrentPattern(Uia.TogglePattern) != null; }
            catch (Exception) { return false; }
        }

        static List<El> MenuItems(El menu)
        {
            var items = new List<El>();
            foreach (var group in MenuGroups(menu)) items.AddRange(group);
            return items;
        }

        // --- Meeting window ------------------------------------------------------

        /// <summary>The meeting window: the visible meeting-class window (Zoom
        /// keeps a hidden spare) that holds the toolbar. Zoom hides its toolbar
        /// a few seconds after the mouse stops moving over it, and a hidden
        /// toolbar vanishes from UI Automation too, but it stays a child window
        /// of the meeting's (see MeetingWindowHandles). With Zoom's "Dual
        /// window" on ("Use dual monitors" in older versions), the other one,
        /// often the bigger, is its second window, never the meeting window,
        /// even while sharing hides the latter (see IsSecondWindow). A
        /// minimized meeting window still counts (Focus brings it back).</summary>
        static El FindMeetingWindow()
        {
            var withToolbar = MeetingWindowsWithToolbar();
            foreach (var handle in MeetingWindowHandles())
            {
                if (IsSecondWindow(handle, withToolbar)) continue;
                try
                {
                    var window = Uia.FromHandle(handle);
                    if (window.Area > 0 || Native.IsIconic(handle)) return window;
                }
                catch (Exception) { } // gone meanwhile
            }
            return null;
        }

        /// <summary>Zoom's mini view: the meeting window is hidden behind a
        /// small floating video thumbnail (which the user may have chosen,
        /// or Zoom when another window took the screen).</summary>
        static bool InMiniView()
        {
            return TopWindows(FloatVideoClass, true).Count > 0;
        }

        /// <summary>Brings the meeting window back from Zoom's mini view:
        /// the thumbnail shows its controls while hovered, the last of which
        /// (after Hide video, microphone, camera and Share) shows the full
        /// meeting window. The thumbnail is told the mouse is over it and that
        /// button is sent a click (it turns Invoke down); only if that doesn't
        /// bring the meeting back is the mouse really moved there, which
        /// Handle undoes.</summary>
        static El ExitMiniView()
        {
            var floats = TopWindows(FloatVideoClass, true);
            if (floats.Count == 0) return null;
            var handle = floats[0];
            Native.Rect rect;
            if (!Native.GetWindowRect(handle, out rect)) return null;
            var x = (rect.Left + rect.Right) / 2;
            var y = (rect.Top + rect.Bottom) / 2;
            var thumbnail = Uia.FromHandle(handle);
            for (int attempt = 0; attempt < 2; attempt++)
            {
                var quiet = attempt == 0;
                if (quiet) PostHover(handle, x, y);
                else MoveCursor(x, y);
                var show = WaitFor(() => LastControlRowButton(thumbnail), found => found != null, 2000);
                if (show == null) continue;
                if (quiet) Press(show);
                else Click(show);
                var window = WaitFor(FindMeetingWindow, found => found != null, 4000);
                if (window != null) return window;
            }
            return null;
        }

        /// <summary>The rightmost button of the thumbnail's control row (its
        /// drag handles sit lower and are tiny).</summary>
        static El LastControlRowButton(El thumbnail)
        {
            El last = null;
            foreach (var button in Uia.Descendants(thumbnail, Uia.ButtonType))
            {
                if (button.Rect.bottom - button.Rect.top < 24) continue;
                if (last == null || button.Rect.left > last.Rect.left) last = button;
            }
            return last;
        }

        static El RequireMeetingWindow()
        {
            var window = FindMeetingWindow() ?? ExitMiniView();
            if (window == null) throw new ZoomActionError("meeting-not-found");
            // Zoom's controls are pressed without the focus, but a minimized
            // meeting window is brought back first.
            var handle = window.Raw.CurrentNativeWindowHandle;
            if (!Native.IsIconic(handle)) return window;
            Focus(window);
            return Uia.FromHandle(handle);
        }

        /// <summary>The meeting toolbar's own window, whether Zoom shows it or
        /// not. Zoom hides the toolbar a few seconds after the mouse stops
        /// moving over the meeting, and a hidden toolbar vanishes from the
        /// meeting's UI Automation tree; but it's a child window of the
        /// meeting, which still exposes its buttons (and their Invoke)
        /// through its handle. Null if it can't be read that way.</summary>
        static El ToolbarWindow(El window)
        {
            var found = IntPtr.Zero;
            Native.EnumChildWindows(window.Raw.CurrentNativeWindowHandle, delegate (IntPtr hwnd, IntPtr lParam)
            {
                if (ClassOf(hwnd) != ControlPanelClass) return true;
                found = hwnd;
                return false;
            }, IntPtr.Zero);
            if (found == IntPtr.Zero) return null;
            try
            {
                var toolbar = Uia.FromHandle(found);
                return Uia.Descendants(toolbar, Uia.ButtonType).Count > 0 ? toolbar : null;
            }
            catch (Exception)
            {
                return null; // the window went away
            }
        }

        /// <summary>The meeting toolbar, read as it is, shown or hidden (see
        /// ToolbarWindow). Only if it can't be read that way is it brought
        /// back into view the way Zoom expects, by moving the mouse over the
        /// meeting.</summary>
        static El ControlPanel(El window)
        {
            var panel = Uia.FirstByClass(window, ControlPanelClass) ?? ToolbarWindow(window);
            if (panel != null) return panel;
            Focus(window);
            var handle = window.Raw.CurrentNativeWindowHandle;
            Func<El> reveal = () => WaitFor(() =>
            {
                // Read afresh: Focus may just have restored a minimized window,
                // whose earlier position was off-screen.
                Native.Point point;
                VisiblePoint(handle, window.Raw.CurrentBoundingRectangle, out point);
                MoveCursor(point.X, point.Y);
                Thread.Sleep(50);
                var nudge = ShowsAt(handle, point.X + 20, point.Y + 20) ? 20 : -20;
                MoveCursor(point.X + nudge, point.Y + nudge);
                return Uia.FirstByClass(window, ControlPanelClass);
            }, found => found != null, 3000);
            Native.Point visible;
            panel = VisiblePoint(handle, window.Raw.CurrentBoundingRectangle, out visible)
                ? reveal()
                : Lifted(handle, reveal);
            if (panel == null) throw new ZoomActionError("meeting-toolbar-not-found");
            return panel;
        }

        // Where to move the mouse to bring Zoom's toolbar back: the middle of
        // the meeting, else just above the toolbar, else elsewhere in it.
        static readonly double[][] RevealSpots =
        {
            new[] { 0.5, 0.5 }, new[] { 0.5, 0.85 }, new[] { 0.25, 0.85 }, new[] { 0.75, 0.85 },
            new[] { 0.25, 0.5 }, new[] { 0.75, 0.5 }, new[] { 0.5, 0.2 }, new[] { 0.2, 0.2 }, new[] { 0.8, 0.2 },
        };

        /// <summary>A spot where the window shows, rather than another window
        /// in front of it (an always-on-top one, such as M³'s own media window
        /// on a single screen). False, with its middle, if it's covered all
        /// over.</summary>
        static bool VisiblePoint(IntPtr window, tagRECT rect, out Native.Point point)
        {
            var width = rect.right - rect.left;
            var height = rect.bottom - rect.top;
            foreach (var spot in RevealSpots)
            {
                point = new Native.Point { X = rect.left + (int)(width * spot[0]), Y = rect.top + (int)(height * spot[1]) };
                if (ShowsAt(window, point.X, point.Y)) return true;
            }
            point = new Native.Point { X = rect.left + width / 2, Y = rect.top + height / 2 };
            return false;
        }

        static List<El> ToolbarButtons(El window)
        {
            return Uia.Descendants(ControlPanel(window), Uia.ButtonType);
        }

        static List<El> ToolbarMenus(El window)
        {
            return Uia.Descendants(ControlPanel(window), Uia.MenuItemType);
        }

        /// <summary>Whether the host is joined to computer audio. The toolbar
        /// always starts with the microphone button, or with "Join audio"
        /// while not joined: told apart by their learned names, and failing
        /// those by the keyboard shortcut Zoom shows in the microphone's name
        /// (and not in "Join audio"'s), which also teaches the latter.</summary>
        enum AudioState { Joined, NotJoined, Unknown }

        /// <summary>Unknown when the first button has no shortcut and no
        /// learned name: "Join audio", or a microphone whose shortcut the
        /// user removed, before the setup assistant learned its names.</summary>
        static AudioState GetAudioState(El window)
        {
            return AudioStateOf(ToolbarButtons(window));
        }

        /// <summary>The same, from a toolbar's buttons (the meeting's, or the
        /// share toolbar's, which also starts with the microphone).</summary>
        static AudioState AudioStateOf(List<El> buttons)
        {
            if (buttons.Count == 0) return AudioState.NotJoined;
            var name = FirstSegment(buttons[0].Name);
            if (name.Length > 0 && (name == Known.MicOn || name == Known.MicOff)) return AudioState.Joined;
            if (name.Length > 0 && name == Known.JoinAudio) return AudioState.NotJoined;
            return AnyHotkey.IsMatch(buttons[0].Name) ? AudioState.Joined : AudioState.Unknown;
        }

        static bool AudioJoined(El window)
        {
            return GetAudioState(window) == AudioState.Joined;
        }

        /// <summary>The microphone button, which only exists once joined to
        /// computer audio (null otherwise).</summary>
        static El MicButton(El window)
        {
            if (!AudioJoined(window)) return null;
            var buttons = ToolbarButtons(window);
            return buttons.Count > 0 ? buttons[0] : null;
        }

        /// <summary>The camera button: the one with Zoom's Alt+V shortcut, or,
        /// if the user changed that shortcut, the toolbar's second button.</summary>
        static El VideoButton(El window)
        {
            var buttons = ToolbarButtons(window);
            foreach (var button in buttons)
                if (HasHotkey(button.Name, HotkeyVideo)) return button;
            return buttons.Count > 1 ? buttons[1] : null;
        }

        /// <summary>Whether Zoom is sharing. Its share toolbar shows while it
        /// does, until Zoom hides it a few seconds after the mouse leaves it
        /// ("Always show meeting controls" off) or the user hides Zoom's
        /// floating controls (Ctrl+Alt+Shift+H); Zoom keeps it, hidden, once
        /// sharing stops. The annotation layer over what's shared and the
        /// annotate button beside it show for as long as the share does, but
        /// not while it's paused, and never with annotation turned off. With
        /// all of them hidden, the meeting window, hidden too, tells (see
        /// IsHiddenShare): taking that for no meeting at all left the
        /// microphone muted after media (MMM-V2-3PS).</summary>
        static bool IsSharing()
        {
            return TopWindows(ShareToolbarClass, true).Count > 0 ||
                TopWindows(AnnotationLayerClass, true).Count > 0 ||
                TopWindows(AnnotateButtonClass, true).Count > 0 ||
                IsHiddenShare();
        }

        // How long after a hidden share is seen it's checked again (see
        // IsHiddenShare). As a share stops, Zoom hides its toolbar 30 to 45 ms
        // before it shows the meeting window again; as a meeting ends during
        // a share, it hides the meeting window about 125 ms before it closes
        // the share toolbar (Zoom 7.2.5).
        const int HiddenShareRecheckMs = 250;

        /// <summary>A share whose windows Zoom all hides (see IsSharing): the
        /// share toolbar is there, hidden, and so is the meeting window, which
        /// Zoom hides only while sharing (its mini view shows a thumbnail
        /// instead, and a minimized window still counts as shown). With
        /// Zoom's "Dual window", the second window stays up: it isn't the
        /// meeting window (see IsSecondWindow). Checked twice, a moment
        /// apart, for the moment a share stops or the meeting ends (see
        /// HiddenShareRecheckMs). Once the meeting is over, its share toolbar
        /// is gone, though Zoom keeps a hidden meeting window, toolbar and
        /// all, for the next one.</summary>
        static bool IsHiddenShare()
        {
            if (!MeetingHiddenForShare()) return false;
            Thread.Sleep(HiddenShareRecheckMs);
            return MeetingHiddenForShare();
        }

        static bool MeetingHiddenForShare()
        {
            if (TopWindows(ShareToolbarClass, false).Count == 0) return false;
            var withToolbar = MeetingWindowsWithToolbar();
            if (withToolbar.Count == 0 || InMiniView()) return false;
            return withToolbar.TrueForAll(handle => !Native.IsWindowVisible(handle));
        }

        /// <summary>The share toolbar while sharing, shown or hidden (see
        /// IsSharing); IntPtr.Zero when not sharing. With `show`, a hidden one
        /// is first brought back into view (without the focus), and a folded
        /// one unfolded (see UnfoldShareToolbar), so that what's pressed in it
        /// can't land on whatever is behind it.</summary>
        static IntPtr ShareToolbarWindow(bool show)
        {
            var shown = TopWindows(ShareToolbarClass, true);
            if (shown.Count > 0)
            {
                if (show) UnfoldShareToolbar(shown[0]);
                return shown[0];
            }
            if (!IsSharing()) return IntPtr.Zero;
            var hidden = TopWindows(ShareToolbarClass, false);
            if (hidden.Count == 0) return IntPtr.Zero;
            var handle = hidden[0];
            if (show)
            {
                Native.ShowWindow(handle, Native.SwShowNoActivate);
                WaitUntil(() => Native.IsWindowVisible(handle), 1000);
                UnfoldShareToolbar(handle);
            }
            return handle;
        }

        /// <summary>Docked at the top of the screen, while it shows the share's
        /// preview, Zoom folds its share toolbar up into the "You are sharing"
        /// bar (Zoom 7.2.5, Zoom's own docking): its buttons are then above its
        /// window, off screen, where Zoom turns Invoke down and a click sent to
        /// them can't be aimed, so the microphone stayed as it was. The mouse
        /// over that bar unfolds it, and so does a mouse move sent to the bar,
        /// which leaves the mouse where it is.</summary>
        static void UnfoldShareToolbar(IntPtr toolbar)
        {
            Native.Rect frame;
            if (!ShareToolbarFolded(toolbar) || !Native.GetWindowRect(toolbar, out frame)) return;
            // The bar carries "Stop share"; elsewhere is the preview.
            var stop = StopShareButton(toolbar, false);
            var onBar = stop != null && stop.Rect.top >= frame.Top && stop.Rect.bottom <= frame.Bottom;
            PostHover(toolbar, (frame.Left + frame.Right) / 2, onBar ? stop.CenterY : frame.Top + 10);
            var unfolded = WaitUntil(() => !ShareToolbarFolded(toolbar), 1500);
            Console.Error.WriteLine("Zoom helper: the share toolbar was folded, " + (unfolded ? "unfolded it" : "it stayed folded"));
        }

        /// <summary>Whether some of the share toolbar's buttons are out of its
        /// window, above or below it (see UnfoldShareToolbar).</summary>
        static bool ShareToolbarFolded(IntPtr toolbar)
        {
            Native.Rect frame;
            if (!Native.GetWindowRect(toolbar, out frame)) return false;
            try
            {
                return Uia.Descendants(Uia.FromHandle(toolbar), Uia.ButtonType)
                    .Exists(button => button.Area > 0 && (button.Rect.bottom <= frame.Top || button.Rect.top >= frame.Bottom));
            }
            catch (Exception)
            {
                return false; // the toolbar went away
            }
        }

        /// <summary>What's going on in Zoom. Without `reveal`, it never changes
        /// anything on screen (M³ polls it): it reads the toolbar even while
        /// Zoom hides it (see ToolbarWindow), but leaves the mini view as it
        /// is, so the audio and video states are unknown (null) there.
        /// `toolbarVisible` tells whether Zoom shows its toolbar.</summary>
        static Dictionary<string, object> MeetingState(bool reveal)
        {
            var sharing = IsSharing();
            var window = FindMeetingWindow();
            if (window == null && reveal) window = ExitMiniView();
            if (window == null)
            {
                // While sharing, Zoom hides the meeting window behind its share
                // toolbar, and in its mini view behind a thumbnail: still in a
                // meeting. Dialogs are read either way, so the check sees a
                // join error or join preview instead of waiting 90 seconds
                // (MMM-V2-3MW).
                var miniView = InMiniView();
                return new Dictionary<string, object>
                {
                    { "dialogs", ZoomDialogClasses() },
                    { "found", sharing || miniView },
                    { "miniView", miniView },
                    { "sharing", sharing },
                };
            }
            var toolbarVisible = Uia.FirstByClass(window, ControlPanelClass) != null;
            var toolbarRead = toolbarVisible || ToolbarWindow(window) != null;
            if (!toolbarRead && reveal)
            {
                try
                {
                    ControlPanel(window);
                    toolbarVisible = toolbarRead = true;
                }
                catch (ZoomActionError) { }
            }
            El mic = toolbarRead ? MicButton(window) : null;
            El video = toolbarRead ? VideoButton(window) : null;
            return new Dictionary<string, object>
            {
                { "audioJoined", toolbarRead ? (object)(mic != null) : null },
                { "dialogs", ZoomDialogClasses() },
                { "zoomVersion", CachedZoomVersion() },
                { "found", true },
                { "handle", window.Raw.CurrentNativeWindowHandle.ToInt64() },
                { "micTitle", mic == null ? null : FirstSegment(mic.Name) },
                { "participantsPanelOpen", ParticipantsPanelOpen(window) },
                { "sharing", sharing },
                { "title", window.Name },
                { "toolbarVisible", toolbarVisible },
                { "videoTitle", video == null ? null : FirstSegment(video.Name) },
            };
        }

        // --- Audio and video -------------------------------------------------------

        static Dictionary<string, object> Changed(bool changed)
        {
            return new Dictionary<string, object> { { "changed", changed } };
        }

        /// <summary>Joins computer audio through the toolbar's first button.
        /// When it can't be told whether that button is "Join audio" or a
        /// microphone without a shortcut (see GetAudioState), the press
        /// decides: Zoom's join-audio dialog means "Join audio"; a button
        /// that only changed its name was the microphone, which is pressed
        /// again to put it back, and the user is asked instead
        /// (audioStateUnknown).</summary>
        public static Dictionary<string, object> JoinAudio()
        {
            var window = RequireMeetingWindow();
            var state = GetAudioState(window);
            if (state == AudioState.Joined) return Changed(false);
            var buttons = ToolbarButtons(window);
            if (buttons.Count == 0) throw new ZoomActionError("join-audio-button-not-found");
            var nameBefore = FirstSegment(buttons[0].Name);
            Press(buttons[0]);
            // Whichever comes first: Zoom's join-audio dialog, or (not knowing
            // which button that was) the button changing its name.
            El dialog = null;
            var renamed = false;
            WaitUntil(() =>
            {
                var dialogs = TopWindows(JoinAudioDialogClass, true);
                if (dialogs.Count > 0)
                {
                    dialog = Uia.FromHandle(dialogs[0]);
                    return true;
                }
                if (state != AudioState.Unknown) return false;
                var latest = ToolbarButtons(window);
                renamed = latest.Count > 0 && FirstSegment(latest[0].Name) != nameBefore;
                return renamed;
            }, 5000);
            if (dialog != null)
            {
                var button = ComputerAudioButton(dialog);
                if (button == null) throw new ZoomActionError("join-audio-button-not-found");
                Press(button);
                Known.Learn("joinAudio", nameBefore);
            }
            else if (renamed)
            {
                // A two-state button: the microphone. Put it back.
                var latest = ToolbarButtons(window);
                if (latest.Count > 0) Press(latest[0]);
                WaitUntil(() =>
                {
                    var now = ToolbarButtons(window);
                    return now.Count > 0 && FirstSegment(now[0].Name) == nameBefore;
                }, 4000);
                return new Dictionary<string, object> { { "audioStateUnknown", true }, { "changed", false } };
            }
            if (!WaitUntil(() => AudioJoined(window), WaitTimeoutMs)) throw new ZoomActionError("audio-not-joined");
            return Changed(true);
        }

        /// <summary>Opens the toolbar's first menu, the audio menu (the arrow
        /// next to the microphone button). Null if it didn't open. The arrow is
        /// looked up each time, as the window may have moved since.</summary>
        static El OpenAudioMenu(El window)
        {
            var menus = ToolbarMenus(window);
            if (menus.Count == 0) throw new ZoomActionError("audio-menu-not-found:no menu arrows");
            Press(menus[0]);
            var menu = WaitForWindow(MenuClass, 4000);
            if (menu != null) return menu;
            menus = ToolbarMenus(window);
            if (menus.Count == 0) throw new ZoomActionError("audio-menu-not-found:no menu arrows");
            Click(menus[0]);
            return WaitForWindow(MenuClass, 4000);
        }

        /// <summary>Opens the audio menu and returns its entries. Zoom closes
        /// its menus as soon as the meeting window moves or changes size
        /// (verified on 7.1.9: a few pixels do it), as when a panel docks into
        /// it just after the meeting opens. That left the menu without entries
        /// (MMM-V2-3NB), or kept it from opening at all when it happened while
        /// the menu was on its way. Either way the menu is opened again, twice
        /// at most. `found` says what the last try saw.</summary>
        static List<El> OpenAudioMenuEntries(El window, out string found)
        {
            var items = new List<El>();
            foreach (var group in OpenAudioMenuGroups(window, out found)) items.AddRange(group);
            return items;
        }

        /// <summary>The same, by group (see MenuGroups).</summary>
        static List<List<El>> OpenAudioMenuGroups(El window, out string found)
        {
            const int maxTries = 3;
            var groups = new List<List<El>>();
            var closed = false;
            var tries = 0;
            while (true)
            {
                tries++;
                var menu = OpenAudioMenu(window);
                if (menu == null)
                {
                    if (tries == maxTries) throw new ZoomActionError("audio-menu-not-found:didn't open, " + tries + " tries");
                    Thread.Sleep(500); // for the window to settle
                    continue;
                }
                // Zoom may have closed the menu already: then there's no
                // handle to read (zero), and it counts as closed below.
                var handle = HandleOf(menu);
                // The menu's window can be up before its entries are.
                WaitUntil(() =>
                {
                    groups = MenuGroups(menu, true);
                    closed = !Native.IsWindowVisible(handle);
                    return closed || EntryCount(groups) >= 2;
                }, 2000);
                if (!closed || tries == maxTries) break;
                Thread.Sleep(500);
            }
            found = DescribeAudioMenu(groups, closed, tries);
            return groups;
        }

        static int EntryCount(List<List<El>> groups)
        {
            var count = 0;
            foreach (var group in groups) count += group.Count;
            return count;
        }

        /// <summary>What the audio menu showed, for errors: how many entries in
        /// each group, the names in all but the first two groups (microphones
        /// and speakers, whose names can carry a person's, like "Bernd's
        /// AirPods"), whether Zoom had closed it, and after how many tries.</summary>
        static string DescribeAudioMenu(List<List<El>> groups, bool closed, int tries)
        {
            var sizes = new List<string>();
            foreach (var group in groups) sizes.Add(group.Count.ToString());
            var text = EntryCount(groups) + " entries [" + string.Join(",", sizes) + "]";
            if (groups.Count >= 4)
            {
                var names = new List<string>();
                for (var i = 2; i < groups.Count; i++)
                    foreach (var item in groups[i]) names.Add(FirstSegment(item.Name));
                text += " " + string.Join(" | ", names);
            }
            if (closed) text += ", closed by Zoom";
            return text + ", " + tries + (tries == 1 ? " try" : " tries");
        }

        /// <summary>Presses the audio menu's entry `fromEnd` places from the
        /// bottom and waits for computer audio to be left. False if that entry
        /// was the one for hosts allowed to unmute this person, whose dialog
        /// has been closed again.</summary>
        static bool PressLeaveAudioEntry(El window, int fromEnd)
        {
            var before = ZoomWindows();
            string found;
            var items = OpenAudioMenuEntries(window, out found);
            if (items.Count < fromEnd) throw new ZoomActionError("leave-audio-item-not-found:" + found);
            Press(items[items.Count - fromEnd]);
            Func<bool> openedDialog = () => TopWindows(HostUnmuteDialogClass, true).Exists(handle => !before.ContainsKey(handle));
            if (!WaitUntil(() => !AudioJoined(window) || openedDialog(), WaitTimeoutMs)) throw new ZoomActionError("audio-not-left");
            if (!openedDialog()) return true;
            DismissNewWindows(before);
            return false;
        }

        public static Dictionary<string, object> LeaveAudio()
        {
            var window = RequireMeetingWindow();
            if (!AudioJoined(window)) return Changed(false);
            // "Leave computer audio" is the entry just before "Audio settings",
            // unless Zoom lists the hosts allowed to unmute this person between
            // them (MMM-V2-3NB): then it's one further up.
            if (!PressLeaveAudioEntry(window, 2) && !PressLeaveAudioEntry(window, 3)) throw new ZoomActionError("audio-not-left");
            // The first button now reads "Join audio", worth remembering.
            var after = ToolbarButtons(window);
            if (after.Count > 0 && GetAudioState(window) == AudioState.Unknown) Known.Learn("joinAudio", FirstSegment(after[0].Name));
            return Changed(true);
        }

        /// <summary>Puts a two-state toolbar button (the microphone or the camera)
        /// in the state named `on ? onTitle : offTitle`, telling its states
        /// apart by the names captured in M³'s settings. `what` ("mic",
        /// "video") starts the error names. With `repressPosted`, a press that
        /// Zoom ignored is made again with a click sent to the button's
        /// window (see below).</summary>
        static Dictionary<string, object> SetButtonState(Func<El> find, string what, bool on, string onTitle, string offTitle, bool repressPosted = false)
        {
            onTitle = FirstSegment(onTitle);
            offTitle = FirstSegment(offTitle);
            // Checked first: the share toolbar's button is only found by these
            // names, so without them "not found" would hide why (MMM-V2-3PQ).
            if (onTitle.Length == 0 || offTitle.Length == 0) throw new ZoomActionError(what + "-titles-not-captured");
            var button = find();
            if (button == null) throw new ZoomActionError(what + "-button-not-found");
            var current = FirstSegment(button.Name);
            if (current != onTitle && current != offTitle) throw new ZoomActionError(what + "-title-unrecognized:" + current);
            if ((current == onTitle) == on) return Changed(false);
            var wanted = on ? onTitle : offTitle;
            Func<bool> reachedWanted = () =>
            {
                var latest = find();
                return latest != null && FirstSegment(latest.Name) == wanted;
            };
            Press(button);
            if (WaitUntil(reachedWanted, RepressAfterMs)) return Changed(true);
            // Zoom now and then ignores a press of these buttons (MMM-V2-3MR:
            // unmuting, in Italian and Portuguese). Press once more, but only
            // if the button still reads as before, or a slow first press
            // would be undone. On the share toolbar, where Zoom ignored that
            // second Invoke too (MMM-V2-3PT), with a click sent to its window
            // instead: that toolbar takes those as well, shown or hidden by
            // Zoom (verified live, Zoom 7.2.5), and Zoom's meeting window
            // doesn't.
            var unchanged = find();
            if (unchanged != null && FirstSegment(unchanged.Name) == current)
            {
                if (!repressPosted || !TryPostClick(unchanged))
                {
                    Press(unchanged);
                }
                else if (!WaitUntil(reachedWanted, RepressAfterMs))
                {
                    // The click sent to the toolbar went unanswered too
                    // (MMM-V2-3PT): a real click, as the last resort, while
                    // the button still reads as before and is on screen, so
                    // it can't undo a slow press or click elsewhere.
                    unchanged = find();
                    if (unchanged != null && FirstSegment(unchanged.Name) == current && IsOnScreen(unchanged)) Click(unchanged);
                }
            }
            if (!WaitUntil(reachedWanted, WaitTimeoutMs - RepressAfterMs)) throw new ZoomActionError(what + "-not-changed");
            return Changed(true);
        }

        public static Dictionary<string, object> SetVideo(bool on, string onTitle, string offTitle)
        {
            var window = RequireMeetingWindow();
            return SetButtonState(() => VideoButton(window), "video", on, onTitle, offTitle);
        }

        /// <summary>Unmutes or mutes the host's microphone, which only exists
        /// once joined to computer audio. While sharing hides the meeting
        /// window (in Zoom's single window, its default), with the share
        /// toolbar's microphone button instead: going for the meeting window
        /// then would bring it back over what's shared (see
        /// RequireMeetingWindow's mini view). If the share has stopped by the
        /// time its toolbar is read, the meeting window comes back a moment
        /// later (see HiddenShareRecheckMs), and its button is used after all
        /// (MMM-V2-3QK).</summary>
        public static Dictionary<string, object> SetMic(bool on, string onTitle, string offTitle)
        {
            if (FindMeetingWindow() == null && IsSharing())
            {
                List<El> buttons = null;
                try { buttons = ShareToolbarButtons(); }
                catch (ZoomActionError error)
                {
                    if (error.Message != "not-sharing") throw;
                }
                if (buttons != null)
                {
                    // Not joined to computer audio, the share toolbar shows "Join
                    // audio" in place of the microphone button: nothing to mute or
                    // unmute, as the meeting window's path says below (MMM-V2-3PQ).
                    var names = new List<string>();
                    foreach (var button in buttons) names.Add(button.Name);
                    if (ShareToolbarShowsJoinAudio(names)) throw new ZoomActionError("audio-not-joined");
                    return SetButtonState(() => ShareToolbarMicButton(onTitle, offTitle), "share-toolbar-mic", on, onTitle, offTitle, true);
                }
                WaitUntil(() => FindMeetingWindow() != null, WaitTimeoutMs);
            }
            var window = RequireMeetingWindow();
            if (!AudioJoined(window)) throw new ZoomActionError("audio-not-joined");
            return SetButtonState(() => MicButton(window), "mic", on, onTitle, offTitle);
        }

        static Dictionary<string, object> ButtonTitle(El button, string what)
        {
            if (button == null) throw new ZoomActionError(what + "-button-not-found");
            return new Dictionary<string, object> { { "title", FirstSegment(button.Name) } };
        }

        public static Dictionary<string, object> VideoTitle()
        {
            var window = RequireMeetingWindow();
            return ButtonTitle(VideoButton(window), "video");
        }

        public static Dictionary<string, object> MicTitle()
        {
            var window = RequireMeetingWindow();
            if (!AudioJoined(window)) throw new ZoomActionError("audio-not-joined");
            return ButtonTitle(MicButton(window), "mic");
        }

        // --- Participants ----------------------------------------------------------

        /// <summary>Where the participants panel is: in the meeting window, or
        /// in a window of its own once the host popped it out (Zoom's "Open
        /// in new window") or while sharing (see ShareParticipants).</summary>
        static El PanelHost(El window)
        {
            return PoppedOutPanel() ?? window;
        }

        /// <summary>The participants panel's own window, if open. It's titled
        /// like the panel's heading ("Participants (15)") and holds the same
        /// list and buttons.</summary>
        static El PoppedOutPanel()
        {
            foreach (var handle in TopWindows(PoppedOutPanelClass, true))
            {
                try
                {
                    var popped = Uia.FromHandle(handle);
                    if (CountedTitle.IsMatch(popped.Name) && Uia.Descendants(popped, Uia.ListType).Count > 0) return popped;
                }
                catch (Exception) { } // the window went away
            }
            return null;
        }

        /// <summary>The window the participants actions start from: the
        /// meeting window, or, while sharing hides it (in Zoom's single
        /// window, its default), the participants list's own window when it's
        /// open (see ShareParticipants). Everything they use is in that window
        /// then, as once the host popped the list out (see PanelHost).</summary>
        static El RequireParticipantsWindow()
        {
            if (FindMeetingWindow() == null && IsSharing())
            {
                var list = PoppedOutPanel();
                if (list != null) return list;
            }
            return RequireMeetingWindow();
        }

        /// <summary>The participants panel's heading ("Participants (3)"): the
        /// text with a count in brackets that isn't part of a list (waiting
        /// room section headers are), or the title of the panel's own window
        /// once popped out. Null while the panel is closed.</summary>
        static El ParticipantsHeading(El window)
        {
            var host = PanelHost(window);
            if (host != window) return host;
            var lists = Uia.Descendants(window, Uia.ListType);
            foreach (var text in Uia.Descendants(window, Uia.TextType))
            {
                if (!CountedTitle.IsMatch(text.Name)) continue;
                var inList = false;
                foreach (var list in lists) if (Contains(list.Rect, text)) inList = true;
                if (!inList) return text;
            }
            return null;
        }

        /// <summary>The participants list: the first list under the panel's
        /// heading (the chat panel, which also holds a list, opens below it),
        /// or the popped-out panel's list. Null while the panel is
        /// closed.</summary>
        static El ParticipantsList(El window)
        {
            var host = PanelHost(window);
            var lists = Uia.Descendants(host, Uia.ListType);
            if (lists.Count == 0) return null;
            if (host != window) return lists[0];
            var heading = ParticipantsHeading(window);
            if (heading == null) return lists[0];
            lists.Sort((a, b) => a.Rect.top.CompareTo(b.Rect.top));
            foreach (var list in lists)
                if (list.Rect.top >= heading.Rect.top && list.Rect.right > heading.Rect.left && list.Rect.left < heading.Rect.right) return list;
            return lists[0];
        }

        static bool ParticipantsPanelOpen(El window)
        {
            return ParticipantsHeading(window) != null || MuteAllButton(window) != null;
        }

        /// <summary>The "Mute all" button at the bottom of the participants
        /// panel, which only the host and co-hosts have: by its learned name,
        /// else by Zoom's Alt+M shortcut, else by its place, [Invite] [Mute
        /// all] [More, a split button] under the participants list.</summary>
        static El MuteAllButton(El window)
        {
            var buttons = Uia.Descendants(PanelHost(window), Uia.ButtonType);
            var known = ByName(buttons, Known.MuteAll);
            if (known != null) return known;
            El found = null;
            foreach (var button in buttons)
                if (HasHotkey(button.Name, HotkeyMuteAll)) found = button;
            if (found == null) found = MuteAllByLayout(window, buttons);
            if (found != null) Known.Learn("muteAll", FirstSegment(found.Name));
            return found;
        }

        /// <summary>The plain buttons in the row under the participants list
        /// ([Invite] [Mute all], for the host), left to right.</summary>
        static List<El> PanelRowButtons(El window)
        {
            var row = new List<El>();
            var list = ParticipantsList(window);
            if (list == null) return row;
            foreach (var button in Named(Uia.Descendants(PanelHost(window), Uia.ButtonType)))
                if (button.Rect.top >= list.Rect.bottom - RowTolerance && button.Rect.right > list.Rect.left && button.Rect.left < list.Rect.right) row.Add(button);
            row.Sort((a, b) => a.Rect.left.CompareTo(b.Rect.left));
            return row;
        }

        /// <summary>The buttons under the participants list, for the user to
        /// pick which one mutes everyone when M3 can't tell.</summary>
        public static Dictionary<string, object> PanelEntries()
        {
            var window = RequireMeetingWindow();
            OpenParticipantsPanel(window);
            var entries = new List<object>();
            foreach (var button in PanelRowButtons(window))
            {
                var name = FirstSegment(button.Name);
                if (name.Length > 0 && !entries.Contains(name)) entries.Add(name);
            }
            return new Dictionary<string, object> { { "entries", entries } };
        }

        /// <summary>Presses the panel button the user picked as "Mute all":
        /// it's the one if Zoom asks to confirm muting everyone (a dialog of
        /// its own class, in every language), which is answered No, and is
        /// then remembered. Otherwise whatever it opened is dismissed.</summary>
        public static Dictionary<string, object> TestMuteAllEntry(string title)
        {
            var window = RequireMeetingWindow();
            OpenParticipantsPanel(window);
            var button = ByName(PanelRowButtons(window), FirstSegment(title ?? ""));
            if (button == null) throw new ZoomActionError("mute-all-entry-not-found");
            var before = ZoomWindows();
            Press(button);
            var dialog = WaitForWindow(MuteAllDialogClass, 4000);
            if (dialog == null)
            {
                return new Dictionary<string, object> { { "isMuteAll", false }, { "windowsLeft", DismissNewWindows(before) } };
            }
            var buttons = ActionRowButtons(dialog);
            if (buttons.Count > 0) Press(buttons[buttons.Count - 1]); // No, to the right of Yes
            if (!WaitUntil(() => TopWindows(MuteAllDialogClass, true).Count == 0, 4000))
                CloseWithEscape(dialog.Raw.CurrentNativeWindowHandle);
            Known.Learn("muteAll", FirstSegment(button.Name));
            return new Dictionary<string, object> { { "isMuteAll", true } };
        }

        static El MuteAllByLayout(El window, List<El> buttons)
        {
            var more = PanelMoreButton(window);
            if (more == null) return null;
            El nearest = null;
            foreach (var button in buttons)
            {
                if (Math.Abs(button.Rect.top - more.Rect.top) > RowTolerance || button.Rect.left >= more.Rect.left) continue;
                if (nearest == null || button.Rect.left > nearest.Rect.left) nearest = button;
            }
            return nearest;
        }

        /// <summary>The participants panel's own "More" button (host only):
        /// the split button in the row under the participants list; the ones
        /// in the rows belong to participants.</summary>
        static El PanelMoreButton(El window)
        {
            var list = ParticipantsList(window);
            if (list == null) return null;
            foreach (var split in Uia.Descendants(PanelHost(window), Uia.SplitButtonType))
                if (split.Rect.top >= list.Rect.bottom - RowTolerance && split.Rect.right > list.Rect.left && split.Rect.left < list.Rect.right) return split;
            return null;
        }

        /// <summary>Presses the toolbar's Participants button: known by its
        /// learned name or Zoom's Alt+U shortcut, in the toolbar or in "More"
        /// (which opens the panel straight away). False if it's nowhere to
        /// be found. `quiet` (M3's every-second reading of raised hands)
        /// doesn't open "More" again for a while once it had no entry by the
        /// names known: it would flash over the meeting every second.</summary>
        static bool PressParticipantsButton(El window, bool quiet = false)
        {
            var buttons = ToolbarButtons(window);
            var names = new List<string>();
            foreach (var button in buttons) names.Add(button.Name);
            var index = FindParticipantsButton(names);
            if (index >= 0)
            {
                Press(buttons[index]);
                return true;
            }
            if (string.IsNullOrEmpty(Known.Participants) && string.IsNullOrEmpty(Known.ParticipantsPanel)) return false;
            var known = Known.Participants + "\n" + Known.ParticipantsPanel;
            if (quiet && known == moreMissedFor && DateTime.UtcNow < moreMissedUntil) return false;
            var grid = OpenMoreGrid(window);
            if (grid == null) return false;
            var entries = GridEntries(grid);
            var titles = new List<string>(entries.Keys);
            var entry = FindParticipantsEntry(titles);
            if (entry < 0)
            {
                CloseAll(MoreGridClass);
                moreMissedFor = known;
                moreMissedUntil = DateTime.UtcNow.AddMinutes(MoreMissQuietMinutes);
                return false;
            }
            moreMissedFor = null;
            Press(entries[titles[entry]]);
            return true;
        }

        // The names "More" last had no Participants entry by, and until when
        // the quiet reading of raised hands leaves it shut for them (see
        // PressParticipantsButton). The helper runs for as long as M3 does.
        static string moreMissedFor;
        static DateTime moreMissedUntil;
        const int MoreMissQuietMinutes = 5;

        /// <summary>Whether a control's name is Participants: the toolbar
        /// button's as learned, or the panel's title, whatever its case.
        /// Zoom 7.2 doesn't name them alike: in French, "Participants" (the
        /// panel's title, and its entry in "More") once Zoom moved the
        /// button there, but "Participant·es, fermer le panneau, …" in the
        /// toolbar, which starts with a capital only while the panel is open
        /// ("participant·es, ouvrir le panneau, …" once closed). Zoom moves
        /// the button between the toolbar and "More" as it's used, so
        /// learning one name must never lose the other: the setup
        /// assistant's checks found the toolbar's, then couldn't reopen the
        /// panel from "More" by it, and asked the user which entry it was,
        /// over and over.</summary>
        static bool IsParticipantsName(string name)
        {
            return SameTitle(name, Known.Participants) || SameTitle(name, Known.ParticipantsPanel);
        }

        static bool SameTitle(string name, string title)
        {
            return !string.IsNullOrEmpty(title) && string.Equals(name, title, StringComparison.OrdinalIgnoreCase);
        }

        /// <summary>Which of the toolbar's buttons (their names, left to
        /// right) is Participants: the one with Zoom's Alt+U, else one named
        /// as learned (see IsParticipantsName); its name is learned when new.
        /// -1 if none is.</summary>
        public static int FindParticipantsButton(IList<string> names)
        {
            var index = -1;
            for (var i = 0; i < names.Count; i++)
                if (HasHotkey(names[i], HotkeyParticipants)) index = i;
            for (var i = 0; index < 0 && i < names.Count; i++)
                if (IsParticipantsName(FirstSegment(names[i]))) index = i;
            if (index < 0) return index;
            var name = FirstSegment(names[index]);
            if (!SameTitle(name, Known.Participants)) Known.Learn("participants", name);
            return index;
        }

        /// <summary>Which of the "More" grid's entries (their titles, see
        /// GridEntries) is Participants, by either name it's known by (see
        /// IsParticipantsName). -1 if none is.</summary>
        public static int FindParticipantsEntry(IList<string> titles)
        {
            for (var i = 0; i < titles.Count; i++)
                if (IsParticipantsName(titles[i])) return i;
            return -1;
        }

        /// <summary>For the setup assistant's check (`reopen`): closes the
        /// participants panel through its button (see PressParticipantsButton,
        /// never Zoom's Alt+U, which the user may have given to something
        /// else), so the check then opens it through that same button rather
        /// than finding it open. A panel the user had open hid a button M3
        /// couldn't find, which the assistant then never asked about
        /// (MMM-V2-3MJ). Nothing is closed while the panel is closed, or
        /// popped out into a window of its own, which is left as it is. No
        /// button: participants-button-not-found, for the user to point M3 to
        /// it; one pressed that didn't close the panel isn't it either
        /// (participants-panel-not-closed), and whatever it opened is
        /// dismissed.</summary>
        static void CloseParticipantsPanelFirst(El window)
        {
            if (!ParticipantsPanelOpen(window) || PoppedOutPanel() != null) return;
            // Its title, to find it in "More" by, should Zoom move its button
            // there on closing.
            LearnParticipantsNames(window);
            var before = ZoomWindows();
            if (!PressParticipantsButton(window)) throw new ZoomActionError("participants-button-not-found");
            if (WaitUntil(() => !ParticipantsPanelOpen(window), 5000))
            {
                // The meeting window narrows as the panel closes, and Zoom
                // closes the menus open while it does: "More" would close
                // under the press that reopens the panel.
                Thread.Sleep(PanelSettleMs);
                return;
            }
            DismissNewWindows(before);
            throw new ZoomActionError("participants-panel-not-closed");
        }

        const int PanelSettleMs = 500;

        /// <summary>Remembers the open participants panel's title
        /// ("Participants" in "Participants (5)"), which is also its entry's
        /// in "More" (see IsParticipantsName): the panel may have been opened
        /// by hand. It's kept apart from the button's name, which can read
        /// otherwise (in French Zoom 7.2, "participant·es, ouvrir le panneau,
        /// …" above a "Participants (5)" heading): replaced by the heading's,
        /// the button was found only by Zoom's Alt+U from then on, and not at
        /// all once that shortcut was changed (MMM-V2-3MJ).</summary>
        public static void LearnPanelHeading(string heading)
        {
            Known.Learn("participantsPanel", CountedTitle.Match(heading ?? "").Groups[1].Value.Trim());
        }

        /// <summary>Remembers what the open participants panel shows: its
        /// title (see LearnPanelHeading) and the "Mute all" button's
        /// name.</summary>
        static void LearnParticipantsNames(El window)
        {
            LearnPanelTitle(window);
            MuteAllButton(window);
        }

        static void LearnPanelTitle(El window)
        {
            var heading = ParticipantsHeading(window);
            if (heading != null) LearnPanelHeading(heading.Name);
        }

        /// <summary>Opens the participants panel, through its button (see
        /// PressParticipantsButton) or else Zoom's Alt+U (`typeKeys`), typed
        /// only once the meeting window is really in front: it would go to
        /// whatever else is. When neither works, M3 asks the user which entry
        /// it is (participants-button-not-found), as it does for Share; a
        /// button that was found but opened no panel is
        /// participants-panel-not-opened.</summary>
        static void OpenParticipantsPanel(El window, bool typeKeys = true)
        {
            if (!ParticipantsPanelOpen(window))
            {
                var pressed = PressParticipantsButton(window, !typeKeys);
                if (!pressed && !(typeKeys && TypeParticipantsShortcut(window)))
                    throw new ZoomActionError("participants-button-not-found");
                if (!WaitUntil(() => ParticipantsPanelOpen(window), 5000))
                    throw new ZoomActionError(pressed ? "participants-panel-not-opened" : "participants-button-not-found");
            }
            LearnParticipantsNames(window);
        }

        /// <summary>Types Zoom's Alt+U into the meeting window, once it's in
        /// front and no key is held. False, typing nothing, if it isn't.</summary>
        static bool TypeParticipantsShortcut(El window)
        {
            Focus(window);
            if (Native.GetForegroundWindow() != HandleOf(window) || ModifierHeld()) return false;
            AltKey('U');
            return true;
        }

        public static Dictionary<string, object> MuteAll(bool allowSelfUnmute)
        {
            var window = RequireMeetingWindow();
            OpenParticipantsPanel(window);
            var button = MuteAllButton(window);
            if (button == null) throw new ZoomActionError("mute-all-button-not-found");
            Press(button);
            var dialog = WaitForWindow(MuteAllDialogClass, 5000);
            if (dialog == null) throw new ZoomActionError("mute-all-dialog-not-found");
            var checkboxes = Uia.Descendants(dialog, Uia.CheckBoxType);
            if (checkboxes.Count == 0) throw new ZoomActionError("allow-unmute-checkbox-not-found");
            SetChecked(checkboxes[0], allowSelfUnmute);
            var buttons = ActionRowButtons(dialog);
            if (buttons.Count != 2) throw new ZoomActionError("mute-all-confirm-not-found");
            Press(buttons[0]); // Yes; No is to its right
            if (!WaitUntil(() => TopWindows(MuteAllDialogClass, true).Count == 0, 4000))
                throw new ZoomActionError("mute-all-not-confirmed");
            return Changed(true);
        }

        public static Dictionary<string, object> AskAllToUnmute()
        {
            var window = RequireMeetingWindow();
            OpenParticipantsPanel(window);
            var more = PanelMoreButton(window);
            if (more == null) throw new ZoomActionError("participants-more-button-not-found");
            var menu = OpenMenuFrom(more, 4000);
            if (menu == null) throw new ZoomActionError("participants-menu-not-found");
            // "Ask all to unmute" heads the menu's first group, joined by
            // "Clear all feedback" while anyone has a reaction or hand up.
            // Where it isn't offered, the first group holds on/off options
            // (which support the Toggle pattern) that must not be toggled by
            // mistake.
            var groups = MenuGroups(menu);
            var first = groups.Count == 0 ? null : groups[0];
            if (first == null || first.Count < 1 || first.Count > 2 || IsToggleItem(first[0]))
            {
                CloseAll(MenuClass);
                throw new ZoomActionError("ask-to-unmute-item-not-found");
            }
            Press(first[0]);
            return Changed(true);
        }

        sealed class Row
        {
            public El Element;
            public string Name;
            public string Details;
            public string Section;
        }

        /// <summary>Rows of the participants list, split into the waiting room and
        /// the meeting. Section headers ("Waiting room (2)") only exist while
        /// someone is waiting; the waiting room is then the first section.</summary>
        static List<Row> ParticipantRows(El window)
        {
            var list = ParticipantsList(window);
            if (list == null) return new List<Row>();
            return RowsOf(Uia.Descendants(list, Uia.ListItemType), null);
        }

        /// <summary>The rows of the list's items (see ParticipantRows). With
        /// `withWord`, only those whose details have that word, the others
        /// left out before their name is read (one look into the row each).</summary>
        static List<Row> RowsOf(List<El> rows, string withWord)
        {
            var result = new List<Row>();
            var headers = new List<int>();
            for (int i = 0; i < rows.Count; i++)
                if (SectionHeader.IsMatch(SplitSegments(rows[i].Name)[0])) headers.Add(i);
            for (int i = 0; i < rows.Count; i++)
            {
                if (headers.Contains(i)) continue;
                if (withWord != null && !HasWord(rows[i].Name, withWord)) continue;
                var section = headers.Count >= 2 && headers[0] < i && i < headers[1] ? "waiting" : "meeting";
                var texts = Named(Uia.Descendants(rows[i], Uia.TextType));
                result.Add(new Row
                {
                    Element = rows[i],
                    Name = texts.Count > 0 ? texts[0].Name : FirstSegment(rows[i].Name),
                    Details = rows[i].Name,
                    Section = section,
                });
            }
            return result;
        }

        /// <summary>Who is in the meeting. With `peek`, only as the
        /// participants panel shows it when it's open already, read without
        /// pressing or bringing back anything (M3 asks before it presses
        /// Zoom's buttons for its check, and this tells whether it will, see
        /// zoom-startup-check.ts): nothing (no `participants`) while the panel
        /// is closed, or while the meeting window can't be read as it is
        /// (Zoom's mini view, or minimized). With `reopen`, an open panel is
        /// closed and opened again through its button first (see
        /// CloseParticipantsPanelFirst): the setup assistant's test of the
        /// entry the user picked as the Participants button.</summary>
        public static Dictionary<string, object> Participants(bool peek, bool reopen)
        {
            if (peek) return PeekParticipants();
            var window = RequireParticipantsWindow();
            if (reopen) CloseParticipantsPanelFirst(window);
            OpenParticipantsPanel(window);
            return ParticipantsReply(window);
        }

        static Dictionary<string, object> PeekParticipants()
        {
            var unknown = new Dictionary<string, object>();
            var window = FindMeetingWindow();
            if (window == null || Native.IsIconic(HandleOf(window)) || !ParticipantsPanelOpen(window)) return unknown;
            return ParticipantsReply(window);
        }

        static Dictionary<string, object> ParticipantsReply(El window)
        {
            var rows = new List<object>();
            foreach (var row in ParticipantRows(window))
            {
                rows.Add(new Dictionary<string, object>
                {
                    { "details", row.Details },
                    { "name", row.Name },
                    { "section", row.Section },
                });
            }
            return new Dictionary<string, object> { { "participants", rows } };
        }

        static Row WaitingRow(El window, string name)
        {
            foreach (var row in ParticipantRows(window))
                if (row.Section == "waiting" && row.Name == name) return row;
            return null;
        }

        /// <summary>Admits a waiting participant without the mouse: selecting
        /// their row gives it the keyboard focus (Zoom comes forward), and
        /// Space then admits them, as the row's name says ("..., press Space
        /// to admit"). The key is only pressed once the row surely has the
        /// focus, so it can't reach anything else. False if it wasn't
        /// pressed.</summary>
        static bool AdmitByKeyboard(El panel, Row row)
        {
            if (!TrySelect(row.Element)) return false;
            if (!WaitUntil(() => HasKeyboardFocus(row.Element), 1000))
            {
                // Zoom didn't come forward by itself.
                Focus(panel);
                if (!HasKeyboardFocus(row.Element)) return false;
            }
            TapKey(Native.VkSpace);
            return true;
        }

        /// <summary>Admits waiting participants by name (everyone waiting, if no
        /// names). Each waiting row reveals its "Admit" button only while
        /// hovered, and the list reshuffles after every admission, so rows are
        /// looked up afresh.</summary>
        public static Dictionary<string, object> Admit(List<string> names)
        {
            var window = RequireParticipantsWindow();
            OpenParticipantsPanel(window);
            var waiting = new List<string>();
            foreach (var row in ParticipantRows(window))
                if (row.Section == "waiting" && (names.Count == 0 || names.Contains(row.Name)) && !waiting.Contains(row.Name))
                    waiting.Add(row.Name);
            var admitted = new List<object>();
            var panel = PanelHost(window);
            var handle = panel.Raw.CurrentNativeWindowHandle;
            foreach (var name in waiting)
            {
                var current = name;
                var row = WaitingRow(window, current);
                if (row == null) continue;
                // Zoom only paints the Admit button while the row is hovered;
                // some versions expose it all the time (no mouse needed). Zoom
                // 7 doesn't, but takes Space on the row (see AdmitByKeyboard).
                // Only if neither works is the row really hovered.
                var unhovered = Named(Uia.Descendants(row.Element, Uia.ButtonType));
                var pressed = unhovered.Count > 0 && TryInvoke(unhovered[0]);
                if (!pressed && AdmitByKeyboard(panel, row))
                    pressed = WaitUntil(() => WaitingRow(window, current) == null, 3000);
                if (!pressed)
                {
                    Focus(panel);
                    Func<bool> pressAdmit = () =>
                    {
                        Hover(row.Element);
                        Thread.Sleep(500);
                        var hovered = WaitingRow(window, current);
                        if (hovered == null) return false;
                        var buttons = Named(Uia.Descendants(hovered.Element, Uia.ButtonType));
                        if (buttons.Count == 0) return false;
                        Press(buttons[0]);
                        return true;
                    };
                    pressed = ShowsAt(handle, row.Element.CenterX, row.Element.CenterY)
                        ? pressAdmit()
                        : Lifted(handle, pressAdmit);
                }
                if (pressed && WaitUntil(() => WaitingRow(window, current) == null, 5000)) admitted.Add(name);
            }
            return new Dictionary<string, object> { { "admitted", admitted }, { "changed", admitted.Count > 0 } };
        }

        // --- Raised hands -----------------------------------------------------------

        /// <summary>What Zoom says about each person in the meeting (not the
        /// waiting room), by name.</summary>
        static Dictionary<string, string> MeetingRowDetails(El window)
        {
            var result = new Dictionary<string, string>();
            foreach (var row in ParticipantRows(window))
                if (row.Section == "meeting" && !result.ContainsKey(row.Name)) result[row.Name] = row.Details;
            return result;
        }

        /// <summary>A row's name, split into Zoom's comma-separated pieces
        /// ("Name, Host, me, Audio muted, Hand raised").</summary>
        static List<string> Segments(string details)
        {
            var result = new List<string>();
            foreach (var piece in SplitSegments(details))
            {
                var trimmed = piece.Trim();
                if (trimmed.Length > 0) result.Add(trimmed);
            }
            return result;
        }

        /// <summary>The one row of a person in the meeting. Two people with the
        /// same name can't be told apart, so neither is acted on.</summary>
        static Row UniqueMeetingRow(El window, string name)
        {
            Row found = null;
            foreach (var row in ParticipantRows(window))
            {
                if (row.Section != "meeting" || row.Name != name) continue;
                if (found != null) throw new ZoomActionError("participant-name-ambiguous");
                found = row;
            }
            return found;
        }

        static bool Contains(tagRECT outer, El inner)
        {
            return inner.Rect.left >= outer.left && inner.Rect.right <= outer.right
                && inner.Rect.top >= outer.top && inner.Rect.bottom <= outer.bottom;
        }

        /// <summary>A participant row's buttons (the microphone one first,
        /// "More" last), checked to belong to that very row: found by name and
        /// inside its rectangle. Zoom only paints them while the row is
        /// hovered, but exposes them (and their Invoke) all the time. Null if
        /// the row is gone or has no buttons.</summary>
        static List<El> HoveredRowButtons(El window, string name)
        {
            var hovered = UniqueMeetingRow(window, name);
            if (hovered == null) return null;
            var buttons = new List<El>();
            foreach (var button in Named(Uia.Descendants(hovered.Element, Uia.ButtonType)))
                if (Contains(hovered.Element.Rect, button)) buttons.Add(button);
            foreach (var button in Named(Uia.Descendants(hovered.Element, Uia.SplitButtonType)))
                if (Contains(hovered.Element.Rect, button)) buttons.Add(button);
            if (buttons.Count == 0) return null;
            buttons.Sort((a, b) => a.Rect.left.CompareTo(b.Rect.left));
            return buttons;
        }

        /// <summary>Runs an action on a row's buttons. They're read without
        /// moving the mouse; only a row that exposes none is hovered for real
        /// (lifting the window above always-on-top ones if needed, see Admit),
        /// which `hovered` reports.</summary>
        static T WithRowButtons<T>(El window, Row row, string name, Func<List<El>, T> action, T notFound, out bool hovered)
        {
            hovered = false;
            var buttons = HoveredRowButtons(window, name);
            if (buttons != null) return action(buttons);

            hovered = true;
            var panel = PanelHost(window);
            var handle = panel.Raw.CurrentNativeWindowHandle;
            Focus(panel);
            Func<T> run = () =>
            {
                Hover(row.Element);
                Thread.Sleep(500);
                var found = HoveredRowButtons(window, name);
                return found == null ? notFound : action(found);
            };
            return ShowsAt(handle, row.Element.CenterX, row.Element.CenterY) ? run() : Lifted(handle, run);
        }

        static T WithRowButtons<T>(El window, Row row, string name, Func<List<El>, T> action, T notFound)
        {
            bool hovered;
            return WithRowButtons(window, row, name, action, notFound, out hovered);
        }

        /// <summary>Opens a row's "More" menu (its last button) and returns the
        /// menu, or null.</summary>
        static El OpenRowMenu(El window, Row row, string name)
        {
            El menu = null;
            var opened = WithRowButtons(window, row, name, buttons =>
            {
                if (buttons.Count < 2) return false;
                menu = OpenMenuFrom(buttons[buttons.Count - 1], 4000);
                return true;
            }, false);
            return opened ? menu : null;
        }

        /// <summary>A participant row's hover buttons, told apart by name first:
        /// the host's own Mute/Unmute button names (learned by the setup
        /// assistant), the "Lower hand" and "Ask to unmute" names (learned
        /// from the first rows M3 acts on). Only a button nobody could name
        /// falls back to Zoom's layout, [Profile, on some computers] [Lower
        /// hand, only while the hand is up] [microphone] [video, when any]
        /// [More], which also
        /// teaches the names; a stale learned name is then replaced rather
        /// than refused. A row that fits neither is left alone.</summary>
        sealed class RowLayout
        {
            public string AskToUnmuteTitle;
            public El LowerHand;
            public string LowerHandTitle;
            public El Mic;
            public bool Unmuted;
        }

        static El ByName(List<El> buttons, string title)
        {
            if (string.IsNullOrEmpty(title)) return null;
            foreach (var button in buttons)
                if (FirstSegment(button.Name) == title) return button;
            return null;
        }

        /// <summary>Which of a row's buttons, given their control types left to
        /// right, aren't "More". That one is the split button, or the last one
        /// should Zoom show no split button (never seen so far, but counted
        /// among the others it would make a row look unknown).</summary>
        public static int[] PlainRowButtons(int[] types)
        {
            var hasSplit = Array.IndexOf(types, Uia.SplitButtonType) >= 0;
            var plain = new List<int>();
            for (var i = 0; i < types.Length; i++)
            {
                var isMore = hasSplit ? types[i] == Uia.SplitButtonType : i == types.Length - 1;
                if (!isMore) plain.Add(i);
            }
            return plain.ToArray();
        }

        static bool Mentions(El button, string name)
        {
            return button.Name.IndexOf(name, StringComparison.Ordinal) >= 0;
        }

        // A shorter name may well be part of a button's own title ("Hand" in
        // "Lower Hand"), so finding it there doesn't prove a Profile button.
        const int TellingNameLength = 5;

        /// <summary>Whether a row's buttons, "More" left out, start with the one
        /// some computers on Zoom 7.3 add, "[participant's name] Profile"
        /// (issue #11760). It's known in any language by the person's name in
        /// it, or, when that name is too short to tell, by the place of the
        /// buttons after it. Null when neither tells: taken for "Lower hand" or
        /// the microphone, the wrong button would be pressed and its name
        /// learned. `mic` is the one found by the host's own Mute/Unmute
        /// names: unlike the names learned from rows, those can't have come
        /// from a Profile button.</summary>
        static bool? StartsWithProfile(List<El> plain, string name, El mic, El lowerHand, bool handRaised)
        {
            if (plain.Count == 0 || plain[0] == mic || !Mentions(plain[0], name)) return false;
            // "Lower hand" comes first, but for a Profile button.
            if (plain.IndexOf(lowerHand) > 0) return true;
            var othersMention = plain.FindIndex(1, button => Mentions(button, name)) > 0;
            if (!othersMention && name.Length >= TellingNameLength && plain[0].Name.Length > name.Length) return true;
            var micPlace = handRaised ? 1 : 0;
            if (mic != null) return plain.IndexOf(mic) > micPlace;
            // More than [Lower hand, hand up] [microphone] [video].
            if (!othersMention && plain.Count > micPlace + 2) return true;
            return null;
        }

        static RowLayout ReadRowLayout(List<El> buttons, string name, string micOnTitle, string micOffTitle, string lowerHandTitle, string askToUnmuteTitle, bool handRaised)
        {
            var types = new List<int>();
            foreach (var button in buttons) types.Add(button.ControlType);
            var plain = new List<El>();
            foreach (var index in PlainRowButtons(types.ToArray())) plain.Add(buttons[index]);
            var layout = new RowLayout();

            // By name.
            layout.Mic = ByName(plain, micOnTitle);
            if (layout.Mic != null) layout.Unmuted = true;
            if (layout.Mic == null) layout.Mic = ByName(plain, micOffTitle);
            var profile = StartsWithProfile(plain, name, layout.Mic, ByName(plain, lowerHandTitle), handRaised);
            if (profile == null) return null;
            // Left out before the learned names are looked for: an earlier M3
            // may have learned this very button's as "Lower hand".
            if (profile == true) plain.RemoveAt(0);
            layout.LowerHand = ByName(plain, lowerHandTitle);
            if (layout.Mic == null)
            {
                var ask = ByName(plain, askToUnmuteTitle);
                // Nor is "Lower hand" the microphone, though an earlier M3 may
                // have learned it as such, having taken Profile for it: it's
                // the first of three buttons while the hand is up.
                var isLowerHand = ask == layout.LowerHand || (handRaised && plain.Count == 3 && ask == plain[0]);
                if (!isLowerHand) layout.Mic = ask;
            }

            // By place, for what no name could tell.
            if (handRaised && layout.LowerHand == null)
            {
                // [Lower hand] [microphone] [video?]: two or three buttons,
                // the first of which is no microphone button.
                if (plain.Count < 2 || plain.Count > 3) return null;
                if (layout.Mic == plain[0]) return null;
                layout.LowerHand = plain[0];
                layout.LowerHandTitle = FirstSegment(plain[0].Name);
            }
            if (layout.Mic == null)
            {
                var rest = new List<El>();
                foreach (var button in plain) if (button != layout.LowerHand) rest.Add(button);
                // [microphone] [video?]: one or two buttons.
                if (rest.Count < 1 || rest.Count > 2) return null;
                layout.Mic = rest[0];
                var micTitle = FirstSegment(layout.Mic.Name);
                // Not Mute, not Unmute: "Ask to unmute", worth remembering.
                if (micTitle != micOnTitle && micTitle != micOffTitle) layout.AskToUnmuteTitle = micTitle;
            }
            if (layout.LowerHand == layout.Mic) return null;
            return layout;
        }

        // What stands for the participant's own name in a report.
        const string ParticipantNameMask = "[participant]";

        /// <summary>A participant row's control name for M3's reports: Zoom
        /// may name a row's buttons after the person, so their name is masked
        /// wherever it appears (in any case), and so are long numbers (see
        /// MaskNumbers).</summary>
        public static string MaskParticipantName(string text, string name)
        {
            if (string.IsNullOrEmpty(text) || string.IsNullOrEmpty(name)) return MaskNumbers(text);
            return MaskNumbers(Regex.Replace(text, Regex.Escape(name), ParticipantNameMask, RegexOptions.IgnoreCase));
        }

        /// <summary>What a participant's row showed when its buttons couldn't
        /// be told apart (see ReadRowLayout), for the failure's report: its
        /// buttons left to right, by name (the person's own masked, see
        /// MaskParticipantName) and kind ("split" for "More"), none when it
        /// showed none; whether their hand was up; whether the row had to be
        /// hovered for real; and the names the buttons were looked for by.
        /// Under "participantRow" (see ZoomActionError.Seen).</summary>
        static Dictionary<string, object> RowSeen(List<El> buttons, string name, bool handRaised, bool hovered, string micOnTitle, string micOffTitle, string lowerHandTitle, string askToUnmuteTitle)
        {
            var seen = new List<object>();
            if (buttons != null)
            {
                foreach (var button in buttons)
                {
                    seen.Add(new Dictionary<string, object>
                    {
                        { "kind", button.ControlType == Uia.SplitButtonType ? "split" : "button" },
                        { "name", MaskParticipantName(button.Name, name) },
                    });
                }
            }
            var row = new Dictionary<string, object>
            {
                { "buttons", seen },
                { "handRaised", handRaised },
                { "hovered", hovered },
                {
                    "lookedFor", new Dictionary<string, object>
                    {
                        { "askToUnmute", askToUnmuteTitle },
                        { "lowerHand", lowerHandTitle },
                        { "micOff", micOffTitle },
                        { "micOn", micOnTitle },
                    }
                },
            };
            return new Dictionary<string, object> { { "participantRow", row } };
        }

        static List<string> MenuItemNames(El menu)
        {
            var names = new List<string>();
            foreach (var item in MenuItems(menu)) names.Add(FirstSegment(item.Name));
            return names;
        }

        static void CloseMenu()
        {
            CloseAll(MenuClass);
        }

        // --- The host's own hand ----------------------------------------------------

        static bool IsOtherButton(El button)
        {
            foreach (var hotkey in OtherButtonHotkeys)
                if (HasHotkey(button.Name, hotkey)) return true;
            return false;
        }

        /// <summary>The toolbar's Reactions button, found by its shortcut
        /// (Ctrl+Shift+Y): the only sure sign that a button opens the Reactions
        /// panel, since a name may well be the plain Raise hand button.</summary>
        static El ReactButtonByHotkey(El window)
        {
            foreach (var button in ToolbarButtons(window))
                if (ReactHotkey.IsMatch(button.Name)) return button;
            return null;
        }

        /// <summary>The toolbar's Reactions button, known by its shortcut
        /// (Ctrl+Shift+Y) or else by its name, learned earlier or picked by
        /// the user (never one of the OtherButtonHotkeys buttons). Null while
        /// Zoom keeps it in its "More" menu, as it does once the toolbar runs
        /// out of room (the participants panel narrows it).</summary>
        static El ReactButton(El window, string reactTitle)
        {
            var react = ReactButtonByHotkey(window);
            if (react != null) return react;
            var buttons = ToolbarButtons(window);
            buttons.RemoveAll(IsOtherButton);
            return ByName(buttons, reactTitle);
        }

        /// <summary>The toolbar's plain Raise hand/Lower hand button, which
        /// Zoom shows instead of the Reactions button on accounts where
        /// reactions are turned off: found by its shortcut (Alt+Y), since its
        /// name is in the user's language. Null when Zoom keeps it in its
        /// "More" menu (the toolbar being narrow) or offers Reactions.</summary>
        static El HandToolbarButton(El window)
        {
            foreach (var button in ToolbarButtons(window))
                if (HasHotkey(button.Name, HotkeyRaiseHand)) return button;
            return null;
        }

        /// <summary>Presses Zoom's plain Raise hand/Lower hand button, named
        /// `title`: the toolbar button, or else the "More" entry (its name is
        /// in the user's language, learned earlier or picked by the user).
        /// Reports the button pressed and, when it came from "More", the
        /// entry titles before the press (its name changes with the hand's
        /// state, see LearnHandRaised). False when Zoom has neither.</summary>
        static bool PressHandTitle(El window, string title, out El pressed, out List<string> entriesBefore)
        {
            pressed = null;
            entriesBefore = null;
            if (string.IsNullOrEmpty(title)) return false;
            pressed = ByName(ToolbarButtons(window), title);
            if (pressed != null)
            {
                Press(pressed);
                return true;
            }
            var grid = OpenMoreGrid(window);
            if (grid == null) return false;
            var entries = GridEntries(grid);
            var titles = new List<string>();
            foreach (var key in entries.Keys) titles.Add(key);
            El entry;
            if (!entries.TryGetValue(title, out entry))
            {
                CloseAll(MoreGridClass);
                return false;
            }
            pressed = entry;
            entriesBefore = titles;
            Press(entry);
            return true;
        }

        /// <summary>What the plain Raise hand button reads once the hand is up
        /// ("Lower hand", in the user's language): the toolbar button at the
        /// same place, or the "More" entry that changed names. Null if neither
        /// can be read.</summary>
        static string ChangedHandTitle(El window, El pressed, List<string> entriesBefore)
        {
            return entriesBefore == null
                ? ChangedToolbarTitle(window, pressed)
                : ChangedGridEntry(window, entriesBefore);
        }

        /// <summary>The toolbar button where `before` was. Not at the very same
        /// pixel: Zoom sizes a button to its label, so a renamed one ("Lever
        /// la main" to "Baisser la main" in 7.2.5) moves its neighbours and
        /// itself by a few pixels. The one whose middle is nearest, within
        /// half of `before`'s width; null if none is.</summary>
        static El ToolbarButtonNear(El window, El before)
        {
            El nearest = null;
            var best = (before.Rect.right - before.Rect.left) / 2;
            foreach (var button in ToolbarButtons(window))
            {
                if (Math.Abs(button.Rect.top - before.Rect.top) > RowTolerance) continue;
                var distance = Math.Abs(button.CenterX - before.CenterX);
                if (distance > best) continue;
                best = distance;
                nearest = button;
            }
            return nearest;
        }

        static string ChangedToolbarTitle(El window, El pressed)
        {
            var was = FirstSegment(pressed.Name);
            string title = null;
            WaitUntil(() =>
            {
                var button = ToolbarButtonNear(window, pressed);
                title = button == null ? null : FirstSegment(button.Name);
                return !string.IsNullOrEmpty(title) && title != was;
            }, 3000);
            if (!string.IsNullOrEmpty(title) && title != was) return title;
            // It moved into "More" meanwhile, where its shortcut isn't shown.
            var hand = HandToolbarButton(window);
            return hand == null ? null : FirstSegment(hand.Name);
        }

        /// <summary>The "More" menu's entry titles, the menu closed again.</summary>
        static List<string> MoreEntryTitles(El window)
        {
            var titles = new List<string>();
            var grid = OpenMoreGrid(window);
            if (grid == null) return titles;
            foreach (var title in GridEntries(grid).Keys) titles.Add(title);
            CloseAll(MoreGridClass);
            return titles;
        }

        static string ChangedGridEntry(El window, List<string> before)
        {
            foreach (var title in MoreEntryTitles(window))
                if (!before.Contains(title)) return title;
            return null;
        }

        /// <summary>Whether the entry picked or learned as Zoom's React button
        /// is in fact its plain Raise hand button (accounts without
        /// reactions): pressed, and a row then shows the raised hand. Whatever
        /// else the press opened is closed again.</summary>
        static bool TryPlainHandButton(El window, string title, Dictionary<string, string> before, out El pressed, out List<string> entriesBefore)
        {
            pressed = null;
            entriesBefore = null;
            var windows = ZoomWindows();
            if (!PressHandTitle(window, title, out pressed, out entriesBefore)) return false;
            string name;
            List<string> words;
            // Pressed something, but only a row change says it raised a hand:
            // any other entry (Record, Breakout rooms) does nothing of the sort.
            if (WaitForAddedWords(window, before, null, 2500, out name, out words)) return true;
            // Zoom's Reactions panel opened instead (or nothing did): closed
            // again before trying it as the React button.
            if (TopWindows(ReactionPanelClass, true).Count == 0) DismissNewWindows(windows);
            return false;
        }

        /// <summary>"Mão levantada" and an equivalent with a non-breaking
        /// space are the same word: Zoom's labels use either.</summary>
        static string Normalized(string text)
        {
            return Regex.Replace(text ?? "", @"\s+", " ").Trim();
        }

        /// <summary>Whether a row's details contain the word M3 learned: Zoom's
        /// mark for a raised hand, in the user's language.</summary>
        static bool HasWord(string details, string phrase)
        {
            if (string.IsNullOrEmpty(phrase)) return false;
            var wanted = Normalized(phrase);
            foreach (var segment in Segments(details))
                if (Normalized(segment) == wanted) return true;
            return false;
        }

        /// <summary>The meeting rows, read again until two reads agree. Zoom
        /// lays the list out and fills in its labels while the panel opens, and
        /// a baseline read half-way through would make that look like a change
        /// nobody made (a word added to the host's row, say).</summary>
        static Dictionary<string, string> SettledMeetingRows(El window)
        {
            var rows = MeetingRowDetails(window);
            Thread.Sleep(PollIntervalMs);
            WaitUntil(() =>
            {
                var next = MeetingRowDetails(window);
                var same = next.Count == rows.Count;
                if (same)
                    foreach (var entry in next)
                    {
                        string old;
                        if (!rows.TryGetValue(entry.Key, out old) || old != entry.Value) { same = false; break; }
                    }
                rows = next;
                return same;
            }, 1500);
            return rows;
        }

        /// <summary>The first person in the meeting's list: Zoom lists the host
        /// (the one whose own hand M3 raises) first.</summary>
        static string FirstMeetingName(El window)
        {
            foreach (var row in ParticipantRows(window))
                if (row.Section == "meeting") return row.Name;
            return null;
        }

        /// <summary>Waits for Zoom to add words to a participant's row, how it
        /// marks that their hand is up in the user's language, and reports
        /// whose row and which words. The host's row is looked at first, since
        /// only their hand was raised; rows that weren't in the baseline are
        /// ignored (someone joined), and the words must still be there on the
        /// next read, so a row redrawing itself isn't taken for a hand.
        /// Several words can appear at once (a label Zoom fills in late), so
        /// which one is the hand mark is settled by lowering the hand again.
        /// False if no such row changed in time.</summary>
        static bool WaitForAddedWords(El window, Dictionary<string, string> before, string host, int timeoutMs, out string name, out List<string> added)
        {
            string foundName = null;
            List<string> found = null;
            var seen = new Dictionary<string, string>();
            var foundIt = WaitUntil(() =>
            {
                var rows = MeetingRowDetails(window);
                var order = new List<string>();
                if (host != null && rows.ContainsKey(host)) order.Add(host);
                foreach (var key in rows.Keys) if (!order.Contains(key)) order.Add(key);
                foreach (var key in order)
                {
                    string old;
                    if (!before.TryGetValue(key, out old)) continue;
                    var oldSegments = Segments(old);
                    var words = new List<string>();
                    foreach (var segment in Segments(rows[key]))
                        if (!oldSegments.Contains(segment)) words.Add(segment);
                    if (words.Count == 0) { seen.Remove(key); continue; }
                    var signature = string.Join("\u0001", words);
                    string previous;
                    if (seen.TryGetValue(key, out previous) && previous == signature)
                    {
                        foundName = key;
                        found = words;
                        return true;
                    }
                    seen[key] = signature;
                }
                return false;
            }, timeoutMs);
            name = foundName;
            added = found;
            return foundIt;
        }

        /// <summary>Waits for the words Zoom added when the hand went up to
        /// leave that row again, and reports the one that did: with a word of
        /// its own, that is how Zoom marks a raised hand. False when none went
        /// away (the hand is still up) or when several did (nothing tells the
        /// hand mark from the rest).</summary>
        static bool WaitForRemovedWord(El window, string name, List<string> added, int timeoutMs, out string phrase)
        {
            var gone = new List<string>();
            var lowered = WaitUntil(() =>
            {
                string now;
                if (!MeetingRowDetails(window).TryGetValue(name, out now)) return false;
                gone = new List<string>();
                foreach (var word in added)
                    if (!HasWord(now, word)) gone.Add(word);
                return gone.Count > 0;
            }, timeoutMs);
            phrase = lowered && gone.Count == 1 ? gone[0] : null;
            return phrase != null;
        }

        /// <summary>Opens Zoom's Reactions panel, the way sharing opens its
        /// picker: through the toolbar's Reactions button, else its entry in
        /// "More" (found by its name). From "More", Zoom only moves the button
        /// onto the toolbar, so it's then pressed there. `learnedTitle` is the
        /// button's name. When the button can't be found, or a button found by
        /// name opens no Reactions panel, M³ asks the user which entry it is
        /// (react-button-not-found), as it does for Share.</summary>
        static El OpenReactionPanel(El window, string reactTitle, out string learnedTitle)
        {
            learnedTitle = reactTitle;
            var open = TopWindows(ReactionPanelClass, true);
            if (open.Count > 0) return Uia.FromHandle(open[0]);
            var before = ZoomWindows();
            var button = ReactButton(window, reactTitle);
            if (button == null && !string.IsNullOrEmpty(reactTitle))
            {
                var grid = OpenMoreGrid(window);
                if (grid != null)
                {
                    El entry;
                    GridEntries(grid).TryGetValue(reactTitle, out entry);
                    if (entry == null)
                    {
                        CloseAll(MoreGridClass);
                    }
                    else
                    {
                        Press(entry);
                        var panel = WaitForWindow(ReactionPanelClass, 1500);
                        if (panel != null) return panel;
                        if (TopWindows(SharePickerClass, true).Count > 0) throw NotReactButton(before);
                        button = WaitFor(() => ReactButton(window, reactTitle), found => found != null, 3000);
                    }
                }
            }
            if (button == null) throw new ZoomActionError("react-button-not-found");
            learnedTitle = FirstSegment(button.Name);
            // Invoke first (no mouse); a real click if Zoom takes the Invoke
            // but shows nothing, as it sometimes does. The button toggles the
            // panel, so a click that follows a slow Invoke can close what had
            // just opened: in that case, one more press.
            if (TryInvoke(button))
            {
                var panel = WaitForWindow(ReactionPanelClass, 3000);
                if (panel != null) return panel;
            }
            Click(ReactButton(window, learnedTitle) ?? button);
            var opened = WaitForWindow(ReactionPanelClass, 4000);
            if (opened == null)
            {
                var again = ReactButton(window, learnedTitle) ?? button;
                Press(again);
                opened = WaitForWindow(ReactionPanelClass, 3000);
            }
            if (opened != null) return opened;
            // Only a button known by its shortcut is surely the Reactions one.
            if (!ReactHotkey.IsMatch(button.Name)) throw NotReactButton(before);
            throw new ZoomActionError("reaction-panel-not-found");
        }

        /// <summary>Gives up on an entry that turned out not to be React,
        /// closing whatever it opened instead (Zoom's share window, say).</summary>
        static ZoomActionError NotReactButton(Dictionary<IntPtr, string> before)
        {
            var pickers = TopWindows(SharePickerClass, true);
            if (pickers.Count > 0) CloseSharePicker(Uia.FromHandle(pickers[0]));
            DismissNewWindows(before);
            return new ZoomActionError("react-button-not-found");
        }

        /// <summary>The Reactions panel's "Raise hand" button ("Lower hand"
        /// while the hand is up): the topmost of the buttons spanning the
        /// panel. The one under it, "Be right back", turns off the host's
        /// audio and video, so only the topmost is ever taken.</summary>
        static El HandButton(El panel)
        {
            var area = panel.Raw.CurrentBoundingRectangle;
            var width = area.right - area.left;
            if (width < 100) return null; // still opening
            El hand = null;
            foreach (var button in Uia.Descendants(panel, Uia.ButtonType))
            {
                if (button.Rect.right - button.Rect.left < width * 0.6) continue;
                if (hand == null || button.Rect.top < hand.Rect.top) hand = button;
            }
            return hand;
        }

        static void CloseReactionPanel(El panel)
        {
            // Zoom usually closes it once a button in it is pressed.
            if (WaitUntil(() => TopWindows(ReactionPanelClass, true).Count == 0, 600)) return;
            CloseWithEscape(panel.Raw.CurrentNativeWindowHandle);
        }

        /// <summary>Presses the Reactions panel's hand button and returns its
        /// name, unless it's still named `notTitle` (what it said before the
        /// hand went up: a button that didn't turn into "Lower hand" is no
        /// hand button).</summary>
        static string PressHandButton(El window, string reactTitle, string notTitle, out string learnedReactTitle)
        {
            var panel = OpenReactionPanel(window, reactTitle, out learnedReactTitle);
            var hand = WaitFor(() => HandButton(panel), found => found != null, 2000);
            var title = hand == null ? null : FirstSegment(hand.Name);
            if (hand == null || title == notTitle)
            {
                CloseReactionPanel(panel);
                throw new ZoomActionError("hand-button-not-found");
            }
            Press(hand);
            CloseReactionPanel(panel);
            return title;
        }

        /// <summary>Learns how Zoom marks a raised hand in the user's language:
        /// raises the host's own hand, reads what Zoom added to the host's row
        /// in the participants list, then lowers it again and makes sure the
        /// words went away. Zoom raises hands from its Reactions panel, or
        /// through a plain Raise hand button (in the toolbar or in "More") on
        /// accounts where reactions are turned off, which M3 presses the same
        /// way. `handTitle` is that button's name, learned earlier; `reactTitle`
        /// is the React button's, or the entry the user picked, which may be
        /// the plain button instead.</summary>
        public static Dictionary<string, object> LearnHandRaised(string reactTitle, string handTitle)
        {
            var window = RequireMeetingWindow();
            // Looked for before the participants panel narrows the toolbar.
            var toolbarHand = string.IsNullOrEmpty(handTitle) ? HandToolbarButton(window) : null;
            // Only a React button found by its shortcut is sure to open the
            // Reactions panel: a name may well be the plain Raise hand button
            // the user picked (reactions turned off), which raises a hand
            // without opening anything.
            var reactByHotkey = ReactButtonByHotkey(window);
            var react = reactByHotkey ?? ReactButton(window, reactTitle);
            if (react != null) reactTitle = FirstSegment(react.Name);
            OpenParticipantsPanel(window);
            var before = SettledMeetingRows(window);
            if (before.Count == 0) throw new ZoomActionError("participants-not-found");
            var host = FirstMeetingName(window);

            var learnedHandTitle = string.IsNullOrEmpty(handTitle) && toolbarHand != null
                ? FirstSegment(toolbarHand.Name)
                : handTitle;
            var learnedReactTitle = reactTitle;
            string panelRaiseTitle = null;
            El pressed = null;
            List<string> entriesBefore = null;
            // The plain Raise hand button, pressed by its name (trained, or
            // found by its shortcut): no Reactions panel on these accounts.
            var direct = PressHandTitle(window, learnedHandTitle, out pressed, out entriesBefore);

            // The entry the user picked may be the plain Raise hand button:
            // tried as one unless Zoom's Reactions button is right there, in
            // which case that is what the entry is.
            if (!direct && reactByHotkey == null && !string.IsNullOrEmpty(reactTitle))
            {
                direct = TryPlainHandButton(window, reactTitle, before, out pressed, out entriesBefore);
                if (direct) learnedHandTitle = reactTitle;
            }
            // Whichever raised it is the one to look for from now on.
            if (direct) learnedReactTitle = null;
            else learnedHandTitle = null;

            if (!direct) panelRaiseTitle = PressHandButton(window, reactTitle, null, out learnedReactTitle);

            string name;
            List<string> added;
            if (!WaitForAddedWords(window, before, host, 5000, out name, out added))
                throw new ZoomActionError("hand-not-raised");

            if (direct)
            {
                // Its name reads "Lower hand" while the hand is up.
                var lowerTitle = ChangedHandTitle(window, pressed, entriesBefore);
                if (string.IsNullOrEmpty(lowerTitle) || !PressHandTitle(window, lowerTitle, out pressed, out entriesBefore))
                    throw new ZoomActionError("hand-button-lower-not-found");
            }
            else
            {
                string ignored;
                PressHandButton(window, learnedReactTitle, panelRaiseTitle, out ignored);
            }
            // Of the words that appeared with the hand, the one that leaves
            // again with it is Zoom's mark for a raised hand.
            string phrase;
            if (!WaitForRemovedWord(window, name, added, 5000, out phrase))
                throw new ZoomActionError("hand-not-lowered");

            // The "Lower hand" button of other people's rows (the host's own
            // row names its hand button differently) is learned from the first
            // raised hand M3 acts on.
            return new Dictionary<string, object>
            {
                { "handButtonTitle", learnedHandTitle },
                { "phrase", phrase },
                { "reactButtonTitle", learnedReactTitle },
            };
        }

        /// <summary>Who in the meeting has their hand raised, going by the words
        /// learned with LearnHandRaised. Reads the list only: with the
        /// participants panel open it moves neither mouse nor focus. M3 asks
        /// every second, so Zoom's window and its participants panel stay as
        /// the user put them: when that hides the list, the reply says so
        /// instead ("handsUnseen", see HandsListRows).</summary>
        public static Dictionary<string, object> RaisedHands(string phrase)
        {
            if (string.IsNullOrEmpty(phrase)) throw new ZoomActionError("hand-phrase-not-learned");
            string unseen;
            var rows = HandsListRows(out unseen);
            if (unseen != null) return new Dictionary<string, object> { { "handsUnseen", unseen } };
            var names = new List<object>();
            foreach (var row in RowsOf(rows, phrase))
                if (row.Section == "meeting" && !names.Contains(row.Name)) names.Add(row.Name);
            return new Dictionary<string, object> { { "raisedHands", names } };
        }

        // The participants list read last time, and the window it's in (the
        // meeting window, or the list's own): M3 reads raised hands every
        // second, and finding the list takes several looks through Zoom's
        // whole window (about 0.1 s each, Zoom busy answering meanwhile),
        // while reading a list already found takes about 0.01 s.
        static El handsList;
        static IntPtr handsListHost = IntPtr.Zero;

        /// <summary>The window the participants list is read in now, by
        /// window handles alone: the list's own window when there is one
        /// (popped out, or opened while sharing), else the meeting window
        /// (the one with Zoom's toolbar, see MeetingWindowHandles) when it
        /// shows. Zero when neither does (a share starting, say).</summary>
        static IntPtr HandsHost()
        {
            var popped = TopWindows(PoppedOutPanelClass, true);
            if (popped.Count > 0) return popped[0];
            foreach (var handle in MeetingWindowHandles())
                if (HasChildWindow(handle, ControlPanelClass)) return handle;
            return IntPtr.Zero;
        }

        /// <summary>Whether the element still shows (a list Zoom hid with its
        /// panel can still answer): its size as of now, not as found.</summary>
        static bool OnScreen(El element)
        {
            try
            {
                var rect = element.Raw.CurrentBoundingRectangle;
                return rect.right > rect.left && rect.bottom > rect.top && element.Raw.CurrentIsOffscreen == 0;
            }
            catch (Exception)
            {
                return false; // gone
            }
        }

        // Whether the list was read since the meeting opened, and whether Zoom
        // was sharing then: a list gone since, with neither started nor
        // stopped, was closed by the user (see MayOpenHandsList).
        static bool handsListSeen;
        static bool handsListSeenSharing;
        static DateTime handsListShareChanged = DateTime.MinValue;
        static bool handsListClosed;
        static DateTime? handsListGoneSince;
        // Longer than the list is away as a share starts or stops, before
        // Zoom's windows tell that it did.
        const int HandsListClosedMs = 3000;
        // The list can still be read where it was as a share starts or stops:
        // gone this soon after, Zoom closed it.
        const int HandsListShareSettleMs = 10000;

        static void HandsListSeen(bool sharing)
        {
            if (handsListSeen && handsListSeenSharing != sharing) handsListShareChanged = DateTime.UtcNow;
            handsListSeen = true;
            handsListSeenSharing = sharing;
            handsListClosed = false;
            handsListGoneSince = null;
        }

        static void ForgetHandsList()
        {
            handsList = null;
            handsListSeen = false;
            handsListClosed = false;
            handsListGoneSince = null;
        }

        /// <summary>Whether M3 may open the participants list to read raised
        /// hands: the first time in a meeting, and once a share started or
        /// stopped, as Zoom itself closes the list then. Never once the user
        /// closed it, until it's open again.</summary>
        static bool MayOpenHandsList(bool sharing)
        {
            if (handsListClosed) return false;
            if (!handsListSeen || handsListSeenSharing != sharing) return true;
            if ((DateTime.UtcNow - handsListShareChanged).TotalMilliseconds < HandsListShareSettleMs) return true;
            if (handsListGoneSince == null) handsListGoneSince = DateTime.UtcNow;
            handsListClosed = (DateTime.UtcNow - handsListGoneSince.Value).TotalMilliseconds >= HandsListClosedMs;
            return false;
        }

        /// <summary>The participants list's rows: from the list read last
        /// time while it's still in the same window and still there (you're
        /// in the meeting yourself, so it's never empty), else found again,
        /// opened first if M3 may (see MayOpenHandsList). While sharing hides
        /// the meeting window, that's in a window of its own (see
        /// ShareParticipants), never by bringing the meeting window back over
        /// what's shared.
        /// Otherwise `unseen` says why there's no list to read: "minimized"
        /// (Zoom's window is minimized, or in its mini view, which has no
        /// list) or "panel-closed".</summary>
        static List<El> HandsListRows(out string unseen)
        {
            unseen = null;
            var host = HandsHost();
            if (handsList != null && host != IntPtr.Zero && host == handsListHost && (OnScreen(handsList) || Native.IsIconic(host)))
            {
                var rows = Uia.Descendants(handsList, Uia.ListItemType);
                if (rows.Count > 0)
                {
                    HandsListSeen(handsListSeenSharing);
                    return rows;
                }
            }
            handsList = null;
            var window = PoppedOutPanel() ?? FindMeetingWindow();
            if (window == null && InMiniView())
            {
                unseen = "minimized";
                return null;
            }
            var sharing = IsSharing();
            if (window == null && !sharing)
            {
                ForgetHandsList();
                throw new ZoomActionError("meeting-not-found");
            }
            // An open panel is read as it is, its title learned (to find it in
            // "More" by, should the user open it by hand): its buttons' names
            // were learned when it was opened.
            if (window != null && ParticipantsPanelOpen(window)) LearnPanelTitle(window);
            else if (window != null && Native.IsIconic(HandleOf(window))) unseen = "minimized";
            else if (!MayOpenHandsList(sharing)) unseen = "panel-closed";
            else window = RestoringInput(() => OpenHandsList(window));
            if (unseen != null) return null;
            var list = ParticipantsList(window);
            if (list == null) return new List<El>();
            HandsListSeen(sharing);
            handsList = list;
            handsListHost = HandsHost();
            return Uia.Descendants(list, Uia.ListItemType);
        }

        /// <summary>Opens the participants list: in the meeting window, or in
        /// its own while sharing hides that one (`window` null). M3 does this
        /// while the user works in other windows, so only by a button it
        /// knows, never by typing Zoom's Alt+U into whatever is in front.
        /// Returns the window the list is in.</summary>
        static El OpenHandsList(El window)
        {
            if (window != null)
            {
                OpenParticipantsPanel(window, false);
                return window;
            }
            ShareParticipants();
            El list = null;
            WaitUntil(() =>
            {
                list = PoppedOutPanel();
                return list != null;
            }, 2000);
            if (list == null) throw new ZoomActionError("participants-panel-not-opened");
            return list;
        }

        /// <summary>Mutes (on = false) or unmutes (on = true) one participant
        /// through the microphone button of their row, found by name (see
        /// FindMicButton) and pressed only when it would go the wanted way.
        /// Nothing is pressed when the name is missing or shared by two people,
        /// or when the microphone button can't be told apart for sure.</summary>
        public static Dictionary<string, object> SetParticipantMic(string name, bool on, string micOnTitle, string micOffTitle, string lowerHandTitle, string askToUnmuteTitle, string phrase)
        {
            if (string.IsNullOrEmpty(name)) throw new ZoomActionError("participant-name-missing");
            if (string.IsNullOrEmpty(micOnTitle)) throw new ZoomActionError("mic-titles-not-captured");
            var muteTitle = FirstSegment(micOnTitle);
            var unmuteTitle = FirstSegment(micOffTitle ?? "");
            var lowerTitle = FirstSegment(lowerHandTitle ?? "");
            var askTitle = FirstSegment(askToUnmuteTitle ?? "");
            var window = RequireParticipantsWindow();
            OpenParticipantsPanel(window);
            var row = UniqueMeetingRow(window, name);
            if (row == null) throw new ZoomActionError("participant-not-found");
            var before = row.Details;
            string buttonTitle = null;
            string learnedLowerHandTitle = null;
            string learnedAskToUnmuteTitle = null;
            var found = false;
            bool hovered;
            List<El> seenButtons = null;
            var handRaised = HasWord(row.Details, phrase);
            var pressed = WithRowButtons(window, row, name, buttons =>
            {
                seenButtons = buttons;
                var layout = ReadRowLayout(buttons, name, muteTitle, unmuteTitle, lowerTitle, askTitle, handRaised);
                if (layout == null) return false;
                found = true;
                buttonTitle = FirstSegment(layout.Mic.Name);
                learnedLowerHandTitle = layout.LowerHandTitle;
                learnedAskToUnmuteTitle = layout.AskToUnmuteTitle;
                if (layout.Unmuted == on) return false; // already as wanted
                Press(layout.Mic);
                return true;
            }, false, out hovered);
            if (!found)
            {
                throw new ZoomActionError("participant-mic-button-not-found",
                    RowSeen(seenButtons, name, handRaised, hovered, muteTitle, unmuteTitle, lowerTitle, askTitle));
            }
            // Muting changes the row at once; asking someone to unmute only
            // sends them a request, so the row may well stay as it was.
            var changed = pressed && WaitUntil(() =>
            {
                Row latest = null;
                try { latest = UniqueMeetingRow(window, name); } catch (ZoomActionError) { }
                return latest != null && latest.Details != before;
            }, 3000);
            return new Dictionary<string, object>
            {
                { "askToUnmuteTitle", learnedAskToUnmuteTitle },
                { "buttonTitle", buttonTitle },
                { "changed", changed },
                { "hovered", hovered },
                { "lowerHandTitle", learnedLowerHandTitle },
                { "pressed", pressed },
            };
        }

        /// <summary>Lowers one participant's hand through the "Lower hand" button
        /// their row shows first while hovered and the hand is up (see
        /// ReadRowLayout). No other button is ever pressed; nothing happens
        /// when the hand isn't up.</summary>
        public static Dictionary<string, object> LowerParticipantHand(string name, string lowerHandTitle, string phrase, string micOnTitle, string micOffTitle, string askToUnmuteTitle)
        {
            if (string.IsNullOrEmpty(name)) throw new ZoomActionError("participant-name-missing");
            if (string.IsNullOrEmpty(phrase)) throw new ZoomActionError("hand-phrase-not-learned");
            var lowerTitle = FirstSegment(lowerHandTitle ?? "");
            var muteTitle = FirstSegment(micOnTitle ?? "");
            var unmuteTitle = FirstSegment(micOffTitle ?? "");
            var askTitle = FirstSegment(askToUnmuteTitle ?? "");
            var window = RequireParticipantsWindow();
            OpenParticipantsPanel(window);
            var row = UniqueMeetingRow(window, name);
            if (row == null) throw new ZoomActionError("participant-not-found");
            if (!HasWord(row.Details, phrase)) return Changed(false);
            string learnedLowerHandTitle = null;
            bool hovered;
            List<El> seenButtons = null;
            var pressed = WithRowButtons(window, row, name, buttons =>
            {
                seenButtons = buttons;
                var layout = ReadRowLayout(buttons, name, muteTitle, unmuteTitle, lowerTitle, askTitle, true);
                if (layout == null || layout.LowerHand == null) return false;
                learnedLowerHandTitle = layout.LowerHandTitle;
                Press(layout.LowerHand);
                return true;
            }, false, out hovered);
            if (!pressed)
            {
                throw new ZoomActionError("lower-hand-item-not-found",
                    RowSeen(seenButtons, name, true, hovered, muteTitle, unmuteTitle, lowerTitle, askTitle));
            }
            var lowered = WaitUntil(() =>
            {
                Row latest = null;
                try { latest = UniqueMeetingRow(window, name); } catch (ZoomActionError) { }
                return latest != null && !HasWord(latest.Details, phrase);
            }, 4000);
            if (!lowered) throw new ZoomActionError("hand-not-lowered");
            return new Dictionary<string, object> { { "changed", true }, { "hovered", hovered }, { "lowerHandTitle", learnedLowerHandTitle } };
        }

        /// <summary>Diagnostics: everything a participant's row shows, hovered
        /// (every control's type, name and position) and the entries of its
        /// "More" menu, which is closed again. Presses nothing else.</summary>
        public static Dictionary<string, object> InspectParticipant(string name)
        {
            if (string.IsNullOrEmpty(name)) throw new ZoomActionError("participant-name-missing");
            var window = RequireMeetingWindow();
            OpenParticipantsPanel(window);
            var row = UniqueMeetingRow(window, name);
            if (row == null) throw new ZoomActionError("participant-not-found");
            var controls = new List<object>();
            var hovered = WithRowButtons(window, row, name, buttons =>
            {
                var latest = UniqueMeetingRow(window, name);
                if (latest == null) return false;
                foreach (var control in Uia.Descendants(latest.Element))
                {
                    controls.Add(new Dictionary<string, object>
                    {
                        { "inRow", Contains(latest.Element.Rect, control) },
                        { "left", control.Rect.left },
                        { "name", control.Name },
                        { "top", control.Rect.top },
                        { "type", control.ControlType },
                    });
                }
                return true;
            }, false);
            var menuItems = new List<object>();
            string menuError = null;
            try
            {
                var again = UniqueMeetingRow(window, name);
                var menu = again == null ? null : OpenRowMenu(window, again, name);
                if (menu == null) menuError = "menu-not-opened";
                else
                {
                    foreach (var item in Uia.Descendants(menu, Uia.MenuItemType))
                        menuItems.Add(new Dictionary<string, object> { { "name", item.Name }, { "type", item.ControlType } });
                    CloseMenu();
                }
            }
            catch (ZoomActionError error) { menuError = error.Message; }
            return new Dictionary<string, object>
            {
                { "controls", controls },
                { "details", row.Details },
                { "hovered", hovered },
                { "menuError", menuError },
                { "menuItems", menuItems },
                { "rowRect", new Dictionary<string, object> { { "bottom", row.Element.Rect.bottom }, { "left", row.Element.Rect.left }, { "right", row.Element.Rect.right }, { "top", row.Element.Rect.top } } },
            };
        }

        // --- Screen sharing -----------------------------------------------------------

        static string GridEntryName(El item)
        {
            var match = GridPositionSuffix.Match(item.Name);
            return match.Success ? match.Groups[1].Value.Trim() : FirstSegment(item.Name);
        }

        // A word with a digit in it: "1", "1/12", Korean "1행", Japanese "行1".
        static readonly Regex NumberToken = new Regex(@"\d");

        /// <summary>The "More" menu's entries by their titles. Zoom appends
        /// each entry's place to its name in the user's language and word
        /// order: "Partager ligne 1, colonne 1 1 sur 12 épinglé" (French),
        /// "공유 1행, 1열 1/12 고정됨" (Korean). The title is what comes
        /// before the first number, less any word every entry has there
        /// (French "ligne"), which belongs to the place, not the title.</summary>
        static Dictionary<string, El> GridEntries(El grid)
        {
            var items = Uia.Descendants(grid, Uia.TabItemType);
            var heads = new List<List<string>>();
            foreach (var item in items)
            {
                var head = new List<string>();
                foreach (var word in Regex.Split(item.Name, @"[\s,，、]+"))
                {
                    if (word.Length == 0) continue;
                    if (NumberToken.IsMatch(word)) break;
                    head.Add(word);
                }
                heads.Add(head);
            }
            // A last word shared by every entry (and never the whole title)
            // is the row word.
            string shared = null;
            foreach (var head in heads)
            {
                if (head.Count < 2) { shared = null; break; }
                var last = head[head.Count - 1];
                if (shared == null) shared = last;
                else if (shared != last) { shared = null; break; }
            }
            var entries = new Dictionary<string, El>();
            for (int i = 0; i < items.Count; i++)
            {
                var head = heads[i];
                if (shared != null) head.RemoveAt(head.Count - 1);
                var title = head.Count > 0 ? string.Join(" ", head.ToArray()) : GridEntryName(items[i]);
                if (!entries.ContainsKey(title)) entries[title] = items[i];
            }
            return entries;
        }

        static El OpenMoreGrid(El window)
        {
            var menus = ToolbarMenus(window);
            if (menus.Count == 0) return null;
            // "More" is the toolbar's last menu; it opens a grid, not a menu.
            // Invoke first (no mouse); a real click if Zoom shows nothing.
            var moreButton = menus[menus.Count - 1];
            if (TryInvoke(moreButton))
            {
                var grid = WaitForWindow(MoreGridClass, 1500);
                if (grid != null) return grid;
            }
            Click(moreButton);
            return WaitForWindow(MoreGridClass, 4000);
        }

        /// <summary>Toolbar buttons and "More" menu entries, for the user to pick
        /// which one is Share, or React (their names depend on their Zoom
        /// language). They are kept apart because "More" entries don't show
        /// their shortcuts, so dangerous ones like Record can't be left out
        /// there.</summary>
        public static Dictionary<string, object> ShareEntries()
        {
            var window = RequireMeetingWindow();
            var entries = new List<object>();
            var moreEntries = new List<object>();
            var toolbar = ToolbarButtons(window);
            // The first two are always the microphone and the camera, and the
            // last is always End: offering it would invite ending the meeting.
            for (int i = 2; i < toolbar.Count - 1; i++)
            {
                if (IsOtherButton(toolbar[i])) continue;
                var name = FirstSegment(toolbar[i].Name);
                if (name.Length > 0 && !entries.Contains(name)) entries.Add(name);
            }
            var grid = OpenMoreGrid(window);
            if (grid != null)
            {
                foreach (var name in GridEntries(grid).Keys)
                    if (name.Length > 0 && !entries.Contains(name) && !moreEntries.Contains(name)) moreEntries.Add(name);
                CloseAll(MoreGridClass);
            }
            return new Dictionary<string, object> { { "entries", entries }, { "moreEntries", moreEntries } };
        }

        /// <summary>The toolbar's Share button, before its name is learned: the
        /// one whose name has Zoom's Share shortcut, which Zoom adds in every
        /// language ("Partager, Alt+S", "Поделиться, Alt+S"). -1 if none has
        /// it (the user moved it, or a narrow toolbar keeps Share in "More",
        /// whose entries don't show shortcuts).</summary>
        public static int FindShareButton(IList<string> names)
        {
            for (var i = 0; i < names.Count; i++)
                if (HasHotkey(names[i], HotkeyShare)) return i;
            return -1;
        }

        /// <summary>Opens the share picker: "open" if one already was, else how
        /// Share was pressed ("toolbar", "toolbar-shortcut", "more", or
        /// "shortcut", typed, with "-not-in-front" if Zoom wasn't in front to
        /// get it).</summary>
        static string OpenSharePicker(El window, string shareTitle)
        {
            if (TopWindows(SharePickerClass, true).Count > 0) return "open";
            var wanted = FirstSegment(shareTitle);
            if (wanted.Length == 0)
            {
                // Nothing captured: the button with Zoom's Share shortcut,
                // pressed, which needs no focus. Typing the shortcut does, and
                // Windows can keep Zoom from coming to the front: the keys then
                // go to another window (MMM-V2-3NC: typed twice, and Zoom
                // opened nothing).
                var buttons = ToolbarButtons(window);
                var names = new List<string>();
                foreach (var button in buttons) names.Add(button.Name);
                var share = FindShareButton(names);
                if (share >= 0)
                {
                    Press(buttons[share]);
                    return "toolbar-shortcut";
                }
                Focus(window);
                var inFront = Native.GetForegroundWindow() == window.Raw.CurrentNativeWindowHandle;
                AltKey('S');
                return inFront ? "shortcut" : "shortcut-not-in-front";
            }
            foreach (var button in ToolbarButtons(window))
            {
                if (FirstSegment(button.Name) == wanted)
                {
                    Press(button);
                    return "toolbar";
                }
            }
            var grid = OpenMoreGrid(window);
            if (grid != null)
            {
                El entry;
                if (GridEntries(grid).TryGetValue(wanted, out entry))
                {
                    Press(entry);
                    return "more";
                }
                CloseAll(MoreGridClass);
            }
            throw new ZoomActionError("share-button-not-found");
        }

        /// <summary>How OpenSharePickerAndWait went: the picker (null if it
        /// never opened), how Share was pressed and how many times.</summary>
        sealed class SharePickerOpening
        {
            public El Picker;
            public string PressedVia;
            public int Presses;
        }

        /// <summary>Opens Zoom's share picker and waits for it. Zoom now and then
        /// ignores the press, as it does the microphone and camera buttons (see
        /// SetButtonState), with another of its own windows in front: its poll
        /// window, its "Change name" dialog or its volume notice, say
        /// (MMM-V2-3NC). Press once more before giving up, over the same wait
        /// the picker gets from StartShare. Its Picker is null if it never
        /// opened.</summary>
        static SharePickerOpening OpenSharePickerAndWait(El window, string shareTitle)
        {
            var pickersBefore = TopWindows(SharePickerClass, false);
            var opening = new SharePickerOpening { PressedVia = OpenSharePicker(window, shareTitle), Presses = 1 };
            opening.Picker = WaitForWindow(SharePickerClass, ShareRepressAfterMs);
            if (opening.Picker != null) return opening;
            // Leaves a picker that showed up meanwhile as it is (see the first
            // line of OpenSharePicker): pressing Share again would close it.
            // So too one Zoom created for the press but hasn't shown yet, as
            // on a slow computer: only a press that brought no new picker
            // window at all was ignored.
            if (!TopWindows(SharePickerClass, false).Exists(handle => !pickersBefore.Contains(handle)))
            {
                OpenSharePicker(window, shareTitle);
                opening.Presses = 2;
            }
            opening.Picker = WaitForWindow(SharePickerClass, WaitTimeoutMs - ShareRepressAfterMs);
            return opening;
        }

        // Zoom's share picker lists the screens, then the open windows (most
        // recently used first, so the media window's spot changes), then
        // browser tabs. It selects an entry only on a real click, and reports
        // every entry as on screen, even one scrolled under its footer or past
        // its edge, where a click would select or share something else. So the
        // entry is found by its exact title, and its position is read afresh
        // before every click. Zoom 7.3 lists only the first nine windows (its
        // own two included) and the rest behind a button under them (see
        // ShowMoreWindowsButton).

        /// <summary>Whether a share picker entry stands for the window: its
        /// name contains the window's title. Zoom adds the entry's place in
        /// its group to the name (", 7 of 10"), worded in the user's
        /// language, so nothing more exact can be relied on; M3's media
        /// window title is distinctive enough.</summary>
        static bool IsShareItemFor(El item, string windowTitle)
        {
            return (item.Name ?? "").Contains(windowTitle);
        }

        /// <summary>The picker's entry for the window: the shortest name
        /// containing its title (another window whose title contains it too
        /// would be longer). Should that still pick the wrong window,
        /// StartShare notices and stops the share.</summary>
        static El ShareItem(El picker, string windowTitle)
        {
            El found = null;
            foreach (var item in Uia.Descendants(picker, Uia.ListItemType))
                if (IsShareItemFor(item, windowTitle) && (found == null || item.Name.Length < found.Name.Length)) found = item;
            return found;
        }

        static int SharePickerEntryCount(El picker)
        {
            try { return Uia.Descendants(picker, Uia.ListItemType).Count; }
            catch (Exception) { return 0; }
        }

        static string ShareItemsLayout(El picker)
        {
            var layout = new StringBuilder();
            foreach (var item in Uia.Descendants(picker, Uia.ListItemType))
                layout.Append(item.Name).Append('@').Append(item.Rect.left).Append(',').Append(item.Rect.top).Append(';');
            return layout.ToString();
        }

        /// <summary>The button under the picker's list of windows that lists
        /// the rest of them (Zoom 7.3: "Show 23 more", in Zoom's language),
        /// or null. Known by its place alone, the next thing after a list of
        /// entries, never by its words: the picker's own Share button, which
        /// shares at once, also has a number in its name ("Share Screen 3"),
        /// but no list right before it. Read 2026-12-23 (7.3.0.55624): the
        /// list, then a pane holding the button between two spacers.</summary>
        static El ShowMoreWindowsButton(El picker)
        {
            var walker = Uia.Automation.ControlViewWalker;
            foreach (var button in Uia.Descendants(picker, Uia.ButtonType))
            {
                try
                {
                    var ancestor = walker.GetParentElement(button.Raw);
                    for (int level = 0; level < 2 && ancestor != null; level++)
                    {
                        var previous = walker.GetPreviousSiblingElement(ancestor);
                        if (previous != null && previous.CurrentControlType == Uia.ListType &&
                            walker.GetFirstChildElement(previous) != null) return button;
                        ancestor = walker.GetParentElement(ancestor);
                    }
                }
                catch (Exception) { } // the picker changed meanwhile
            }
            return null;
        }

        /// <summary>Waits for the window to be listed, then for the picker to
        /// stop adding and moving entries. A window Zoom keeps behind its
        /// "Show more" button (see ShowMoreWindowsButton) gets that button
        /// pressed, without the mouse: it sits under the visible part of the
        /// picker, where a click would land on something else.</summary>
        static El WaitForShareItem(El picker, string windowTitle)
        {
            var showedMore = false;
            var found = WaitFor(() =>
            {
                var item = ShareItem(picker, windowTitle);
                if (item != null || showedMore) return item;
                var more = ShowMoreWindowsButton(picker);
                if (more != null) showedMore = TryInvoke(more) || TryDefaultAction(more);
                return null;
            }, item => item != null, 4000);
            if (found == null) return null;
            string previous = null;
            WaitUntil(() =>
            {
                var layout = ShareItemsLayout(picker);
                var settled = layout == previous;
                previous = layout;
                return settled;
            }, 3000);
            return ShareItem(picker, windowTitle);
        }

        /// <summary>Whether a click at the element's centre lands on it.</summary>
        static bool IsClickable(El element)
        {
            try
            {
                var point = new tagPOINT { x = element.CenterX, y = element.CenterY };
                var hit = Uia.Automation.ElementFromPoint(point);
                var walker = Uia.Automation.ControlViewWalker;
                for (int depth = 0; hit != null && depth < 4; depth++)
                {
                    if (Uia.Automation.CompareElements(hit, element.Raw) != 0) return true;
                    hit = walker.GetParentElement(hit);
                }
            }
            catch (Exception) { }
            return false;
        }

        /// <summary>Scrolls the picker until its entry for the window can be
        /// clicked: through UI Automation where the entry supports it, else by
        /// sending the picker turns of the mouse wheel, and only if it ignores
        /// those, with the real wheel. A turn scrolls Zoom's picker little
        /// (35 pixels in 7.2.5), and the entry can be listed far below what
        /// the picker shows: windows are listed by when they were last used,
        /// and nobody clicks M3's media window, so it sinks as others are
        /// used ("23 of 33", 900 pixels down, took 26 turns). So once a turn
        /// shows how far one goes, the picker gets as many turns at once as
        /// the entry's distance from its middle takes (Zoom takes them all,
        /// 33 settling within half a second).</summary>
        static El ScrollShareItemIntoReach(El picker, string windowTitle)
        {
            var item = ShareItem(picker, windowTitle);
            var turns = 1;
            for (int i = 0; i < 12 && item != null; i++)
            {
                if (IsClickable(item)) return item;
                if (TryScrollIntoView(item))
                {
                    Thread.Sleep(300);
                    item = ShareItem(picker, windowTitle);
                    if (item != null && IsClickable(item)) return item;
                    if (item == null) break;
                }
                var area = picker.Raw.CurrentBoundingRectangle;
                var middle = (area.top + area.bottom) / 2;
                var delta = item.CenterY > middle ? -Native.WheelDelta : Native.WheelDelta;
                var top = item.Rect.top;
                var handle = picker.Raw.CurrentNativeWindowHandle;
                for (int turn = 0; turn < turns; turn++) PostWheel(handle, item.CenterX, middle, delta);
                Thread.Sleep(300);
                item = ShareItem(picker, windowTitle);
                if (item == null) continue;
                if (item.Rect.top != top)
                {
                    turns = WheelTurnsToMiddle(item, middle, Math.Abs(item.Rect.top - top) / turns);
                    continue;
                }
                MoveCursor(item.CenterX, middle);
                Thread.Sleep(50);
                Native.mouse_event(Native.MouseWheel, 0, 0, unchecked((uint)delta), UIntPtr.Zero);
                Thread.Sleep(300);
                item = ShareItem(picker, windowTitle);
            }
            return item != null && IsClickable(item) ? item : null;
        }

        /// <summary>How many turns of the wheel bring the entry to the
        /// picker's middle, at the pixels a turn just scrolled: at least one,
        /// and no more than a long list takes, should Zoom have scrolled
        /// unusually little.</summary>
        static int WheelTurnsToMiddle(El item, int middle, int pixelsPerTurn)
        {
            if (pixelsPerTurn <= 0) return 1;
            return Math.Max(1, Math.Min(60, Math.Abs(item.CenterY - middle) / pixelsPerTurn));
        }

        /// <summary>Whether the window is the picker's one selected entry. Zoom
        /// versions that don't report selection are trusted with the click,
        /// which was checked to land on the window's entry.</summary>
        static bool IsOnlyShareSelection(El picker, string windowTitle)
        {
            var reported = false;
            var selected = false;
            foreach (var item in Uia.Descendants(picker, Uia.ListItemType))
            {
                try
                {
                    var pattern = item.Raw.GetCurrentPattern(Uia.SelectionItemPattern) as IUIAutomationSelectionItemPattern;
                    if (pattern == null) continue;
                    reported = true;
                    if (pattern.CurrentIsSelected == 0) continue;
                    if (!IsShareItemFor(item, windowTitle)) return false;
                    selected = true;
                }
                catch (Exception) { }
            }
            return selected || !reported;
        }

        /// <summary>Selects the window in Zoom's share picker, and makes sure
        /// it's the one selected. Returns the problem, or null.</summary>
        static string SelectShareWindow(El picker, string windowTitle)
        {
            if (WaitForShareItem(picker, windowTitle) == null) return "window-to-share-not-found";
            // Always-on-top windows can cover the picker, such as M³'s own
            // media window on a single screen, or Zoom's notices; a click
            // there would land on them. So the picker (which closes once
            // done) goes above them.
            Native.SetWindowPos(picker.Raw.CurrentNativeWindowHandle, Native.HwndTopmost, 0, 0, 0, 0,
                Native.SwpNoMove | Native.SwpNoSize | Native.SwpNoActivate);
            for (int attempt = 0; attempt < 3; attempt++)
            {
                var item = ScrollShareItemIntoReach(picker, windowTitle);
                if (item == null) return "window-to-share-not-selected";
                // Without the mouse: selecting the entry through UI Automation
                // where Zoom allows it, else sending the picker a click on it
                // (which Zoom takes); a real click for the last attempt.
                var last = attempt == 2;
                if (!TrySelect(item) && !TryInvoke(item) && (last || !TryPostClick(item))) Click(item);
                if (WaitUntil(() => IsOnlyShareSelection(picker, windowTitle), 1500)) return null;
            }
            return "window-to-share-not-selected";
        }

        enum ShareCheck
        {
            /// <summary>No layer over the window, so something else may be shared.</summary>
            NotSharing,
            /// <summary>The layer covers the window asked for.</summary>
            Sharing,
            /// <summary>Can't be told: no layer yet (it starts out as a tiny
            /// placeholder and takes about a second to move over the shared
            /// content), annotation turned off, or the window not found.</summary>
            Unknown,
        }

        /// <summary>Whether Zoom is sharing the window, judged by its annotation
        /// layer covering it, or Unknown if that can't be told: not the same as
        /// "not sharing", so callers don't wait on an answer that never comes.</summary>
        static ShareCheck CheckSharedWindow(string windowTitle)
        {
            var layers = new List<IntPtr>();
            foreach (var layer in TopWindows(AnnotationLayerClass, true))
            {
                Native.Rect rect;
                if (Native.GetWindowRect(layer, out rect) && rect.Right - rect.Left > 50 && rect.Bottom - rect.Top > 50)
                    layers.Add(layer);
            }
            var windows = TopWindowsTitled(windowTitle);
            if (layers.Count == 0 || windows.Count == 0) return ShareCheck.Unknown;
            foreach (var layer in layers)
                foreach (var window in windows)
                    if (Overlap(layer, window) > 0.6) return ShareCheck.Sharing;
            return ShareCheck.NotSharing;
        }

        /// <summary>The share toolbar's "Stop share" button: known by its learned
        /// name, else the last toolbar button that shows a shortcut. Null when the
        /// toolbar can't be read (yet).</summary>
        static El StopShareButton(IntPtr toolbar, bool learn)
        {
            try
            {
                var buttons = Uia.Descendants(Uia.FromHandle(toolbar), Uia.ButtonType);
                var stop = ByName(buttons, Known.StopShare);
                if (stop != null) return stop;
                foreach (var button in buttons)
                    if (TrailingHotkey.IsMatch(button.Name)) stop = button;
                if (learn && stop != null) Known.Learn("stopShare", FirstSegment(stop.Name));
                return stop;
            }
            catch (Exception)
            {
                return null;
            }
        }

        /// <summary>Whether the share toolbar is showing its "Stop share" button,
        /// i.e. Zoom shares and can be stopped. Never shows a hidden toolbar, so it
        /// changes nothing on screen.</summary>
        static bool ShareIsStoppable()
        {
            var toolbar = ShareToolbarWindow(false);
            return toolbar != IntPtr.Zero && StopShareButton(toolbar, false) != null;
        }

        /// <summary>Waits for the annotation layer to settle which window is shared,
        /// but takes the "Stop share" button, up as soon as Zoom shares, as the
        /// answer when the layer can't give one.</summary>
        static ShareCheck WaitForSharedWindow(string windowTitle, int timeoutMs)
        {
            var deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
            while (true)
            {
                var check = CheckSharedWindow(windowTitle);
                // A layer on its way over what's shared may cover it only in part
                // for a moment, so only "sharing" ends the wait early.
                if (check == ShareCheck.Sharing) return check;
                if (check == ShareCheck.Unknown && ShareIsStoppable()) return ShareCheck.Sharing;
                if (DateTime.UtcNow >= deadline) return check;
                Thread.Sleep(PollIntervalMs);
            }
        }

        static void CloseSharePicker(El picker)
        {
            if (!CloseWithEscape(picker.Raw.CurrentNativeWindowHandle))
            {
                // Its title bar's close button, as a fallback.
                var buttons = Uia.Descendants(picker, Uia.ButtonType);
                if (buttons.Count > 0) Press(buttons[0]);
            }
        }

        public static Dictionary<string, object> StartShare(string windowTitle, string shareTitle)
        {
            if (IsSharing()) return Changed(false);
            var window = RequireMeetingWindow();
            var watch = System.Diagnostics.Stopwatch.StartNew();
            var picker = OpenSharePickerAndWait(window, shareTitle).Picker;
            if (picker == null) throw new ZoomActionError("share-picker-not-found");
            var problem = SelectShareWindow(picker, windowTitle);
            if (problem != null)
            {
                CloseSharePicker(picker);
                throw new ZoomActionError(problem);
            }
            // Share sound, then Optimize for video clips, in every language.
            var checkboxes = Uia.Descendants(picker, Uia.CheckBoxType);
            for (int i = 0; i < Math.Min(2, checkboxes.Count); i++) SetChecked(checkboxes[i], true);
            var buttons = Uia.Descendants(picker, Uia.ButtonType);
            if (buttons.Count == 0) throw new ZoomActionError("share-confirm-not-found");
            // Never share anything but the window asked for.
            if (!IsOnlyShareSelection(picker, windowTitle))
            {
                CloseSharePicker(picker);
                throw new ZoomActionError("window-to-share-not-selected");
            }
            Press(buttons[buttons.Count - 1]);
            var clickedAt = watch.ElapsedMilliseconds;
            if (!WaitUntil(IsSharing, WaitTimeoutMs)) throw new ZoomActionError("share-not-started");
            var sharingAt = watch.ElapsedMilliseconds;
            // Should something else be shared after all, stop it at once. The
            // layer takes about a second to move over what's shared and is never
            // there when annotation is turned off: the "Stop share" button, up as
            // soon as Zoom shares, answers then instead of waiting the grace out.
            var shared = WaitForSharedWindow(windowTitle, ShareWindowGraceMs);
            Console.Error.WriteLine("Zoom helper: start-share clicked at " + clickedAt + " ms, sharing at " +
                sharingAt + " ms, window " + shared + " at " + watch.ElapsedMilliseconds + " ms");
            if (shared == ShareCheck.NotSharing)
            {
                StopShare();
                throw new ZoomActionError("shared-wrong-window");
            }
            return Changed(true);
        }

        public static Dictionary<string, object> StopShare()
        {
            var toolbar = ShareToolbarWindow(true);
            if (toolbar == IntPtr.Zero) return Changed(false);
            var stop = StopShareButton(toolbar, true);
            if (stop == null) throw new ZoomActionError("stop-share-button-not-found");
            // It turns Invoke down, but takes a click sent to it. If sharing
            // goes on all the same: once more, then a real click, each where
            // the button is by then. Zoom now and then folds its toolbar up
            // into the "You are screen sharing" bar, which moves the button,
            // and a click where it was misses it (Zoom 7.2.5). Nothing is
            // pressed once sharing has stopped.
            Press(stop);
            if (WaitUntil(() => !IsSharing(), 2500)) return Changed(true);
            var again = StopShareButtonNow();
            if (again != null) Press(again);
            if (!WaitUntil(() => !IsSharing(), 2500))
            {
                var last = StopShareButtonNow();
                if (last != null) Click(last);
            }
            if (!WaitUntil(() => !IsSharing(), WaitTimeoutMs)) throw new ZoomActionError("share-not-stopped");
            return Changed(true);
        }

        /// <summary>The "Stop share" button where it is now; null once sharing
        /// has stopped, or if the toolbar can't be read.</summary>
        static El StopShareButtonNow()
        {
            var toolbar = ShareToolbarWindow(true);
            return toolbar == IntPtr.Zero ? null : StopShareButton(toolbar, false);
        }

        static List<El> ShareToolbarButtons()
        {
            var toolbar = ShareToolbarWindow(true);
            if (toolbar == IntPtr.Zero) throw new ZoomActionError("not-sharing");
            return Named(Uia.Descendants(Uia.FromHandle(toolbar), Uia.ButtonType));
        }

        /// <summary>While sharing: the share toolbar's microphone button, found
        /// only by the names the setup assistant learned for the meeting
        /// toolbar's (null if neither shows: then nothing is pressed). Not
        /// joined to computer audio, the toolbar has no such button.</summary>
        static El ShareToolbarMicButton(string onTitle, string offTitle)
        {
            var buttons = ShareToolbarButtons();
            return ByName(buttons, FirstSegment(onTitle ?? "")) ?? ByName(buttons, FirstSegment(offTitle ?? ""));
        }

        /// <summary>Whether a share toolbar shows Zoom's "Join audio" button in
        /// place of the microphone's: the host isn't joined to computer audio,
        /// so there's no microphone to mute or unmute (MMM-V2-3PQ). False when
        /// its name isn't learned or isn't on the toolbar.</summary>
        public static bool ShareToolbarShowsJoinAudio(IList<string> names)
        {
            if (string.IsNullOrEmpty(Known.JoinAudio)) return false;
            foreach (var name in names) if (FirstSegment(name) == Known.JoinAudio) return true;
            return false;
        }

        /// <summary>The share toolbar's buttons while sharing, for the user to
        /// pick which one stops sharing when M3 can't tell. Zoom exposes the
        /// toolbar's status texts as (invokable) buttons too, so they're
        /// listed as well; pressing one does no harm.</summary>
        public static Dictionary<string, object> ShareToolbarEntries()
        {
            var entries = new List<object>();
            foreach (var button in ShareToolbarButtons())
            {
                var name = FirstSegment(button.Name);
                if (name.Length > 0 && !entries.Contains(name)) entries.Add(name);
            }
            return new Dictionary<string, object> { { "entries", entries } };
        }

        /// <summary>Presses the share toolbar button the user picked as "Stop
        /// share": it's the one if sharing stops, and is then remembered.
        /// Otherwise whatever it opened is dismissed.</summary>
        public static Dictionary<string, object> TestStopShareEntry(string title)
        {
            var button = ByName(ShareToolbarButtons(), FirstSegment(title ?? ""));
            if (button == null) throw new ZoomActionError("stop-share-entry-not-found");
            var before = ZoomWindows();
            Press(button);
            var stopped = WaitUntil(() => !IsSharing(), 5000);
            if (stopped) Known.Learn("stopShare", FirstSegment(button.Name));
            return new Dictionary<string, object> { { "stopped", stopped }, { "windowsLeft", stopped ? new List<object>() : DismissNewWindows(before) } };
        }

        // --- Setup assistant -------------------------------------------------------------

        /// <summary>Whether everything the Zoom Meeting Manager relies on can be
        /// found in this Zoom, for the setup assistant to report. With
        /// `reopenParticipants` (the assistant's own checks), the participants
        /// panel is opened through its button even when it was open already:
        /// closed through it first (see CloseParticipantsPanelFirst), then
        /// opened again, as the user had it.</summary>
        public static Dictionary<string, object> Diagnose(bool reopenParticipants)
        {
            var result = new Dictionary<string, object>();
            var window = FindMeetingWindow() ?? ExitMiniView();
            result["meeting"] = window != null;
            if (window == null) return result;

            List<El> toolbar = null;
            try
            {
                ControlPanel(window);
                toolbar = ToolbarButtons(window);
            }
            catch (ZoomActionError) { }
            result["toolbar"] = toolbar != null && toolbar.Count > 0;
            if (toolbar == null || toolbar.Count == 0) return result;

            result["audioJoined"] = AudioJoined(window);
            var video = VideoButton(window);
            result["videoButton"] = video != null;
            result["videoTitle"] = video == null ? null : FirstSegment(video.Name);

            // Opening the panel also learns the names to open it by next time.
            var buttonMissing = false;
            try
            {
                if (reopenParticipants) CloseParticipantsPanelFirst(window);
                OpenParticipantsPanel(window);
            }
            catch (ZoomActionError error)
            {
                // The user can then point M3 to the Participants button.
                buttonMissing = error.Message == "participants-button-not-found" || error.Message == "participants-panel-not-closed";
                result["participantsButtonMissing"] = buttonMissing;
            }
            // Open, but not through a button M3 found: it's still to be shown
            // which one opens it.
            result["participantsPanel"] = ParticipantsPanelOpen(window) && !buttonMissing;
            // Only the host and co-hosts can mute everyone.
            result["hostControls"] = MuteAllButton(window) != null;
            // The user can then point M3 to the "Mute all" button, if any.
            result["muteAllButtonMissing"] = (bool)result["participantsPanel"] && !(bool)result["hostControls"];
            return result;
        }

        /// <summary>Switches a two-state toolbar button (the microphone or the
        /// camera) once and reports its name before and after, so the setup
        /// assistant can learn both names (they're only shown in the user's
        /// Zoom language). The new name counts once read twice in a row: one
        /// Zoom shows only while it switches, kept as the button's, would
        /// leave its state unreadable from then on.</summary>
        static Dictionary<string, object> ToggleButton(Func<El> find, string what)
        {
            var button = find();
            if (button == null) throw new ZoomActionError(what + "-button-not-found");
            var before = FirstSegment(button.Name);
            Press(button);
            string read = null;
            string previous = null;
            var changed = WaitUntil(() =>
            {
                previous = read;
                var latest = find();
                read = latest == null ? null : FirstSegment(latest.Name);
                return read != null && read != before && read == previous;
            }, WaitTimeoutMs);
            // What was read, for the report: the same name, or no button.
            if (!changed) throw new ZoomActionError(what + "-not-changed:" + before + " -> " + (read ?? "no button"));
            return new Dictionary<string, object> { { "after", read }, { "before", before } };
        }

        public static Dictionary<string, object> ToggleVideo()
        {
            var window = RequireMeetingWindow();
            ControlPanel(window);
            return ToggleButton(() => VideoButton(window), "video");
        }

        /// <summary>`assumeAudioJoined`: the user said computer audio is
        /// joined, where M3 can't tell (see JoinAudio).</summary>
        public static Dictionary<string, object> ToggleMic(bool assumeAudioJoined)
        {
            var window = RequireMeetingWindow();
            ControlPanel(window);
            if (assumeAudioJoined && GetAudioState(window) == AudioState.Unknown)
            {
                return ToggleButton(() =>
                {
                    var buttons = ToolbarButtons(window);
                    return buttons.Count > 0 ? buttons[0] : null;
                }, "mic");
            }
            if (!AudioJoined(window)) throw new ZoomActionError("audio-not-joined");
            return ToggleButton(() => MicButton(window), "mic");
        }

        /// <summary>Opens Zoom's share picker the way sharing would, checks that
        /// the window to share is offered and that sharing would select it,
        /// and closes it without sharing.</summary>
        public static Dictionary<string, object> TestSharePicker(string windowTitle, string shareTitle)
        {
            if (IsSharing()) throw new ZoomActionError("already-sharing");
            var window = RequireMeetingWindow();
            var before = ZoomWindows();
            SharePickerOpening opening = null;
            var pickerError = "share-picker-not-found";
            try
            {
                // As long as sharing itself waits (see StartShare).
                opening = OpenSharePickerAndWait(window, shareTitle);
            }
            catch (ZoomActionError error) { pickerError = error.Message; }
            var picker = opening == null ? null : opening.Picker;
            if (picker == null)
            {
                // Says how Share was pressed and what Zoom showed instead,
                // before closing what a wrong entry may have opened
                // (MMM-V2-3NC: the report only said the picker never came).
                return new Dictionary<string, object>
                {
                    { "opened", false },
                    { "pickerError", pickerError },
                    { "pressedVia", opening == null ? null : opening.PressedVia },
                    { "presses", opening == null ? 0 : opening.Presses },
                    { "snapshot", Snapshot() },
                    { "windowListed", false },
                    { "windowsOpened", NewWindowClasses(before) },
                    { "windowsLeft", DismissNewWindows(before) },
                };
            }
            var problem = SelectShareWindow(picker, windowTitle);
            // Privacy-safe diagnostics for MMM-V2-3NC: how many entries the
            // picker showed, whether any matched M3's window title and whether
            // a visible media window existed. Entry names stay out of reports.
            // Listed is what the lookup that waits for the entry found (see
            // SelectShareWindow): a scan after the attempts to select it could
            // miss an entry Zoom was redrawing, and say it isn't listed when
            // it wasn't selected.
            var entryCount = SharePickerEntryCount(picker);
            var windowListed = problem != "window-to-share-not-found";
            var mediaWindowFound = !string.IsNullOrEmpty(windowTitle) && TopWindowsTitled(windowTitle).Count > 0;
            // Zoom still keeping windows behind its "Show more" button: as it
            // should once the media window was listed above it, else Zoom
            // turned the button's press down.
            var moreWindowsHidden = ShowMoreWindowsButton(picker) != null;
            CloseSharePicker(picker);
            var result = new Dictionary<string, object>
            {
                { "entryCount", entryCount },
                { "mediaWindowFound", mediaWindowFound },
                { "moreWindowsHidden", moreWindowsHidden },
                { "opened", true },
                { "windowListed", windowListed },
                { "windowSelected", problem == null },
            };
            // What Zoom showed, picker included, for a report of the failure
            // (MMM-V2-3NC).
            if (problem != null) result["snapshot"] = Snapshot();
            return result;
        }

        // --- Window layout -------------------------------------------------------------
        //
        // M3 can put Zoom's meeting window, and its own, where the user chose in
        // the setup assistant, and keep Zoom there (src/helpers/zoom-layout.ts
        // decides when). Plain Win32 only: no UI Automation, and no focus or
        // input unless asked to snap with Windows. Rectangles are in physical
        // pixels (this process is per-monitor DPI aware) and stand for what's
        // visible of a window: Windows puts an invisible resize border around
        // most windows (7 pixels at 100 % scaling, left, right and bottom),
        // which placing a window allows for.

        /// <summary>Zoom's visible meeting windows: the meeting itself first
        /// (the one with the toolbar, not minimized, else the biggest), then,
        /// with Zoom's "Use dual monitors" on, its second window (the shared
        /// screen or the speaker). Win32 only, for the frequent layout checks;
        /// actions go by FindMeetingWindow. Which is which: see
        /// VisibleMeetingWindows (while sharing, the first may be the second
        /// window).</summary>
        static List<IntPtr> MeetingWindowHandles()
        {
            var handles = TopWindows(MeetingWindowClass, true);
            var scores = new Dictionary<IntPtr, long>();
            foreach (var handle in handles)
            {
                var frame = VisibleFrame(handle);
                long area = Math.Max(0, frame.Right - frame.Left) * (long)Math.Max(0, frame.Bottom - frame.Top);
                long score = Native.IsIconic(handle) ? 0 : area;
                if (HasChildWindow(handle, ControlPanelClass)) score += 1L << 40;
                scores[handle] = score;
            }
            handles.Sort((a, b) => scores[b].CompareTo(scores[a]));
            return handles;
        }

        /// <summary>The meeting-class windows, shown or hidden, that hold the
        /// toolbar: the meeting window and Zoom's hidden spare. Zoom's second
        /// window never does.</summary>
        static List<IntPtr> MeetingWindowsWithToolbar()
        {
            return TopWindows(MeetingWindowClass, false).FindAll(handle => HasChildWindow(handle, ControlPanelClass));
        }

        /// <summary>Whether a meeting-class window is Zoom's second window
        /// ("Dual window"): it has no toolbar, while another one does. Sharing
        /// hides the meeting window but leaves the second one up (Zoom
        /// 7.2.5), which then mustn't be taken for the meeting: its toolbar
        /// isn't there (the share toolbar is the one to use), and the window
        /// layout would move it to the meeting's spot. While no meeting-class
        /// window has a toolbar at all, none is told apart: the first one goes
        /// for the meeting, as before.</summary>
        static bool IsSecondWindow(IntPtr handle, List<IntPtr> withToolbar)
        {
            return withToolbar.Count > 0 && !withToolbar.Contains(handle);
        }

        /// <summary>Zoom's visible meeting window and second window (see
        /// IsSecondWindow); IntPtr.Zero for either one that isn't up, such as
        /// the meeting window while sharing hides it.</summary>
        static void VisibleMeetingWindows(out IntPtr meeting, out IntPtr second)
        {
            meeting = IntPtr.Zero;
            second = IntPtr.Zero;
            var withToolbar = MeetingWindowsWithToolbar();
            foreach (var handle in MeetingWindowHandles())
            {
                if (!IsSecondWindow(handle, withToolbar))
                {
                    if (meeting == IntPtr.Zero) meeting = handle;
                    else if (withToolbar.Count == 0 && second == IntPtr.Zero) second = handle;
                }
                else if (second == IntPtr.Zero) second = handle;
            }
        }

        static bool HasChildWindow(IntPtr parent, string className)
        {
            var found = false;
            Native.EnumChildWindows(parent, delegate (IntPtr hwnd, IntPtr lParam)
            {
                if (ClassOf(hwnd) != className) return true;
                found = true;
                return false;
            }, IntPtr.Zero);
            return found;
        }

        /// <summary>What's visible of a window: its bounds without the
        /// invisible resize border.</summary>
        static Native.Rect VisibleFrame(IntPtr handle)
        {
            Native.Rect frame;
            if (Native.DwmGetWindowAttribute(handle, Native.DwmwaExtendedFrameBounds, out frame, Marshal.SizeOf(typeof(Native.Rect))) == 0)
                return frame;
            Native.GetWindowRect(handle, out frame);
            return frame;
        }

        static bool SameRect(Native.Rect a, Native.Rect b, int tolerance)
        {
            return Math.Abs(a.Left - b.Left) <= tolerance && Math.Abs(a.Top - b.Top) <= tolerance &&
                Math.Abs(a.Right - b.Right) <= tolerance && Math.Abs(a.Bottom - b.Bottom) <= tolerance;
        }

        static Dictionary<string, object> RectReply(Native.Rect rect)
        {
            return new Dictionary<string, object>
            {
                { "height", rect.Bottom - rect.Top }, { "width", rect.Right - rect.Left }, { "x", rect.Left }, { "y", rect.Top },
            };
        }

        static Native.Rect? GetRect(Dictionary<string, object> request, string key)
        {
            object value;
            var rect = request.TryGetValue(key, out value) ? value as Dictionary<string, object> : null;
            if (rect == null) return null;
            try
            {
                int x = ToInt(rect["x"]), y = ToInt(rect["y"]), width = ToInt(rect["width"]), height = ToInt(rect["height"]);
                if (width <= 0 || height <= 0) return null;
                return new Native.Rect { Left = x, Top = y, Right = x + width, Bottom = y + height };
            }
            catch (Exception)
            {
                throw new ZoomActionError("invalid-request");
            }
        }

        static int ToInt(object value)
        {
            return (int)Math.Round(Convert.ToDouble(value));
        }

        static bool arrangedUnsupported;

        /// <summary>Whether Windows counts the window as snapped. False where
        /// Windows can't tell (before Windows 10 2004).</summary>
        static bool IsArranged(IntPtr handle)
        {
            if (arrangedUnsupported) return false;
            try
            {
                return Native.IsWindowArranged(handle);
            }
            catch (EntryPointNotFoundException)
            {
                arrangedUnsupported = true;
                return false;
            }
        }

        static Native.MonitorInfo? MonitorOf(IntPtr handle)
        {
            var info = new Native.MonitorInfo { Size = Marshal.SizeOf(typeof(Native.MonitorInfo)) };
            var monitor = Native.MonitorFromWindow(handle, Native.MonitorDefaultToNearest);
            if (monitor == IntPtr.Zero || !Native.GetMonitorInfo(monitor, ref info)) return null;
            return info;
        }

        /// <summary>A target M3 worked out in Electron's units and converted,
        /// set right on the edges of the screen it's on: an edge within a few
        /// pixels of the work area's (or the whole screen's) becomes it. At
        /// 125 % scaling, for one, the conversion leaves it a pixel or two
        /// under the taskbar.</summary>
        static Native.Rect? FitToScreen(Native.Rect? requested)
        {
            if (!requested.HasValue) return null;
            var target = requested.Value;
            const int tolerance = 3;
            var info = new Native.MonitorInfo { Size = Marshal.SizeOf(typeof(Native.MonitorInfo)) };
            var monitor = Native.MonitorFromRect(ref target, Native.MonitorDefaultToNearest);
            if (monitor == IntPtr.Zero || !Native.GetMonitorInfo(monitor, ref info)) return target;
            foreach (var area in new[] { info.Work, info.Monitor })
            {
                if (Math.Abs(target.Left - area.Left) <= tolerance) target.Left = area.Left;
                if (Math.Abs(target.Top - area.Top) <= tolerance) target.Top = area.Top;
                if (Math.Abs(target.Right - area.Right) <= tolerance) target.Right = area.Right;
                if (Math.Abs(target.Bottom - area.Bottom) <= tolerance) target.Bottom = area.Bottom;
            }
            return target;
        }

        static Dictionary<string, object> LayoutState(IntPtr handle)
        {
            var frame = VisibleFrame(handle);
            var monitor = MonitorOf(handle);
            return new Dictionary<string, object>
            {
                { "arranged", IsArranged(handle) },
                { "frame", RectReply(frame) },
                // Covering the whole screen, taskbar included: Zoom's own full
                // screen (or M3 put it there: Zoom's second window).
                { "fullScreen", monitor.HasValue && SameRect(frame, monitor.Value.Monitor, 1) },
                { "handle", handle.ToInt64() },
                { "maximized", Native.IsZoomed(handle) },
                { "minimized", Native.IsIconic(handle) },
            };
        }

        /// <summary>Where Zoom's meeting windows are (see
        /// MeetingWindowHandles), and whether the user is moving one or last
        /// did how long ago (see MoveWatch). Reads only: M3 polls it.</summary>
        static Dictionary<string, object> WindowLayout()
        {
            MoveWatch.Start(MeetingWindowClass, PoppedOutPanelClass);
            IntPtr meeting, second;
            VisibleMeetingWindows(out meeting, out second);
            var lists = TopWindows(PoppedOutPanelClass, true);
            var layout = new Dictionary<string, object>
            {
                { "meeting", meeting != IntPtr.Zero ? LayoutState(meeting) : null },
                { "miniView", InMiniView() },
                // The participants list in a window of its own: while sharing
                // (see ShareParticipants), or for good once popped out.
                { "participants", lists.Count > 0 ? LayoutState(lists[0]) : null },
                { "second", second != IntPtr.Zero ? LayoutState(second) : null },
                { "sharing", IsSharing() },
                { "userMovedListMsAgo", MoveWatch.MillisecondsSinceMove(PoppedOutPanelClass) },
                { "userMovedMsAgo", MoveWatch.MillisecondsSinceMove(MeetingWindowClass) },
                { "userMoving", MoveWatch.Moving(MeetingWindowClass) || MoveWatch.Moving(PoppedOutPanelClass) },
            };
            return new Dictionary<string, object> { { "layout", layout } };
        }

        /// <summary>Puts what's visible of a window at a rectangle, without the
        /// focus: restored first if minimized or maximized. The invisible
        /// border depends on the screen's scaling, so it's measured again once
        /// the window is on its new screen, which then gets placed again.
        /// Returns where the window ended up: Zoom keeps a minimum size.
        /// With `raise`, it's also brought in front of the other windows
        /// (still without the focus), so a window already on that screen
        /// doesn't hide it; topmost ones, like M3's media window, stay in
        /// front.</summary>
        static Native.Rect PlaceWindow(IntPtr handle, Native.Rect target, bool raise = false)
        {
            if (Native.IsIconic(handle) || Native.IsZoomed(handle))
            {
                Native.ShowWindow(handle, Native.SwRestoreNoActivate);
                Thread.Sleep(250); // let the restore animation finish
            }
            var frame = VisibleFrame(handle);
            for (int attempt = 0; attempt < 3 && !SameRect(frame, target, 1); attempt++)
            {
                Native.Rect bounds;
                Native.GetWindowRect(handle, out bounds);
                int left = frame.Left - bounds.Left, top = frame.Top - bounds.Top;
                int right = bounds.Right - frame.Right, bottom = bounds.Bottom - frame.Bottom;
                Native.SetWindowPos(handle, IntPtr.Zero, target.Left - left, target.Top - top,
                    target.Right - target.Left + left + right, target.Bottom - target.Top + top + bottom,
                    Native.SwpNoZOrder | Native.SwpNoActivate);
                Thread.Sleep(100);
                var placed = VisibleFrame(handle);
                // Unchanged: the window holds on to its minimum size.
                var stuck = SameRect(placed, frame, 0);
                frame = placed;
                if (stuck) break;
            }
            if (raise) Native.SetWindowPos(handle, IntPtr.Zero, 0, 0, 0, 0, Native.SwpNoMove | Native.SwpNoSize | Native.SwpNoActivate);
            return frame;
        }

        static bool ModifierHeld()
        {
            foreach (var key in new[] { Native.VkShift, Native.VkControl, Native.VkMenu, Native.VkLeftWindows, Native.VkRightWindows })
                if ((Native.GetAsyncKeyState(key) & 0x8000) != 0) return true;
            return false;
        }

        /// <summary>Snaps a window to the left or right half of its screen
        /// with Windows' own snapping (Win+Left or Win+Right), as if the user
        /// had: Windows then treats it as snapped (dragging the border it
        /// shares with a snapped neighbour resizes both). The keys are typed
        /// for real, so only with the window really in front and no modifier
        /// key held, which would otherwise send them to another window or
        /// combine them with the user's own (Win+L locks the computer). The
        /// window is first put at its target, unsnapped: Win+Right on a window
        /// already snapped right sends it to the next screen. False if it
        /// didn't snap.</summary>
        static bool SnapWithWindows(IntPtr handle, Native.Rect target, bool left)
        {
            if (IsArranged(handle))
            {
                // Setting a window's placement back unsnaps it.
                var placement = new Native.WindowPlacement { Length = Marshal.SizeOf(typeof(Native.WindowPlacement)) };
                Native.GetWindowPlacement(handle, ref placement);
                placement.ShowCommand = Native.SwRestoreNoActivate;
                Native.SetWindowPlacement(handle, ref placement);
            }
            PlaceWindow(handle, target);
            Native.BringToFront(handle);
            Thread.Sleep(150);
            if (Native.GetForegroundWindow() != handle || ModifierHeld()) return false;
            var arrow = left ? Native.VkLeft : Native.VkRight;
            Native.keybd_event(Native.VkLeftWindows, 0, Native.KeyExtended, UIntPtr.Zero);
            Native.keybd_event(arrow, 0, Native.KeyExtended, UIntPtr.Zero);
            Native.keybd_event(arrow, 0, Native.KeyExtended | Native.KeyUp, UIntPtr.Zero);
            Native.keybd_event(Native.VkLeftWindows, 0, Native.KeyExtended | Native.KeyUp, UIntPtr.Zero);
            return WaitUntil(() => IsArranged(handle), 1500);
        }

        /// <summary>Puts Zoom's meeting window, its second window (with Zoom's
        /// "Use dual monitors" on), its participants list in a window of its
        /// own (while sharing) and M3's main window where M3 worked out (each
        /// optional), first snapping Zoom and M3 side by side with Windows
        /// when asked ("zoom-left" or "zoom-right"; the exact sizes are set
        /// afterwards, which keeps them snapped). Replies with where each
        /// window ended up, and whether Windows snapped them.</summary>
        public static Dictionary<string, object> PlaceWindows(Dictionary<string, object> request)
        {
            var zoomTarget = FitToScreen(GetRect(request, "zoom"));
            var secondTarget = FitToScreen(GetRect(request, "second"));
            var listTarget = FitToScreen(GetRect(request, "participants"));
            var m3Target = FitToScreen(GetRect(request, "m3"));
            object handleValue;
            var m3 = m3Target.HasValue && request.TryGetValue("m3Handle", out handleValue) && handleValue != null
                ? new IntPtr(Convert.ToInt64(handleValue))
                : IntPtr.Zero;
            if (m3 != IntPtr.Zero && !Native.IsWindow(m3)) m3 = IntPtr.Zero;
            var snap = GetString(request, "snap");

            IntPtr meeting, second;
            VisibleMeetingWindows(out meeting, out second);
            var lists = TopWindows(PoppedOutPanelClass, true);
            // While sharing hides the meeting window, there's no meeting window
            // to place (the second one isn't it).
            if (zoomTarget.HasValue && meeting == IntPtr.Zero) throw new ZoomActionError("meeting-not-found");
            if (meeting == IntPtr.Zero && second == IntPtr.Zero && lists.Count == 0) throw new ZoomActionError("meeting-not-found");

            var snapped = false;
            if ((snap == "zoom-left" || snap == "zoom-right") && zoomTarget.HasValue && m3 != IntPtr.Zero)
            {
                var zoomLeft = snap == "zoom-left";
                snapped = SnapWithWindows(meeting, zoomTarget.Value, zoomLeft) &&
                    SnapWithWindows(m3, m3Target.Value, !zoomLeft);
            }
            var placed = new Dictionary<string, object> { { "snapped", snapped } };
            if (zoomTarget.HasValue) placed["zoom"] = RectReply(PlaceWindow(meeting, zoomTarget.Value, true));
            if (m3 != IntPtr.Zero) placed["m3"] = RectReply(PlaceWindow(m3, m3Target.Value, true));
            if (secondTarget.HasValue && second != IntPtr.Zero) placed["second"] = RectReply(PlaceWindow(second, secondTarget.Value));
            if (listTarget.HasValue && lists.Count > 0) placed["participants"] = RectReply(PlaceWindow(lists[0], listTarget.Value, true));
            return new Dictionary<string, object> { { "placed", placed } };
        }

        // --- Zoom's second window on the TV -------------------------------------

        /// <summary>The whole screen a rectangle is on: Electron's bounds of
        /// the media window's screen, converted to physical pixels, can be a
        /// pixel or two off at some scalings.</summary>
        static Native.Rect ScreenAt(Native.Rect rect)
        {
            var info = new Native.MonitorInfo { Size = Marshal.SizeOf(typeof(Native.MonitorInfo)) };
            var monitor = Native.MonitorFromRect(ref rect, Native.MonitorDefaultToNearest);
            if (monitor == IntPtr.Zero || !Native.GetMonitorInfo(monitor, ref info)) throw new ZoomActionError("screen-not-found");
            return info.Monitor;
        }

        static bool HasTitleBar(IntPtr handle)
        {
            return (Native.GetWindowLong(handle, Native.GwlStyle) & Native.WsCaption) == Native.WsCaption;
        }

        /// <summary>Whether one of Zoom's meeting windows is full screen on
        /// a screen: it covers it, taskbar included, without its title bar,
        /// which Zoom takes away in full screen (Zoom 7.2.1), while a window
        /// only sized to the screen (by M3's window layout, say) keeps
        /// it.</summary>
        static bool IsFullScreenOn(IntPtr handle, Native.Rect screen)
        {
            return !HasTitleBar(handle) && SameRect(VisibleFrame(handle), screen, 1);
        }

        static bool IsOnScreen(IntPtr handle, Native.Rect screen)
        {
            var monitor = MonitorOf(handle);
            return monitor.HasValue && SameRect(monitor.Value.Monitor, screen, 1);
        }

        /// <summary>A rectangle in the middle of a screen, a fraction of its
        /// size (well over Zoom's minimum size on any TV).</summary>
        static Native.Rect MiddleOf(Native.Rect screen, double fraction)
        {
            int width = (int)((screen.Right - screen.Left) * fraction);
            int height = (int)((screen.Bottom - screen.Top) * fraction);
            int left = screen.Left + (screen.Right - screen.Left - width) / 2;
            int top = screen.Top + (screen.Bottom - screen.Top - height) / 2;
            return new Native.Rect { Left = left, Top = top, Right = left + width, Bottom = top + height };
        }

        /// <summary>Double-clicks the middle of one of Zoom's meeting
        /// windows, which puts it full screen, or back in a window. The
        /// double-click is sent to the window first, without the mouse; only
        /// if Zoom ignores that (`done` still false a moment later) is it
        /// really double-clicked there, lifted above M3's media window, the
        /// mouse put back afterwards (see RunRestoringInput), and not while
        /// a modifier key is held (which would change what the click does),
        /// nor with `postedOnly`. Returns how it worked ("posted" or "click"),
        /// or null.</summary>
        static string DoubleClickMiddle(IntPtr handle, Func<bool> done, bool postedOnly = false)
        {
            var frame = VisibleFrame(handle);
            int x = (frame.Left + frame.Right) / 2, y = (frame.Top + frame.Bottom) / 2;
            var target = ChildWindowAt(handle, x, y);
            var point = ClientPoint(target, x, y);
            Native.PostMessage(target, Native.WmMouseMove, IntPtr.Zero, point);
            Native.PostMessage(target, Native.WmLButtonDown, new IntPtr(Native.MkLButton), point);
            Native.PostMessage(target, Native.WmLButtonUp, IntPtr.Zero, point);
            Native.PostMessage(target, Native.WmLButtonDblClk, new IntPtr(Native.MkLButton), point);
            Native.PostMessage(target, Native.WmLButtonUp, IntPtr.Zero, point);
            if (WaitUntil(done, 2000)) return "posted";
            if (postedOnly || ModifierHeld()) return null;
            Lifted(handle, () =>
            {
                MoveCursor(x, y);
                Thread.Sleep(50);
                for (int click = 0; click < 2; click++)
                {
                    Native.mouse_event(Native.MouseLeftDown, 0, 0, 0, UIntPtr.Zero);
                    Native.mouse_event(Native.MouseLeftUp, 0, 0, 0, UIntPtr.Zero);
                }
                return true;
            });
            return WaitUntil(done, 2500) ? "click" : null;
        }

        static Dictionary<string, object> SecondWindowReply(IntPtr handle, Native.Rect screen, string before, string via)
        {
            var reply = new Dictionary<string, object>
            {
                { "before", before },
                { "frame", RectReply(VisibleFrame(handle)) },
                { "fullScreen", IsFullScreenOn(handle, screen) },
                { "via", via },
            };
            return new Dictionary<string, object> { { "secondWindow", reply } };
        }

        /// <summary>Puts Zoom's second window (with Zoom's "Dual window"
        /// meeting view on, "Use dual monitors" in older versions: the
        /// speaker or what's shared) full screen on the screen asked for, M3's
        /// media window's (the TV), where hiding the media window shows it.
        /// Zoom goes full screen, on the screen the window is on, by a
        /// double-click in it, and back by another (Zoom 7.2.1 takes one sent
        /// to its second window, even under M3's media window): a window full
        /// screen on another screen is first double-clicked back there, then
        /// moved to the TV and double-clicked full screen. One full screen on
        /// the TV already is left as it is. With `postedOnly`, the mouse is
        /// never used, should Zoom ignore the double-clicks sent to it (M3
        /// putting the window back during the meeting, unasked). Replies where
        /// it was, and whether it now is full screen on the TV.</summary>
        public static Dictionary<string, object> SecondWindowFullScreen(Dictionary<string, object> request)
        {
            var requested = GetRect(request, "screen");
            if (!requested.HasValue) throw new ZoomActionError("invalid-request");
            var postedOnly = GetBool(request, "postedOnly");
            var screen = ScreenAt(requested.Value);
            // While sharing, Zoom moves its second window around by itself
            // (and puts it back once sharing stops: Zoom 7.2.5).
            if (IsSharing()) throw new ZoomActionError("sharing");
            IntPtr meeting, second;
            VisibleMeetingWindows(out meeting, out second);
            if (meeting == IntPtr.Zero && second == IntPtr.Zero) throw new ZoomActionError(InMiniView() ? "mini-view" : "meeting-not-found");
            if (second == IntPtr.Zero) throw new ZoomActionError("second-window-not-found");
            if (IsFullScreenOn(second, screen)) return SecondWindowReply(second, screen, "full-screen", "already");
            var before = "windowed";
            var monitor = MonitorOf(second);
            if (monitor.HasValue && IsFullScreenOn(second, monitor.Value.Monitor))
            {
                before = "elsewhere";
                if (DoubleClickMiddle(second, () => HasTitleBar(second), postedOnly) == null)
                    return SecondWindowReply(second, screen, before, null);
            }
            if (Native.IsIconic(second) || !IsOnScreen(second, screen)) PlaceWindow(second, MiddleOf(screen, 0.8));
            var via = DoubleClickMiddle(second, () => IsFullScreenOn(second, screen), postedOnly);
            return SecondWindowReply(second, screen, before, via);
        }

        /// <summary>While sharing, Zoom hides its meeting window, participants
        /// list included (and showing it again by hand only shows it blank):
        /// this opens the list in a window of its own instead, through the
        /// share toolbar's Participants button, known by Zoom's Alt+U or a
        /// name learned for it (see IsParticipantsName). Zoom closes that
        /// window once sharing stops. Replies whether it was opened (false: already open).</summary>
        public static Dictionary<string, object> ShareParticipants()
        {
            if (TopWindows(PoppedOutPanelClass, true).Count > 0) return Changed(false);
            var buttons = ShareToolbarButtons();
            El button = null;
            foreach (var candidate in buttons)
                if (HasHotkey(candidate.Name, HotkeyParticipants)) button = candidate;
            foreach (var candidate in buttons)
                if (button == null && IsParticipantsName(FirstSegment(candidate.Name))) button = candidate;
            if (button == null) throw new ZoomActionError("participants-button-not-found");
            Press(button);
            if (WaitForWindow(PoppedOutPanelClass, 4000) == null) throw new ZoomActionError("participants-panel-not-opened");
            return Changed(true);
        }

        // --- Diagnostics ---------------------------------------------------------------

        /// <summary>What Zoom showed when an action failed (or when M3 asks,
        /// with the snapshot command), for M3's error reports: Zoom's
        /// version, its visible windows' classes, every visible window's
        /// visible controls and their text (see AllWindowControls), the names
        /// of its toolbar and participants panel buttons, those of the share
        /// toolbar, and the names M3 knows. It leaves out what's personal as
        /// far as it can tell: no window titles, no participant rows, nothing
        /// in a list, and long numbers are masked; a name Zoom shows elsewhere,
        /// such as in a notice, can still be read. Reads only, without moving
        /// the mouse or focus. After a
        /// failed action, also the windows Zoom showed as it started (see
        /// WindowsBefore), so that one that came up meanwhile shows; and,
        /// first, how quickly Zoom answers (see ZoomAnswerMs).</summary>
        public static Dictionary<string, object> Snapshot(List<object> windowsBefore = null)
        {
            var watch = System.Diagnostics.Stopwatch.StartNew();
            var snapshot = new Dictionary<string, object>();
            try
            {
                snapshot["zoomAnswerMs"] = ZoomAnswerMs();
                if (windowsBefore != null) snapshot["windowsBefore"] = windowsBefore;
                snapshot["zoomVersion"] = ZoomVersion();
                snapshot["windows"] = ZoomWindowClasses();
                snapshot["meetingWindows"] = MeetingWindowStates();
                var shareToolbars = TopWindows(ShareToolbarClass, false);
                snapshot["shareToolbarWindow"] = shareToolbars.Count > 0 ? WindowState(shareToolbars[0]) : "none";
                snapshot["windowControls"] = AllWindowControls();
                var sharing = IsSharing();
                snapshot["sharing"] = sharing;
                if (sharing) snapshot["shareToolbar"] = ShareToolbarControlNames();
                snapshot["titles"] = Known.Titles();
                var window = FindMeetingWindow();
                snapshot["meeting"] = window != null;
                if (window == null) return snapshot;
                var panel = Uia.FirstByClass(window, ControlPanelClass);
                snapshot["toolbarVisible"] = panel != null;
                if (panel == null) panel = ToolbarWindow(window);
                if (panel != null)
                {
                    snapshot["toolbar"] = Names(Uia.Descendants(panel, Uia.ButtonType));
                    snapshot["toolbarMenus"] = Names(Uia.Descendants(panel, Uia.MenuItemType));
                }
                snapshot["participantsPanelOpen"] = ParticipantsPanelOpen(window);
                snapshot["panelRow"] = Names(PanelRowButtons(window));
            }
            catch (Exception error)
            {
                snapshot["error"] = error.Message;
            }
            finally
            {
                // A slow snapshot means Zoom was still slow to answer.
                snapshot["snapshotMs"] = watch.ElapsedMilliseconds;
            }
            return snapshot;
        }

        // How long Zoom gets to answer the snapshot's first message (see
        // ZoomAnswerMs).
        const uint ZoomAnswerTimeoutMs = 1000;

        /// <summary>For the snapshot: how many milliseconds Zoom took to answer
        /// a message that does nothing, sent to its share toolbar or else its
        /// meeting window; null if it didn't within a second (busy or hung),
        /// "no window" without either. UI Automation waits on that same
        /// answer, and gives up with a timeout (HRESULT 0x80131505) when it
        /// doesn't come (MMM-V2-3Q8).</summary>
        static object ZoomAnswerMs()
        {
            var windows = TopWindows(ShareToolbarClass, false);
            if (windows.Count == 0) windows = MeetingWindowsWithToolbar();
            if (windows.Count == 0) return "no window";
            var watch = System.Diagnostics.Stopwatch.StartNew();
            UIntPtr result;
            var answered = Native.SendMessageTimeout(windows[0], Native.WmNull, UIntPtr.Zero, IntPtr.Zero,
                Native.SmtoAbortIfHung, ZoomAnswerTimeoutMs, out result) != IntPtr.Zero;
            return answered ? (object)watch.ElapsedMilliseconds : null;
        }

        /// <summary>The windows Zoom shows as a request starts (their classes,
        /// see ZoomWindowClasses), for the snapshot if it fails: a dialog or
        /// a poll that came up meanwhile then shows (MMM-V2-3Q8). Not for
        /// the requests M3 repeats every second or so, which read only.</summary>
        public static List<object> WindowsBefore(Dictionary<string, object> request)
        {
            var type = GetString(request, "type");
            return type == null || PolledRequests.Contains(type) ? null : ZoomWindowClasses();
        }

        static readonly HashSet<string> PolledRequests = new HashSet<string>
        {
            "meeting", "ping", "raised-hands", "snapshot", "window-layout",
        };

        /// <summary>The error code for an exception nothing expected: its type
        /// and HRESULT, the same in every Windows language (its message isn't:
        /// "Operation timed out" in English Windows, "Tempo limite da
        /// operação" in Portuguese), so that each failure is one issue in M3's
        /// error reports.</summary>
        public static string UnexpectedError(Exception error)
        {
            return "unexpected:" + error.GetType().Name + " 0x" + error.HResult.ToString("X8");
        }

        /// <summary>The rest of an unexpected exception, for the report: its
        /// message, in the Windows language, and where it came from: the
        /// call that threw, then the helper's own methods it ran through,
        /// innermost first.</summary>
        public static string UnexpectedDetail(Exception error)
        {
            var calls = new List<string>();
            var frames = new System.Diagnostics.StackTrace(error, false).GetFrames();
            if (frames != null)
            {
                foreach (var frame in frames)
                {
                    var method = frame.GetMethod();
                    if (method == null) continue;
                    var type = method.DeclaringType;
                    var helpers = type != null && type.Namespace == "M3.ZoomHelper";
                    // The call that threw, whoever's it is, then the helper's.
                    if (calls.Count > 0 && !helpers) continue;
                    calls.Add((type != null ? type.Name + "." : "") + method.Name);
                    if (calls.Count == UnexpectedDetailMaxCalls) break;
                }
            }
            return error.Message + (calls.Count > 0 ? " in " + string.Join(" < ", calls.ToArray()) : "");
        }

        const int UnexpectedDetailMaxCalls = 10;

        /// <summary>For the snapshot: Zoom's meeting-class windows, shown or
        /// not (see WindowState), ", toolbar" marking those that hold the
        /// toolbar. The meeting window is hidden while sharing (see
        /// IsHiddenShare), and Zoom's second window ("Dual window") never
        /// holds the toolbar.</summary>
        static List<object> MeetingWindowStates()
        {
            var withToolbar = MeetingWindowsWithToolbar();
            var states = new List<object>();
            foreach (var handle in TopWindows(MeetingWindowClass, false))
                states.Add(WindowState(handle) + (withToolbar.Contains(handle) ? ", toolbar" : ""));
            return states;
        }

        static string WindowState(IntPtr handle)
        {
            if (!Native.IsWindowVisible(handle)) return "hidden";
            return Native.IsIconic(handle) ? "minimized" : "shown";
        }

        static List<object> Names(List<El> elements)
        {
            var names = new List<object>();
            foreach (var element in elements) if (element.Name.Length > 0) names.Add(element.Name);
            return names;
        }

        // A snapshot stays small and quick whatever Zoom has open.
        const int SnapshotMaxNames = 25;
        const int SnapshotMaxNameLength = 120;

        static readonly int[] SnapshotControlTypes =
        {
            Uia.ButtonType, Uia.CheckBoxType, Uia.MenuItemType, Uia.TabItemType, Uia.SplitButtonType,
        };

        static List<object> ShareToolbarControlNames()
        {
            var toolbar = ShareToolbarWindow(false);
            return toolbar == IntPtr.Zero ? new List<object>() : ControlNames(toolbar);
        }

        /// <summary>The names of a window's buttons, menu entries, checkboxes
        /// and tabs, capped. None inside a list: Zoom lists people, chat
        /// messages and the windows offered for sharing (see InAnyList).</summary>
        static List<object> ControlNames(IntPtr handle)
        {
            var names = new List<object>();
            try
            {
                var window = Uia.FromHandle(handle);
                var lists = Uia.Descendants(window, Uia.ListType);
                foreach (var element in Uia.Descendants(window, SnapshotControlTypes))
                {
                    if (names.Count >= SnapshotMaxNames) break;
                    if (element.Name.Length == 0) continue;
                    if (InAnyList(element, lists)) continue;
                    var name = CappedName(element.Name);
                    if (!names.Contains(name)) names.Add(name);
                }
            }
            catch (Exception) { } // the window went away
            return names;
        }

        static string CappedName(string name)
        {
            return name.Length > SnapshotMaxNameLength ? name.Substring(0, SnapshotMaxNameLength) + "..." : name;
        }

        // Every visible Zoom window's controls and text, for the snapshot: it
        // stays small and quick whatever Zoom has open.
        const int SnapshotMaxAllWindows = 12;
        const int SnapshotMaxControlsPerWindow = 60;
        const int SnapshotMaxControlsTotal = 300;
        const int SnapshotAllWindowsBudgetMs = 2500;

        /// <summary>Whether an element lies in any of these lists: Zoom lists
        /// people, chat messages and the windows offered for sharing there,
        /// which M3 leaves out of its reports. Any overlap counts, so an entry
        /// that sticks out of its list is left out too.</summary>
        static bool InAnyList(El element, List<El> lists)
        {
            var r = element.Rect;
            foreach (var list in lists)
            {
                var l = list.Rect;
                if (r.left < l.right && r.right > l.left && r.top < l.bottom && r.bottom > l.top) return true;
            }
            return false;
        }

        /// <summary>Every visible Zoom window, its own included (the meeting,
        /// its toolbar and panels, sharing, the home window, dialogs in the
        /// way, notices), keyed by class, size and state, with its visible
        /// controls and their text (see WindowControlTexts): what can be seen
        /// and pressed when an action fails, to understand breakage in any
        /// Zoom version or language.</summary>
        static Dictionary<string, object> AllWindowControls()
        {
            var byWindow = new Dictionary<string, object>();
            var elapsed = System.Diagnostics.Stopwatch.StartNew();
            var total = 0;
            foreach (var entry in ZoomWindows())
            {
                if (byWindow.Count >= SnapshotMaxAllWindows || total >= SnapshotMaxControlsTotal || elapsed.ElapsedMilliseconds > SnapshotAllWindowsBudgetMs) break;
                Native.Rect rect;
                if (!Native.GetWindowRect(entry.Key, out rect)) continue;
                var kind = IsZoomMainWindow(entry.Value) ? "" : ", dialog";
                var key = entry.Value + " " + (rect.Right - rect.Left) + "x" + (rect.Bottom - rect.Top) + " " + WindowState(entry.Key) + kind;
                var unique = key;
                for (int n = 2; byWindow.ContainsKey(unique); n++) unique = key + " #" + n;
                var budget = Math.Min(SnapshotMaxControlsPerWindow, SnapshotMaxControlsTotal - total);
                var controls = WindowControlTexts(entry.Key, rect, budget, elapsed);
                total += controls.Count;
                byWindow[unique] = controls;
            }
            return byWindow;
        }

        /// <summary>The visible controls of a window and their text, as
        /// "type: name", capped. Nothing inside a list: Zoom lists people,
        /// chat messages and the windows offered for sharing there, which M3
        /// leaves out of its reports. Only what's on screen: a control with
        /// no place, or outside its window, is left out. Long numbers, such
        /// as a meeting ID, a passcode or a phone number, are masked.</summary>
        static List<object> WindowControlTexts(IntPtr handle, Native.Rect windowRect, int budget, System.Diagnostics.Stopwatch elapsed)
        {
            var controls = new List<object>();
            try
            {
                var window = Uia.FromHandle(handle);
                var elements = Uia.Descendants(window, 0);
                var lists = elements.FindAll(element => element.ControlType == Uia.ListType);
                foreach (var element in elements)
                {
                    if (controls.Count >= budget || elapsed.ElapsedMilliseconds > SnapshotAllWindowsBudgetMs) break;
                    if (element.Name.Length == 0 || element.Area == 0) continue;
                    var r = element.Rect;
                    if (r.right <= windowRect.Left || r.left >= windowRect.Right || r.bottom <= windowRect.Top || r.top >= windowRect.Bottom) continue;
                    if (InAnyList(element, lists)) continue;
                    var text = ControlTypeName(element.ControlType) + ": " + CappedName(MaskNumbers(element.Name));
                    if (!controls.Contains(text)) controls.Add(text);
                }
            }
            catch (Exception) { } // the window went away
            return controls;
        }

        static string ControlTypeName(int controlType)
        {
            switch (controlType)
            {
                case Uia.ButtonType: return "button";
                case Uia.CheckBoxType: return "checkbox";
                case Uia.ComboBoxType: return "combo";
                case Uia.DataItemType: return "data";
                case Uia.DocumentType: return "document";
                case Uia.EditType: return "edit";
                case Uia.GroupType: return "group";
                case Uia.HyperlinkType: return "link";
                case Uia.ImageType: return "image";
                case Uia.ListItemType: return "item";
                case Uia.ListType: return "list";
                case Uia.MenuItemType: return "menu";
                case Uia.PaneType: return "pane";
                case Uia.RadioButtonType: return "radio";
                case Uia.SliderType: return "slider";
                case Uia.SplitButtonType: return "split";
                case Uia.TabItemType: return "tab";
                case Uia.TextType: return "text";
                case Uia.ToolBarType: return "toolbar";
                case Uia.TreeItemType: return "tree";
                default: return "control";
            }
        }

        // Six digits or more, with spaces, dashes, dots or brackets between them.
        static readonly Regex LongNumber = new Regex(@"(?<!\d)\d(?:[\s\-().]*\d){5,}(?!\d)");

        /// <summary>A long number in a control's text, masked: a meeting ID, a
        /// numeric passcode or a phone number must not reach M3's reports.</summary>
        public static string MaskNumbers(string text)
        {
            return string.IsNullOrEmpty(text) ? text : LongNumber.Replace(text, "[number]");
        }

        static string cachedZoomVersion;
        static DateTime cachedZoomVersionAt = DateTime.MinValue;

        /// <summary>Zoom's version, read again at most once a minute: M3
        /// polls the meeting state, and a changed version means Zoom was
        /// updated (and restarted) meanwhile.</summary>
        static string CachedZoomVersion()
        {
            if ((DateTime.UtcNow - cachedZoomVersionAt).TotalSeconds > 60)
            {
                cachedZoomVersion = ZoomVersion();
                cachedZoomVersionAt = DateTime.UtcNow;
            }
            return cachedZoomVersion;
        }

        /// <summary>The running Zoom's version ("7.2.5.51704"), null if no
        /// Zoom in this Windows session could be read. Zoom runs several
        /// Zoom.exe processes (its own, a service, a meeting one it starts
        /// ahead of time), listed in no set order, and one just starting
        /// or ending can't be read. So each is tried in turn: one that
        /// couldn't be read used to give no version at all (MMM-V2-3P9's
        /// "unknown"). Another user's Zoom isn't the one M3 drives.</summary>
        public static string ZoomVersion()
        {
            int session;
            using (var self = System.Diagnostics.Process.GetCurrentProcess()) session = self.SessionId;
            foreach (var process in System.Diagnostics.Process.GetProcessesByName("Zoom"))
            {
                try
                {
                    if (process.SessionId != session) continue;
                    var module = process.MainModule;
                    var version = module == null ? null : module.FileVersionInfo.FileVersion;
                    if (!string.IsNullOrEmpty(version)) return version;
                }
                catch (Exception) { }
                finally { process.Dispose(); }
            }
            return null;
        }

        /// <summary>The classes of Zoom's visible top-level windows.</summary>
        static List<object> ZoomWindowClasses()
        {
            var classes = new List<object>();
            foreach (var className in ZoomWindows().Values)
                if (!classes.Contains(className)) classes.Add(className);
            return classes;
        }

        /// <summary>Zoom's visible top-level windows (from any of its
        /// processes: dialogs may come from another than the meeting's), by
        /// handle, with their classes.</summary>
        static Dictionary<IntPtr, string> ZoomWindows()
        {
            var zoomPids = new HashSet<uint>();
            foreach (var process in System.Diagnostics.Process.GetProcessesByName("Zoom")) zoomPids.Add((uint)process.Id);
            var windows = new Dictionary<IntPtr, string>();
            Native.EnumWindows(delegate (IntPtr hwnd, IntPtr lParam)
            {
                if (!Native.IsWindowVisible(hwnd)) return true;
                uint pid;
                Native.GetWindowThreadProcessId(hwnd, out pid);
                if (!zoomPids.Contains(pid)) return true;
                // Zoom's hidden helper windows count as visible but have no
                // size (notification and accessibility relays).
                Native.Rect rect;
                if (!Native.GetWindowRect(hwnd, out rect) || rect.Right <= rect.Left || rect.Bottom <= rect.Top) return true;
                var buffer = new StringBuilder(256);
                Native.GetClassName(hwnd, buffer, buffer.Capacity);
                windows[hwnd] = buffer.ToString();
                return true;
            }, IntPtr.Zero);
            return windows;
        }

        // Zoom windows that are never dialogs to dismiss: the meeting, its
        // mini view, its popped-out panels (such as the participants list),
        // sharing (the toolbar, the annotation layer and its button), Zoom's
        // home window, its menus' shadows, its notification toasts (one shows
        // as sharing starts and stays briefly after it stops) and the shield
        // that comes with one for a second or two as the meeting opens
        // (DsToastShield, 7.2.5), its corner
        // notices (the "talking while muted" prompt, and the "note taking is
        // now available" notice that closes itself after 30 seconds) and its
        // meeting notices (the "your volume is low" strip, with its "Increase
        // volume" and "Close" buttons) and the "Lower hand" pill it floats
        // above its toolbar while the host's hand is up (7.2.5), none of which
        // blocks anything.
        static readonly string[] ZoomMainWindowClasses =
        {
            MeetingWindowClass, FloatVideoClass, PoppedOutPanelClass, ShareToolbarClass, AnnotationLayerClass,
            AnnotateButtonClass, "ZPPTMainFrmWndClassEx", "ZPToolBarParentWndClass",
            "ZoomShadowFrameClass", "VideoFrameWndClass", "DsToast", "DsToastShield", "CVoiceActivityDetectedDlgCls",
            "zMeetingNotificationWndClass", "ZPReactionAwarenessWndClass",
        };

        /// <summary>Whether a window is one of Zoom's own rather than a dialog
        /// or popup that may be in the way. Windows of a generic "ATL:" class
        /// (named after a memory address, so it changes between runs) are
        /// Zoom's too, such as the share preview.</summary>
        static bool IsZoomMainWindow(string className)
        {
            return Array.IndexOf(ZoomMainWindowClasses, className) >= 0 || className.StartsWith("ATL:", StringComparison.Ordinal);
        }

        /// <summary>The classes of Zoom's other visible windows: dialogs and
        /// popups that may be in the way (e.g. the invite dialog).</summary>
        static List<object> ZoomDialogClasses()
        {
            var classes = new List<object>();
            foreach (var className in ZoomWindows().Values)
                if (!IsZoomMainWindow(className) && !classes.Contains(className)) classes.Add(className);
            return classes;
        }

        /// <summary>The classes of Zoom's visible windows that weren't there
        /// before, its own included (see DismissNewWindows for the dialogs).</summary>
        static List<object> NewWindowClasses(Dictionary<IntPtr, string> before)
        {
            var classes = new List<object>();
            foreach (var entry in ZoomWindows())
                if (!before.ContainsKey(entry.Key)) classes.Add(entry.Value);
            return classes;
        }

        /// <summary>Closes the dialogs a wrong pick opened: Zoom's windows
        /// that weren't there before, by Escape, else by their title bar's
        /// close button. Returns the classes of those still open, so M3 can
        /// say a window is in the way.</summary>
        static List<object> DismissNewWindows(Dictionary<IntPtr, string> before)
        {
            var left = new List<object>();
            foreach (var entry in ZoomWindows())
            {
                if (before.ContainsKey(entry.Key) || IsZoomMainWindow(entry.Value)) continue;
                var handle = entry.Key;
                if (CloseWithEscape(handle)) continue;
                var close = TitleBarCloseButton(handle);
                if (close != null)
                {
                    Press(close);
                    if (WaitUntil(() => !Native.IsWindowVisible(handle), 1500)) continue;
                }
                left.Add(entry.Value);
            }
            return left;
        }

        /// <summary>A window's close button: the rightmost button in its top
        /// strip. Null if there's none there (then nothing is pressed).</summary>
        static El TitleBarCloseButton(IntPtr handle)
        {
            Native.Rect rect;
            if (!Native.GetWindowRect(handle, out rect)) return null;
            El close = null;
            foreach (var button in Uia.Descendants(Uia.FromHandle(handle), Uia.ButtonType))
            {
                if (button.Rect.top > rect.Top + 48 || button.Rect.right < rect.Right - 80) continue;
                if (close == null || button.Rect.left > close.Rect.left) close = button;
            }
            return close;
        }

        // --- Requests ------------------------------------------------------------------

        static string GetString(Dictionary<string, object> request, string key)
        {
            object value;
            return request.TryGetValue(key, out value) && value != null ? value.ToString() : null;
        }

        static bool GetBool(Dictionary<string, object> request, string key)
        {
            object value;
            return request.TryGetValue(key, out value) && value is bool && (bool)value;
        }

        static List<string> GetStrings(Dictionary<string, object> request, string key)
        {
            var result = new List<string>();
            object value;
            if (request.TryGetValue(key, out value) && value is object[])
                foreach (var item in (object[])value) if (item != null) result.Add(item.ToString());
            return result;
        }

        /// <summary>Runs a command, then gives the focus back to the window
        /// that had it: Zoom brings itself forward when its controls are
        /// pressed. The mouse is put back too, should a last resort have moved
        /// it (only then: the user may have moved it meanwhile). Not for what
        /// only reads Zoom, nor for raised hands, read every second, except
        /// when that opens the list (see HandsListRows).</summary>
        public static Dictionary<string, object> Handle(Dictionary<string, object> request)
        {
            Known.Load(request);
            var type = GetString(request, "type");
            var reply = type == "ping" || type == "window-layout" || type == "snapshot" || type == "raised-hands" || (type == "meeting" && !GetBool(request, "reveal")) || (type == "participants" && GetBool(request, "peek"))
                ? Run(type, request)
                : RestoringInput(() => Run(type, request));
            if (Known.Learned.Count > 0) reply["learned"] = new Dictionary<string, object>(Known.Learned);
            return reply;
        }

        static T RestoringInput<T>(Func<T> action)
        {
            Native.Point cursor;
            var hasCursor = Native.GetCursorPos(out cursor);
            var foreground = Native.GetForegroundWindow();
            cursorMoved = false;
            try
            {
                return action();
            }
            finally
            {
                if (hasCursor && cursorMoved) Native.SetCursorPos(cursor.X, cursor.Y);
                if (foreground != IntPtr.Zero) Native.BringToFront(foreground);
            }
        }

        static Dictionary<string, object> Run(string type, Dictionary<string, object> request)
        {
            switch (type)
            {
                case "ping":
                    return new Dictionary<string, object> { { "echo", GetString(request, "echo") }, { "version", 1 } };
                case "meeting":
                    return new Dictionary<string, object> { { "meeting", MeetingState(GetBool(request, "reveal")) } };
                case "join-audio": return JoinAudio();
                case "leave-audio": return LeaveAudio();
                case "set-video":
                    return SetVideo(GetBool(request, "on"), GetString(request, "onTitle"), GetString(request, "offTitle"));
                case "video-title": return VideoTitle();
                case "set-mic":
                    return SetMic(GetBool(request, "on"), GetString(request, "onTitle"), GetString(request, "offTitle"));
                case "mic-title": return MicTitle();
                case "mute-all": return MuteAll(GetBool(request, "allowSelfUnmute"));
                case "ask-all-to-unmute": return AskAllToUnmute();
                case "participants": return Participants(GetBool(request, "peek"), GetBool(request, "reopen"));
                case "admit": return Admit(GetStrings(request, "names"));
                case "learn-hand-raised":
                    return LearnHandRaised(GetString(request, "reactButtonTitle"), GetString(request, "handRaiseTitle"));
                case "raised-hands": return RaisedHands(GetString(request, "phrase"));
                case "set-participant-mic":
                    return SetParticipantMic(GetString(request, "name"), GetBool(request, "on"), GetString(request, "micOnTitle"), GetString(request, "micOffTitle"), GetString(request, "lowerHandTitle"), GetString(request, "askToUnmuteTitle"), GetString(request, "phrase"));
                case "inspect-participant": return InspectParticipant(GetString(request, "name"));
                case "lower-participant-hand":
                    return LowerParticipantHand(GetString(request, "name"), GetString(request, "lowerHandTitle"), GetString(request, "phrase"), GetString(request, "micOnTitle"), GetString(request, "micOffTitle"), GetString(request, "askToUnmuteTitle"));
                case "share-entries": return ShareEntries();
                case "panel-entries": return PanelEntries();
                case "test-mute-all-entry": return TestMuteAllEntry(GetString(request, "title"));
                case "share-toolbar-entries": return ShareToolbarEntries();
                case "test-stop-share-entry": return TestStopShareEntry(GetString(request, "title"));
                case "start-share":
                    return StartShare(GetString(request, "windowTitle") ?? "", GetString(request, "shareButtonTitle"));
                case "stop-share": return StopShare();
                case "diagnose":
                    return new Dictionary<string, object> { { "diagnosis", Diagnose(GetBool(request, "reopenParticipants")) } };
                // What Zoom shows when no action failed, e.g. instead of the
                // meeting M3 opened.
                case "snapshot":
                    return new Dictionary<string, object> { { "snapshot", Snapshot() } };
                case "toggle-video": return ToggleVideo();
                case "toggle-mic": return ToggleMic(GetBool(request, "assumeAudioJoined"));
                case "test-share-picker":
                    return TestSharePicker(GetString(request, "windowTitle") ?? "", GetString(request, "shareButtonTitle"));
                case "window-layout": return WindowLayout();
                case "place-windows": return PlaceWindows(request);
                case "second-window-full-screen": return SecondWindowFullScreen(request);
                case "share-participants": return ShareParticipants();
                default: throw new ZoomActionError("unknown-command");
            }
        }
    }

    public static class Program
    {
        public static void Run()
        {
            // Real (physical) coordinates, so fallback clicks land on the right
            // spot on mixed-DPI multi-monitor setups.
            Native.SetProcessDpiAwarenessContext(Native.DpiAwarenessPerMonitorV2);

            var json = new JavaScriptSerializer();
            var stdout = Console.Out;
            stdout.WriteLine(json.Serialize(new Dictionary<string, object> { { "ready", true }, { "version", 1 } }));
            stdout.Flush();

            string line;
            while ((line = Console.In.ReadLine()) != null)
            {
                if (line.Trim().Length == 0) continue;
                object id = null;
                Dictionary<string, object> reply;
                // For a failure's report: how long the action ran, and which
                // windows Zoom showed as it started (see WindowsBefore).
                var watch = System.Diagnostics.Stopwatch.StartNew();
                List<object> windowsBefore = null;
                try
                {
                    var request = json.DeserializeObject(line) as Dictionary<string, object>;
                    if (request == null) throw new ZoomActionError("invalid-request");
                    request.TryGetValue("id", out id);
                    windowsBefore = Helper.WindowsBefore(request);
                    reply = Helper.Handle(request);
                    reply["ok"] = true;
                }
                catch (ZoomActionError error)
                {
                    reply = new Dictionary<string, object> { { "error", error.Message }, { "ok", false } };
                    // Only an action in Zoom that failed is worth a look at Zoom.
                    if (error.Message != "unknown-command" && error.Message != "invalid-request")
                    {
                        reply["elapsedMs"] = watch.ElapsedMilliseconds;
                        var snapshot = Helper.Snapshot(windowsBefore);
                        if (error.Seen != null)
                            foreach (var entry in error.Seen) snapshot[entry.Key] = entry.Value;
                        reply["snapshot"] = snapshot;
                    }
                }
                catch (ArgumentException)
                {
                    reply = new Dictionary<string, object> { { "error", "invalid-request" }, { "ok", false } };
                }
                catch (Exception error)
                {
                    Console.Error.WriteLine("Zoom helper error: " + error);
                    reply = new Dictionary<string, object>
                    {
                        { "detail", Helper.UnexpectedDetail(error) },
                        { "elapsedMs", watch.ElapsedMilliseconds },
                        { "error", Helper.UnexpectedError(error) },
                        { "ok", false },
                        { "snapshot", Helper.Snapshot(windowsBefore) },
                    };
                }
                reply["id"] = id;
                stdout.WriteLine(json.Serialize(reply));
                stdout.Flush();
            }
        }
    }
}
