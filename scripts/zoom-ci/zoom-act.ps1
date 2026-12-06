# Drives Zoom through what the live tests (test/zoom-live) take for granted on
# a developer's computer, for the daily Zoom compatibility check
# (.github/workflows/zoom-compat.yml): starting Zoom, joining the test meeting
# (as a guest: the runner never signs in) and getting host rights with the
# host key ("Claim host"). Everything it sees and does is logged, with the
# meeting ID, passcode and host key blanked out. Needs the UI Automation
# interop assembly M³'s Zoom helper builds: run helper-requests.ps1 first.
#
#   -Action start  starts Zoom and waits for its first window
#   -Action join   opens zoommtg://, presses "Join" on any pre-join dialog,
#                  until the meeting window is up
#   -Action claim  presses "Claim host" (the participants panel must be
#                  open), enters the host key and checks Zoom lists this
#                  computer as the host, or waits for Zoom to hand host over;
#                  then waits for anyone an earlier run left behind to go
#   -Action leave  ends the meeting for everyone
#   -Action dump   lists the named controls of every visible Zoom window
#
# The control names are those of Zoom in English, the runner's language.

param(
  [Parameter(Mandatory = $true)][ValidateSet('start', 'join', 'claim', 'leave', 'dump')][string]$Action,
  [string]$Name = 'M3 CI Host',
  [int]$TimeoutSeconds = 120
)

$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\common.ps1"
Add-Type -AssemblyName System.Windows.Forms

$interop = Get-ZoomInterop
if (-not $interop) { throw 'No UI Automation interop assembly: run helper-requests.ps1 first' }
Add-Type -Path $interop.FullName
Add-Type -ReferencedAssemblies $interop.FullName, 'System.Windows.Forms', 'System.Drawing' -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using Interop.UIAutomationClient;

