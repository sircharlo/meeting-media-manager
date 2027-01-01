# Captures the yeartext as JW Library's media window shows it at 1280x720, in
# each language of languages.json, to <Out>\<code>.png.
#
# For a throwaway Windows machine only (GitHub's runners): it installs the app
# and goes through its first start, accepting its terms of use. It uses the app
# as a person would: what it can't find on the screen, it reports.
#
# <Out> and <Private> hold what the app shows, which isn't ours to publish:
# they only leave the machine encrypted.

param(
  [Parameter(Mandatory)] [string] $Out,
  [Parameter(Mandatory)] [string] $Private
)

$ErrorActionPreference = 'Stop'
if ($env:CI -ne 'true') { throw 'Only for a throwaway machine: see above.' }
$Languages = Get-Content -Raw -Encoding utf8 "$PSScriptRoot\languages.json" | ConvertFrom-Json
New-Item -ItemType Directory -Force $Out, $Private | Out-Null

Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, System.Windows.Forms, System.Drawing
Add-Type @'
using System; using System.Runtime.InteropServices;
public static class Win {
  [StructLayout(LayoutKind.Sequential)] public struct Rect { public int Left, Top, Right, Bottom; }
  [StructLayout(LayoutKind.Sequential)] public struct Point { public int X, Y; }
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint flags, int x, int y, int data, IntPtr extra);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr window);
  [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr window, out Rect rect);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr window, out Rect rect);
  [DllImport("user32.dll")] public static extern bool ClientToScreen(IntPtr window, ref Point point);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr window, IntPtr after, int x, int y, int width, int height, uint flags);
}
'@
[void][Win]::SetProcessDPIAware()

$Element = [System.Windows.Automation.AutomationElement]
$Scope = [System.Windows.Automation.TreeScope]
$Everything = [System.Windows.Automation.Condition]::TrueCondition
$TopMost = [IntPtr](-1); $NotTopMost = [IntPtr](-2)
$NoSize = 0x0001; $Show = 0x0040

function Get-AppWindow {
  $ids = @((Get-Process jw-library -ErrorAction Ignore).Id)
  @($Element::RootElement.FindAll($Scope::Children, $Everything) |
      Where-Object { $ids -contains $_.Current.ProcessId -and $_.Current.BoundingRectangle.Width -gt 100 })
}

function Get-Main { Get-AppWindow | Where-Object { [IntPtr]$_.Current.NativeWindowHandle -eq $script:Main } | Select-Object -First 1 }

function Get-Inside($Parent) { @($Parent.FindAll($Scope::Descendants, $Everything)) }

function Get-Kind($Item) { $Item.Current.ControlType.ProgrammaticName -replace '^ControlType\.', '' }

function Save-Screen($Name) {
  $area = [System.Windows.Forms.SystemInformation]::VirtualScreen
  Save-Area $area.X $area.Y $area.Width $area.Height "$Private\$Name.png"
}

function Save-Area($X, $Y, $Width, $Height, $Path) {
  $picture = New-Object System.Drawing.Bitmap $Width, $Height
  [System.Drawing.Graphics]::FromImage($picture).CopyFromScreen($X, $Y, 0, 0, $picture.Size)
  $picture.Save($Path); $picture.Dispose()
}

# The first item for which the test is true, or an error naming what's missing.
function Wait-Item($What, [scriptblock] $Test, $Seconds = 15) {
  $end = (Get-Date).AddSeconds($Seconds)
  do {
    $main = Get-Main
    if ($main) {
      foreach ($item in Get-Inside $main) {
        try { if (-not $item.Current.BoundingRectangle.IsEmpty -and (& $Test $item)) { return $item } }
        # Gone in the meantime, unless it's the test that can't run.
        catch { if ($_.Exception -is [System.Management.Automation.CommandNotFoundException]) { throw } }
      }
    }
    Start-Sleep -Milliseconds 400
  } while ((Get-Date) -lt $end)
  Save-Screen "not-found-$($What -replace '\W+', '-')"
  throw "Not found in JW Library: $What"
}

function Wait-Button($Name) { Wait-Item "the button $Name" { param($i) (Get-Kind $i) -eq 'Button' -and $i.Current.IsEnabled -and $i.Current.Name -like "$Name*" } }

