# Spike: records what a GitHub-hosted Windows runner offers the live Zoom
# tests (test/zoom-live): the desktop session, screens, sound and camera
# devices, the installed Zoom, visible windows (optionally Zoom's UI
# Automation tree) and a screenshot. Writes <Label>.json and <Label>.png to
# OutDir and prints the JSON.
#
# Known secret values (meeting ID, passcode, host key, from the environment)
# are blanked out of everything written, as is the meeting ID in Zoom's own
# spaced-out form. Screenshots can't be scrubbed: -NoScreenshot skips them.

param(
  [Parameter(Mandatory = $true)][string]$Label,
  [string]$OutDir = (Join-Path $env:RUNNER_TEMP 'zoom-ci'),
  [switch]$DumpZoom,
  [switch]$NoScreenshot
)

$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $OutDir | Out-Null
Add-Type -AssemblyName System.Windows.Forms, System.Drawing

Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

public static class M3CiProbe
{
    public delegate bool EnumProc(IntPtr hwnd, IntPtr lParam);

    [StructLayout(LayoutKind.Sequential)]
    public struct RECT { public int Left, Top, Right, Bottom; }

    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc proc, IntPtr lParam);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr hwnd, StringBuilder text, int max);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr hwnd, StringBuilder text, int max);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr hwnd, out RECT rect);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr OpenInputDesktop(uint flags, bool inherit, uint access);
    [DllImport("user32.dll")] static extern bool CloseDesktop(IntPtr desktop);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern bool GetUserObjectInformation(IntPtr obj, int index, StringBuilder info, int length, out int needed);
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int index);

    // The desktop that receives input: "Default" on an unlocked interactive
    // session, "Winlogon" when locked, nothing in session 0.
    public static string InputDesktop()
    {
        IntPtr desktop = OpenInputDesktop(0, false, 0x0001);
        if (desktop == IntPtr.Zero) return "none (error " + Marshal.GetLastWin32Error() + ")";
        try
        {
            var name = new StringBuilder(256);
            int needed;
            return GetUserObjectInformation(desktop, 2, name, name.Capacity * 2, out needed) ? name.ToString() : "unnamed";
        }
        finally { CloseDesktop(desktop); }
    }

    public static string Describe(IntPtr hwnd)
    {
        var title = new StringBuilder(512);
        var cls = new StringBuilder(256);
        GetWindowText(hwnd, title, title.Capacity);
        GetClassName(hwnd, cls, cls.Capacity);
        RECT r;
        GetWindowRect(hwnd, out r);
        uint pid;
        GetWindowThreadProcessId(hwnd, out pid);
        return string.Format("{0}|pid {1}|{2}|{3}|{4},{5} {6}x{7}", hwnd, pid, cls, title,
            r.Left, r.Top, r.Right - r.Left, r.Bottom - r.Top);
    }

    public static List<string> VisibleWindows()
    {
        var list = new List<string>();
        EnumWindows(delegate (IntPtr hwnd, IntPtr lParam)
        {
            if (IsWindowVisible(hwnd)) list.Add(Describe(hwnd));
            return true;
        }, IntPtr.Zero);
        return list;
    }

    public static List<IntPtr> WindowsOf(int[] pids)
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

    public static string Foreground() { return Describe(GetForegroundWindow()); }

    // SM_REMOTESESSION
    public static bool RemoteSession() { return GetSystemMetrics(0x1000) != 0; }
}
'@

$secrets = @($env:ZOOM_TEST_MEETING_ID, $env:ZOOM_TEST_PASSCODE, $env:ZOOM_TEST_HOST_KEY) |
  Where-Object { $_ }

function Hide-Secrets([string]$text) {
  if (-not $text) { return $text }
  foreach ($secret in $secrets) {
    $text = $text.Replace($secret, '***')
  }
  if ($env:ZOOM_TEST_MEETING_ID) {
    # Zoom shows meeting IDs spaced out ("123 4567 8901").
    $digits = ($env:ZOOM_TEST_MEETING_ID -replace '\D', '').ToCharArray()
    if ($digits.Count -gt 0) {
      $pattern = ($digits | ForEach-Object { [regex]::Escape("$_") }) -join '[\s\- ]*'
      $text = [regex]::Replace($text, $pattern, '***')
    }
  }
  return $text
}

function Get-Safely([scriptblock]$read) {
  try { & $read } catch { "error: $($_.Exception.Message)" }
}

$session = [ordered]@{
  user = [Environment]::UserName
  userInteractive = [Environment]::UserInteractive
  sessionId = (Get-Process -Id $PID).SessionId
  inputDesktop = [M3CiProbe]::InputDesktop()
  remoteSession = [M3CiProbe]::RemoteSession()
  explorerRunning = [bool](Get-Process explorer -ErrorAction SilentlyContinue)
  foreground = Hide-Secrets ([M3CiProbe]::Foreground())
  quser = Get-Safely { (quser 2>&1 | Out-String).Trim() }
  os = Get-Safely { (Get-CimInstance Win32_OperatingSystem | ForEach-Object { "$($_.Caption) $($_.Version)" }) }
}

$screens = @([System.Windows.Forms.Screen]::AllScreens | ForEach-Object {
    "$($_.DeviceName) $($_.Bounds.Width)x$($_.Bounds.Height) at $($_.Bounds.X),$($_.Bounds.Y) primary=$($_.Primary)"
  })
$graphics = [System.Drawing.Graphics]::FromHwnd([IntPtr]::Zero)
$display = [ordered]@{
  screens = $screens
  dpi = "$($graphics.DpiX)"
  adapters = Get-Safely { @(Get-CimInstance Win32_VideoController | ForEach-Object { "$($_.Name) $($_.CurrentHorizontalResolution)x$($_.CurrentVerticalResolution)" }) }
}
$graphics.Dispose()

