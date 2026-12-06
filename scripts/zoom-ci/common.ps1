# Shared by the scripts of the daily Zoom compatibility check
# (.github/workflows/zoom-compat.yml). Dot-source it: . "$PSScriptRoot\common.ps1"

# Everything the scripts write that may show the test meeting goes here, and
# is encrypted before upload. Only the scrubbed summary is uploaded in clear.
$ZoomCiPrivateDir = Join-Path $env:RUNNER_TEMP 'zoom-ci\private'
# Where M³'s Zoom helper keeps the UI Automation interop assembly it builds.
# zoom-act.ps1 and probe.ps1 load it from there.
$ZoomHelperCacheDir = Join-Path $env:RUNNER_TEMP 'zoom-helper-cache'

$ZoomCiSecrets = @($env:ZOOM_TEST_MEETING_ID, $env:ZOOM_TEST_PASSCODE, $env:ZOOM_TEST_HOST_KEY) |
  Where-Object { $_ }

# Blanks the meeting ID, passcode and host key out of text, and the meeting
# ID as Zoom spaces it out too ("123 4567 8901").
function Hide-Secrets([string]$text) {
  if (-not $text) { return $text }
  foreach ($secret in $ZoomCiSecrets) { $text = $text.Replace($secret, '***') }
  if ($env:ZOOM_TEST_MEETING_ID) {
    $digits = ($env:ZOOM_TEST_MEETING_ID -replace '\D', '').ToCharArray()
    $pattern = ($digits | ForEach-Object { [regex]::Escape("$_") }) -join '[\s\-]*'
    $text = [regex]::Replace($text, $pattern, '***')
  }
  return $text
}

function Get-ZoomInterop {
  Get-ChildItem $ZoomHelperCacheDir -Recurse -Filter 'Interop.UIAutomationClient.dll' -ErrorAction SilentlyContinue |
    Select-Object -First 1
}

function Write-Utf8File([string]$path, [string]$text) {
  [IO.File]::WriteAllText($path, $text, (New-Object System.Text.UTF8Encoding $false))
}