function Invoke-Click($Item) {
  $r = $Item.Current.BoundingRectangle
  [void][Win]::SetCursorPos([int]($r.X + $r.Width / 2), [int]($r.Y + $r.Height / 2))
  Start-Sleep -Milliseconds 200
  [Win]::mouse_event(2, 0, 0, 0, [IntPtr]::Zero)
  [Win]::mouse_event(4, 0, 0, 0, [IntPtr]::Zero)
  Start-Sleep -Milliseconds 1500
}

function Get-Client($Window) {
  $rect = New-Object Win+Rect; $corner = New-Object Win+Point
  [void][Win]::GetClientRect($Window, [ref]$rect); [void][Win]::ClientToScreen($Window, [ref]$corner)
  [pscustomobject]@{ Height = $rect.Bottom; Width = $rect.Right; X = $corner.X; Y = $corner.Y }
}

# Gives the window's content this size, whatever its frame takes.
function Set-ContentSize($Window, $Width, $Height) {
  foreach ($try in 1..4) {
    $client = Get-Client $Window
    if ($client.Width -eq $Width -and $client.Height -eq $Height) { return }
    $rect = New-Object Win+Rect; [void][Win]::GetWindowRect($Window, [ref]$rect)
    [void][Win]::SetWindowPos($Window, $TopMost, 300, 60, $rect.Right - $rect.Left + $Width - $client.Width, $rect.Bottom - $rect.Top + $Height - $client.Height, $Show)
    Start-Sleep 1
  }
  throw "JW Library's media window couldn't be made ${Width}x$Height"
}

function Start-Library {
  # Large enough for the media window, and the same every time.
  Set-DisplayResolution -Width 1920 -Height 1080 -Force | Out-Null
  # Microsoft Store: JW Library.
  winget install --source msstore --id 9WZDNCRFJ3B4 --accept-package-agreements --accept-source-agreements --disable-interactivity | Out-Null
  $package = Get-AppxPackage '*WatchtowerBibleandTractSo*' | Select-Object -First 1
  if (-not $package) { throw "JW Library couldn't be installed (winget: $LASTEXITCODE)" }
  $app = (Get-AppxPackageManifest $package).Package.Applications.Application.Id | Select-Object -First 1
  Start-Process "shell:AppsFolder\$($package.PackageFamilyName)!$app"
  $end = (Get-Date).AddSeconds(60)
  do { Start-Sleep 1; $first = Get-AppWindow | Select-Object -First 1 } while (-not $first -and (Get-Date) -lt $end)
  if (-not $first) { throw "JW Library didn't open" }
  $script:Main = [IntPtr]$first.Current.NativeWindowHandle
  [void][Win]::SetWindowPos($Main, $NotTopMost, 20, 20, 1300, 950, $Show)
  "$($package.Version)"
}

function Complete-FirstStart {
  Invoke-Click (Wait-Item 'the language English' { param($i) (Get-Kind $i) -eq 'ListItem' -and $i.Current.Name -like 'English*' } 40)
  Invoke-Click (Wait-Button 'Continue')
  # The terms of use: accepted by the maintainer for this check.
  Invoke-Click (Wait-Button 'Scroll to Bottom')
  Invoke-Click (Wait-Button 'Accept')
  # Optional data about how the app is used.
  Invoke-Click (Wait-Button 'Decline')
  Invoke-Click (Wait-Button 'Continue')
}

function Open-MediaWindow {
  Invoke-Click (Wait-Button 'Settings')
  Invoke-Click (Wait-Button 'Play Media on Second Display')
  Invoke-Click (Wait-Button 'Display Yeartext')
  $end = (Get-Date).AddSeconds(15)
  do { Start-Sleep 1; $window = Get-AppWindow | Where-Object { [IntPtr]$_.Current.NativeWindowHandle -ne $Main } | Select-Object -First 1 } while (-not $window -and (Get-Date) -lt $end)
  if (-not $window) { Save-Screen 'no-media-window'; throw "JW Library's media window didn't open" }
  $script:Media = [IntPtr]$window.Current.NativeWindowHandle
  Set-ContentSize $Media 1280 720
  Show-Main
  Invoke-Click (Wait-Button 'Back')
}

# The media window is above the main one while it's captured.
function Show-Main {
  [void][Win]::SetWindowPos($Media, $NotTopMost, 1330, 60, 0, 0, $NoSize)
  [void][Win]::SetForegroundWindow($Main)
  Start-Sleep -Milliseconds 800
}