public static class M3CiAct
{
    delegate bool EnumProc(IntPtr hwnd, IntPtr lParam);
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc proc, IntPtr lParam);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr hwnd, StringBuilder text, int max);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr hwnd, StringBuilder text, int max);
    [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] static extern bool PostMessage(IntPtr hwnd, uint msg, IntPtr wParam, IntPtr lParam);
    [DllImport("user32.dll")] static extern void mouse_event(uint flags, uint dx, uint dy, uint data, UIntPtr extra);

    static readonly CUIAutomation8 Automation = new CUIAutomation8();

    public static List<IntPtr> ZoomWindows(int[] pids)
    {
        var wanted = new HashSet<uint>();
        foreach (var pid in pids) wanted.Add((uint)pid);
        var list = new List<IntPtr>();
        EnumWindows(delegate (IntPtr hwnd, IntPtr lParam)
        {
            uint pid;
            GetWindowThreadProcessId(hwnd, out pid);
            if (wanted.Contains(pid) && IsWindowVisible(hwnd)) list.Add(hwnd);
            return true;
        }, IntPtr.Zero);
        return list;
    }

    public static string ClassOf(IntPtr hwnd)
    {
        var cls = new StringBuilder(256);
        GetClassName(hwnd, cls, cls.Capacity);
        return cls.ToString();
    }

    public static string TitleOf(IntPtr hwnd)
    {
        var title = new StringBuilder(512);
        GetWindowText(hwnd, title, title.Capacity);
        return title.ToString();
    }

    public static IUIAutomationElementArray All(IntPtr hwnd)
    {
        return Automation.ElementFromHandle(hwnd).FindAll(TreeScope.TreeScope_Subtree, Automation.CreateTrueCondition());
    }

    // Named controls only (and every Edit), type|class|name.
    public static List<string> Controls(IntPtr hwnd)
    {
        var lines = new List<string>();
        var all = All(hwnd);
        for (int i = 0; i < all.Length && lines.Count < 300; i++)
        {
            var e = all.GetElement(i);
            var name = e.CurrentName;
            if (string.IsNullOrEmpty(name) && e.CurrentControlType != 50004) continue;
            lines.Add(e.CurrentControlType + "|" + e.CurrentClassName + "|" + name + (e.CurrentIsEnabled == 0 ? "|disabled" : ""));
        }
        return lines;
    }

    // PowerShell can't hand a UI Automation element back to C# (it only
    // sees a __ComObject), so finding and acting happen in one call.
    static IUIAutomationElement Find(IntPtr hwnd, string pattern, int controlType)
    {
        var regex = new Regex(pattern, RegexOptions.IgnoreCase);
        var all = All(hwnd);
        for (int i = 0; i < all.Length; i++)
        {
            var e = all.GetElement(i);
            if (controlType != 0 && e.CurrentControlType != controlType) continue;
            if (pattern.Length == 0 || regex.IsMatch(e.CurrentName ?? "")) return e;
        }
        return null;
    }

    public static bool Has(IntPtr hwnd, string pattern, int controlType)
    {
        return Find(hwnd, pattern, controlType) != null;
    }

    // The name of the first matching control, or null.
    public static string NameOf(IntPtr hwnd, string pattern, int controlType)
    {
        var e = Find(hwnd, pattern, controlType);
        return e == null ? null : e.CurrentName;
    }

    // As the window's close button does: Zoom asks what to do.
    public static void Close(IntPtr hwnd)
    {
        PostMessage(hwnd, 0x0010, IntPtr.Zero, IntPtr.Zero);
    }

    // "<name>: <how>", or null when there's no such control.
    public static string PressFirst(IntPtr hwnd, string pattern, int controlType)
    {
        var e = Find(hwnd, pattern, controlType);
        return e == null ? null : e.CurrentName + ": " + Press(e);
    }

    // Types into the window's first Edit with real key presses (as a user
    // would, so Zoom's own input handling runs). False without an Edit.
    public static bool KeysIntoFirstEdit(IntPtr hwnd, string text)
    {
        var e = Find(hwnd, "", 50004);
        if (e == null) return false;
        e.SetFocus();
        System.Windows.Forms.SendKeys.SendWait(text);
        return true;
    }

    static string Press(IUIAutomationElement e)
    {
        try
        {
            var invoke = e.GetCurrentPattern(10000) as IUIAutomationInvokePattern;
            if (invoke != null) { invoke.Invoke(); return "invoke"; }
        }
        catch (COMException) { }
        try
        {
            var legacy = e.GetCurrentPattern(10018) as IUIAutomationLegacyIAccessiblePattern;
            if (legacy != null) { legacy.DoDefaultAction(); return "default-action"; }
        }
        catch (COMException) { }
        var r = e.CurrentBoundingRectangle;
        SetCursorPos((r.left + r.right) / 2, (r.top + r.bottom) / 2);
        mouse_event(0x0002, 0, 0, 0, UIntPtr.Zero);
        mouse_event(0x0004, 0, 0, 0, UIntPtr.Zero);
        return "click";
    }
}
'@

function Get-ZoomPids { @(Get-Process Zoom -ErrorAction SilentlyContinue | ForEach-Object { $_.Id }) }

function Get-ZoomWindows {
  $pids = Get-ZoomPids
  if ($pids.Count -eq 0) { return @() }
  return @([M3CiAct]::ZoomWindows([int[]]$pids))
}

function Write-Windows([string]$when) {
  "--- Zoom windows $when"
  foreach ($hwnd in Get-ZoomWindows) {
    "[$([M3CiAct]::ClassOf($hwnd))] $(Hide-Secrets ([M3CiAct]::TitleOf($hwnd)))"
    try {
      [M3CiAct]::Controls($hwnd) | ForEach-Object { "    $(Hide-Secrets $_)" }
    } catch {
      "    (unreadable: $($_.Exception.Message))"
    }
  }
}

# The meeting window (main or Dual window's second): see ZoomHelper.cs.
function Test-InMeeting {
  foreach ($hwnd in Get-ZoomWindows) {
    if ([M3CiAct]::ClassOf($hwnd) -eq 'ConfMultiTabContentWndClass') { return $true }
  }
  return $false
}