$audio = [ordered]@{
  services = @(Get-Service Audiosrv, AudioEndpointBuilder -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Name) $($_.Status) $($_.StartType)" })
  endpoints = Get-Safely { @(Get-PnpDevice -Class AudioEndpoint -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Status) $($_.FriendlyName)" }) }
  media = Get-Safely { @(Get-PnpDevice -Class MEDIA -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Status) $($_.FriendlyName)" }) }
}

# DirectShow's video input device category, where virtual cameras register.
$videoInputCategory = '{860BB310-5D01-11d0-BD3B-00A0C911CE86}'
$cameras = [ordered]@{
  directShow = @(
    "HKLM:\SOFTWARE\Classes\CLSID\$videoInputCategory\Instance",
    "HKLM:\SOFTWARE\WOW6432Node\Classes\CLSID\$videoInputCategory\Instance"
  ) | ForEach-Object {
    $root = $_
    Get-ChildItem $root -ErrorAction SilentlyContinue | ForEach-Object {
      "$(Split-Path $root -Parent | Split-Path -Leaf): $((Get-ItemProperty $_.PSPath).FriendlyName)"
    }
  }
  pnp = Get-Safely { @(Get-PnpDevice -Class Camera, Image -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Status) $($_.FriendlyName)" }) }
}

$zoomExes = @(
  (Join-Path $env:APPDATA 'Zoom\bin\Zoom.exe'),
  (Join-Path $env:ProgramFiles 'Zoom\bin\Zoom.exe'),
  (Join-Path ${env:ProgramFiles(x86)} 'Zoom\bin\Zoom.exe')
) | Where-Object { Test-Path $_ }
$zoomProcesses = @(Get-Process Zoom -ErrorAction SilentlyContinue)
$zoom = [ordered]@{
  installed = @($zoomExes | ForEach-Object { "$_ $((Get-Item $_).VersionInfo.FileVersion)" })
  processes = @($zoomProcesses | ForEach-Object { "pid $($_.Id) session $($_.SessionId)" })
  protocolHandler = Get-Safely { (Get-ItemProperty 'Registry::HKEY_CLASSES_ROOT\zoommtg\shell\open\command' -ErrorAction Stop).'(default)' }
}

$report = [ordered]@{
  label = $Label
  time = (Get-Date).ToString('o')
  session = $session
  display = $display
  audio = $audio
  cameras = $cameras
  zoom = $zoom
  windows = @([M3CiProbe]::VisibleWindows() | ForEach-Object { Hide-Secrets $_ })
}

if ($DumpZoom -and $zoomProcesses.Count -gt 0) {
  # Zoom's UI Automation tree, through the interop assembly the Zoom helper
  # generated (run helper-requests.ps1 first).
  $interop = Get-ChildItem (Join-Path $env:RUNNER_TEMP 'zoom-helper-cache') -Recurse -Filter 'Interop.UIAutomationClient.dll' -ErrorAction SilentlyContinue |
    Select-Object -First 1
  if (-not $interop) {
    $report.zoomTree = 'no interop assembly (run helper-requests.ps1 first)'
  } else {
    Add-Type -Path $interop.FullName
    Add-Type -ReferencedAssemblies $interop.FullName -TypeDefinition @'
using System;
using System.Collections.Generic;
using Interop.UIAutomationClient;

public static class M3CiUia
{
    public static List<string> Dump(IntPtr hwnd, int max)
    {
        var automation = new CUIAutomation8();
        var lines = new List<string>();
        var root = automation.ElementFromHandle(hwnd);
        var all = root.FindAll(TreeScope.TreeScope_Subtree, automation.CreateTrueCondition());
        for (int i = 0; i < all.Length && i < max; i++)
        {
            var e = all.GetElement(i);
            var r = e.CurrentBoundingRectangle;
            lines.Add(string.Format("{0}|{1}|{2}|{3},{4} {5}x{6}|enabled={7}",
                e.CurrentControlType, e.CurrentClassName, e.CurrentName,
                r.left, r.top, r.right - r.left, r.bottom - r.top, e.CurrentIsEnabled));
        }
        return lines;
    }
}
'@
    $tree = [ordered]@{}
    foreach ($hwnd in [M3CiProbe]::WindowsOf([int[]]($zoomProcesses | ForEach-Object { $_.Id }))) {
      $key = Hide-Secrets ([M3CiProbe]::Describe($hwnd))
      $tree[$key] = Get-Safely { @([M3CiUia]::Dump($hwnd, 400) | ForEach-Object { Hide-Secrets $_ }) }
    }
    $report.zoomTree = $tree
  }
}

if (-not $NoScreenshot) {
  $bounds = [System.Windows.Forms.SystemInformation]::VirtualScreen
  $bitmap = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height
  $canvas = [System.Drawing.Graphics]::FromImage($bitmap)
  try {
    $canvas.CopyFromScreen($bounds.Left, $bounds.Top, 0, 0, $bitmap.Size)
    $bitmap.Save((Join-Path $OutDir "$Label.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $report.screenshot = "$Label.png $($bounds.Width)x$($bounds.Height)"
  } catch {
    $report.screenshot = "failed: $($_.Exception.Message)"
  } finally {
    $canvas.Dispose()
    $bitmap.Dispose()
  }
}

$json = $report | ConvertTo-Json -Depth 6
[IO.File]::WriteAllText((Join-Path $OutDir "$Label.json"), $json, (New-Object System.Text.UTF8Encoding $false))
$json