# The buttons at the top of the main window, such as Languages and Settings.
function Get-BarButtons {
  $main = Get-Main
  $top = $main.Current.BoundingRectangle.Y
  @(Get-Inside $main | Where-Object {
      $r = $_.Current.BoundingRectangle
      (Get-Kind $_) -eq 'Button' -and -not $r.IsEmpty -and $r.Y -gt $top + 32 -and $r.Bottom -lt $top + 105
    })
}

# The app's own texts change with the language: once English is left, the
# button is found by its rank, and a language always by its own name.
function Open-Languages {
  if ($null -eq $script:LanguagesRank) {
    [void](Wait-Button 'Languages')
    $script:LanguagesRank = [array]::FindIndex([object[]](Get-BarButtons), [Predicate[object]] { param($b) $b.Current.Name -like 'Languages*' })
  }
  $end = (Get-Date).AddSeconds(15)
  do { Start-Sleep -Milliseconds 500; $buttons = Get-BarButtons } while ($buttons.Count -le $LanguagesRank -and (Get-Date) -lt $end)
  if ($LanguagesRank -lt 0 -or $buttons.Count -le $LanguagesRank) { throw "Not found in JW Library: the languages button ($($buttons.Count) buttons, rank $LanguagesRank)" }
  Invoke-Click $buttons[$LanguagesRank]
}

function Set-Language($Language) {
  Open-Languages
  Invoke-Click (Wait-Item 'the language search' { param($i) (Get-Kind $i) -eq 'Edit' })
  Set-Clipboard -Value $Language.vernacularName
  [System.Windows.Forms.SendKeys]::SendWait('^v'); Start-Sleep 2
  $name = $Language.vernacularName
  Invoke-Click (Wait-Item "the language $($Language.name)" { param($i) (Get-Kind $i) -eq 'ListItem' -and ($i.Current.Name.Trim() -eq $name -or $i.Current.Name.Trim().EndsWith(" $name")) })
  Start-Sleep 3
  # Shown once: that the language is the whole app's. Its button is the last.
  $tip = Get-Inside (Get-Main) | Where-Object { (Get-Kind $_) -eq 'Window' } | Select-Object -First 1
  if ($tip) { Invoke-Click (Get-Inside $tip | Where-Object { (Get-Kind $_) -eq 'Button' } | Select-Object -Last 1) }
}

function Save-Yeartext($Code) {
  [void][Win]::SetWindowPos($Media, $TopMost, 300, 60, 0, 0, $NoSize)
  [void][Win]::SetCursorPos(5, 1000)
  # Until two pictures in a row are the same (its font may still be loading),
  # and not the last language's.
  $path = "$Out\$Code.png"; $before = ''; $isDone = $false
  foreach ($try in 1..12) {
    Start-Sleep 2
    $client = Get-Client $Media
    Save-Area $client.X $client.Y $client.Width $client.Height $path
    $now = (Get-FileHash $path).Hash
    $isDone = $now -eq $before -and $now -ne $script:LastPicture
    if ($isDone) { break }
    $before = $now
  }
  Show-Main
  if (-not $isDone) {
    Move-Item $path "$Private\unchanged-$Code.png" -Force
    throw "JW Library's yeartext didn't change with the language, or kept changing"
  }
  $script:LastPicture = $now
}

$result = [ordered]@{ errors = [ordered]@{}; version = $null }
try {
  $result.version = Start-Library
  Complete-FirstStart
  Open-MediaWindow
  foreach ($language in $Languages) {
    try {
      if ($language.code -ne 'E') { Set-Language $language }
      Save-Yeartext $language.code
      "Captured $($language.name)"
    } catch {
      $result.errors[$language.code] = $_.Exception.Message
      "::warning::$($language.name): $($_.Exception.Message)"
      Save-Screen "error-$($language.code)"
      # Whatever was open may still be: closes it.
      [System.Windows.Forms.SendKeys]::SendWait('{ESC}'); Start-Sleep 1
    }
  }
} catch {
  $result.errors['all'] = $_.Exception.Message
  "::warning::$($_.Exception.Message)"
  Save-Screen 'error'
}
$result | ConvertTo-Json | Set-Content -Encoding utf8 "$Out\result.json"
