# Spike: drives Zoom through what the live tests take for granted on a
# developer's computer: joining the test meeting (as a guest, the runner never
# signs in) and getting host rights with the host key ("Claim Host").
# Everything it sees and does is logged, with the meeting ID, passcode and
# host key blanked out.
#
#   -Action join   opens zoommtg://, presses "Join" on any pre-join dialog,
#                  until the meeting window is up
#   -Action claim  finds "Claim Host" (participants panel), enters the host key
#   -Action dump   lists the named controls of every visible Zoom window

param(
  [Parameter(Mandatory = $true)][ValidateSet('join', 'claim', 'dump')][string]$Action,
  [string]$Name = 'M3 CI Host',
  [int]$TimeoutSeconds = 120
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms

$secrets = @($env:ZOOM_TEST_MEETING_ID, $env:ZOOM_TEST_PASSCODE, $env:ZOOM_TEST_HOST_KEY) |
  Where-Object { $_ }
function Hide-Secrets([string]$text) {
  if (-not $text) { return $text }
  foreach ($secret in $secrets) { $text = $text.Replace($secret, '***') }
  if ($env:ZOOM_TEST_MEETING_ID) {
    $digits = ($env:ZOOM_TEST_MEETING_ID -replace '\D', '').ToCharArray()
    $pattern = ($digits | ForEach-Object { [regex]::Escape("$_") }) -join '[\s\- ]*'
    $text = [regex]::Replace($text, $pattern, '***')
  }
  return $text
}

$interop = Get-ChildItem (Join-Path $env:RUNNER_TEMP 'zoom-helper-cache') -Recurse -Filter 'Interop.UIAutomationClient.dll' |
  Select-Object -First 1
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

function Invoke-Claim {
  if (-not $env:ZOOM_TEST_HOST_KEY) { throw 'ZOOM_TEST_HOST_KEY is not set' }
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

  # 1. "Claim host" at the bottom of the participants panel (open it first,
  #    e.g. with the helper's "participants" request).
  $pressed = $null
  while (-not $pressed -and (Get-Date) -lt $deadline) {
    $meeting = Get-ZoomWindowOfClass 'ConfMultiTabContentWndClass'
    if ($meeting) { $pressed = [M3CiAct]::PressFirst($meeting, '^Claim host$', 50000) }
    if (-not $pressed) { Start-Sleep -Seconds 1 }
  }
  if (-not $pressed) {
    Write-Windows 'at the timeout'
    throw 'No "Claim host" button in the meeting window'
  }
  "Pressed in the meeting window: $pressed"

  # 2. Its dialog (run 3): "Enter the host key to claim host role", one Edit,
  #    "Sign in to claim host" and Close; no submit button before typing.
  #    Only this dialog gets the key, never the panel's search box.
  $dialog = $null
  while (-not $dialog -and (Get-Date) -lt $deadline) {
    $dialog = Get-ZoomWindowOfClass 'zClaimHostWndClass'
    if (-not $dialog) { Start-Sleep -Milliseconds 500 }
  }
  if (-not $dialog) {
    Write-Windows 'at the timeout'
    throw 'The Claim host dialog did not open'
  }
  if (-not [M3CiAct]::KeysIntoFirstEdit($dialog, $env:ZOOM_TEST_HOST_KEY)) {
    Write-Windows 'without a key field'
    throw 'The Claim host dialog has no key field'
  }
  'Typed the host key'
  Start-Sleep -Milliseconds 800
  Write-Windows 'with the key typed'

  # 3. Its button if typing showed one, Enter otherwise.
  $submitted = [M3CiAct]::PressFirst($dialog, '^(Claim host|Claim|OK|Confirm|Submit)$', 50000)
  if ($submitted) {
    "Pressed in the dialog: $submitted"
  } else {
    [System.Windows.Forms.SendKeys]::SendWait('{ENTER}')
    'Pressed Enter in the dialog'
  }

  # 4. Done once the dialog has closed.
  $closeBy = (Get-Date).AddSeconds(10)
  while ((Get-ZoomWindowOfClass 'zClaimHostWndClass') -and (Get-Date) -lt $closeBy) {
    Start-Sleep -Milliseconds 500
  }
  Write-Windows 'after claiming'
  if (Get-ZoomWindowOfClass 'zClaimHostWndClass') { throw 'The Claim host dialog is still open' }
  'CLAIMED'
}

switch ($Action) {
  'join' { Invoke-Join }
  'claim' { Invoke-Claim }
  'dump' { Write-Windows 'now' }
}