function Invoke-Join {
  $query = "action=join&confno=$($env:ZOOM_TEST_MEETING_ID)&uname=$([uri]::EscapeDataString($Name))"
  if ($env:ZOOM_TEST_PASSCODE) { $query += "&pwd=$([uri]::EscapeDataString($env:ZOOM_TEST_PASSCODE))" }
  'Opening zoommtg://zoom.us/join (meeting, passcode and name in the query)'
  Start-Process "zoommtg://zoom.us/join?$query"
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  $lastPressed = $null
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 5
    if (Test-InMeeting) {
      Write-Windows 'in the meeting'
      'JOINED'
      return
    }
    Write-Windows "at $([int]($deadline - (Get-Date)).TotalSeconds) s left"
    # Pre-join dialogs (name, video preview): press their Join button.
    foreach ($hwnd in Get-ZoomWindows) {
      if ($lastPressed -eq "$hwnd") { continue }
      $pressed = [M3CiAct]::PressFirst($hwnd, '^Join( without video| with video| meeting)?$', 50000)
      if ($pressed) {
        "Pressed in [$([M3CiAct]::ClassOf($hwnd))]: $pressed"
        $lastPressed = "$hwnd"
        break
      }
    }
  }
  Write-Windows 'at the timeout'
  throw "Not in the meeting after $TimeoutSeconds s"
}

function Get-ZoomWindowOfClass([string]$class) {
  Get-ZoomWindows | Where-Object { [M3CiAct]::ClassOf($_) -eq $class } | Select-Object -First 1
}

function Invoke-Start {
  $zoom = Join-Path $env:ProgramFiles 'Zoom\bin\Zoom.exe'
  if (-not (Test-Path $zoom)) { throw "No Zoom at $zoom" }
  Start-Process $zoom
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-ZoomWindows).Count -eq 0 -and (Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 2
  }
  if ((Get-ZoomWindows).Count -eq 0) { throw "No Zoom window after $TimeoutSeconds s" }
  # Its home window fills in after it shows.
  Start-Sleep -Seconds 10
  Write-Windows 'after starting'
  'STARTED'
}

# This computer's row in the participants panel: "M3 CI Host, (Host, me),
# Computer audio unmuted,Video on".
function Test-IsHost {
  $meeting = Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass'
  return $meeting -and [M3CiAct]::Has($meeting, '\((Co-)?Host, me\)', 0)
}

function Wait-ZoomWindowOfClass([string]$class, [datetime]$deadline) {
  while ((Get-Date) -lt $deadline) {
    $window = Get-ZoomWindowOfClass $class
    if ($window) { return $window }
    Start-Sleep -Milliseconds 500
  }
}

# 1. "Claim host" at the bottom of the participants panel (open it first,
#    e.g. with the helper's "participants" request). Zoom only offers it
#    while nobody else is host. A participant an earlier run left behind
#    (its runner gone before it could leave) can hold host for minutes,
#    until Zoom drops it and hands host to this computer: then it returns
#    without pressing anything.
function Invoke-ClaimHostButton([datetime]$deadline) {
  $otherHost = $null
  while ((Get-Date) -lt $deadline) {
    if (Test-IsHost) { return }
    $meeting = Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass'
    if (-not $meeting) {
      Start-Sleep -Seconds 2
      continue
    }
    $pressed = [M3CiAct]::PressFirst($meeting, '^Claim host$', 50000)
    if ($pressed) {
      "Pressed in the meeting window: $pressed"
      return
    }
    $holder = [M3CiAct]::NameOf($meeting, ', \((Co-)?Host\),', 0)
    if ($holder -and $holder -ne $otherHost) {
      "Someone else is host, waiting for Zoom to drop them: $(Hide-Secrets $holder)"
      $otherHost = $holder
    }
    Start-Sleep -Seconds 2
  }
  Write-Windows 'at the timeout'
  throw 'No "Claim host" button in the meeting window'
}

# 2. Its dialog (run 3): "Enter the host key to claim host role", one Edit,
#    "Sign in to claim host" and Close; no submit button before typing.
#    Only this dialog gets the key, never the panel's search box.
# 3. Its button if typing showed one, Enter otherwise.
function Send-HostKey($dialog) {
  if (-not [M3CiAct]::KeysIntoFirstEdit($dialog, $env:ZOOM_TEST_HOST_KEY)) {
    Write-Windows 'without a key field'
    throw 'The Claim host dialog has no key field'
  }
  'Typed the host key'
  Start-Sleep -Milliseconds 800
  Write-Windows 'with the key typed'

  $submitted = [M3CiAct]::PressFirst($dialog, '^(Claim host|Claim|OK|Confirm|Submit)$', 50000)
  if ($submitted) {
    "Pressed in the dialog: $submitted"
    return
  }
  [System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
  'Pressed Enter in the dialog'
}

function Invoke-Claim {
  if (-not $env:ZOOM_TEST_HOST_KEY) { throw 'ZOOM_TEST_HOST_KEY is not set' }
  if (Test-IsHost) {
    Write-Windows 'already host'
    'ALREADY HOST'
    return
  }
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

  Invoke-ClaimHostButton $deadline
  if (Test-IsHost) {
    Write-Windows 'host handed over'
    'HANDED OVER'
    return
  }

  $dialog = Wait-ZoomWindowOfClass 'zClaimHostWndClass' $deadline
  if (-not $dialog) {
    Write-Windows 'at the timeout'
    throw 'The Claim host dialog did not open'
  }
  Send-HostKey $dialog
  Wait-Claimed
}

# 4. Done once the dialog has closed and Zoom lists this computer as host.
function Wait-Claimed {
  $closeBy = (Get-Date).AddSeconds(10)
  while ((Get-ZoomWindowOfClass 'zClaimHostWndClass') -and (Get-Date) -lt $closeBy) {
    Start-Sleep -Milliseconds 500
  }
  if (Get-ZoomWindowOfClass 'zClaimHostWndClass') {
    Write-Windows 'with the dialog still open'
    throw 'The Claim host dialog is still open (wrong host key?)'
  }
  $hostBy = (Get-Date).AddSeconds(15)
  while (-not (Test-IsHost) -and (Get-Date) -lt $hostBy) {
    Start-Sleep -Seconds 1
  }
  Write-Windows 'after claiming'
  if (-not (Test-IsHost)) { throw 'Claimed host, but the participants panel does not list this computer as host' }
  'CLAIMED'
}

# The tests count who is in the meeting: participants an earlier run left
# behind must be gone first. Zoom drops them within a few minutes.
function Wait-Alone([int]$seconds) {
  $deadline = (Get-Date).AddSeconds($seconds)
  while ((Get-Date) -lt $deadline) {
    $meeting = Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass'
    if ($meeting -and [M3CiAct]::Has($meeting, '^Participants \(1\)$', 0)) {
      'ALONE'
      return
    }
    Start-Sleep -Seconds 3
  }
  Write-Windows 'not alone'
  "::warning::Others are still in the test meeting after $seconds s (left behind by an earlier run?): the tests that count participants may fail."
}

# Ends the meeting for everyone, so nobody this run joined (its browser
# participants included) stays behind, holding host, for the next run.
function Invoke-Leave {
  $meeting = Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass'
  if (-not $meeting) {
    'NOT IN A MEETING'
    return
  }
  [M3CiAct]::Close($meeting)
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  $pressed = $null
  while (-not $pressed -and (Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 1
    foreach ($hwnd in Get-ZoomWindows) {
      $pressed = [M3CiAct]::PressFirst($hwnd, '^End meeting for all$', 50000)
      if ($pressed) { break }
    }
  }
  if (-not $pressed) {
    Write-Windows 'without an "End meeting for all" button'
    throw 'Zoom offered no "End meeting for all" after closing the meeting window'
  }
  "Pressed: $pressed"
  while ((Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass') -and (Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 1
  }
  if (Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass') {
    Write-Windows 'still in the meeting'
    throw 'Still in the meeting after "End meeting for all"'
  }
  'ENDED'
}

switch ($Action) {
  'start' { Invoke-Start }
  'join' { Invoke-Join }
  'claim' {
    Invoke-Claim
    Wait-Alone $TimeoutSeconds
  }
  'leave' { Invoke-Leave }
  'dump' { Write-Windows 'now' }
}
