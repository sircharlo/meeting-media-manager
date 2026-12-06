# Takes a screenshot of the whole desktop every few seconds until stopped,
# for the daily Zoom compatibility check (.github/workflows/zoom-compat.yml):
# what Zoom showed when a check failed. Screenshots show the test meeting,
# so they go to the private folder, which is encrypted before upload.
#
# Usage (detached): Start-Process powershell.exe -WindowStyle Hidden
#   -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts\zoom-ci\screenshots.ps1'

param(
  [int]$IntervalSeconds = 15
)

$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\common.ps1"
Add-Type -AssemblyName System.Windows.Forms, System.Drawing

$dir = Join-Path $ZoomCiPrivateDir 'screenshots'
New-Item -ItemType Directory -Force $dir | Out-Null

while ($true) {
  $bounds = [System.Windows.Forms.SystemInformation]::VirtualScreen
  $bitmap = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height
  $canvas = [System.Drawing.Graphics]::FromImage($bitmap)
  try {
    $canvas.CopyFromScreen($bounds.Left, $bounds.Top, 0, 0, $bitmap.Size)
    $file = Join-Path $dir ((Get-Date).ToString('HHmmss') + '.png')
    $bitmap.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  } catch {
    # A locked desktop (UAC, a screen switch) fails one shot, not the loop.
    Write-Verbose "Screenshot failed: $($_.Exception.Message)"
  } finally {
    $canvas.Dispose()
    $bitmap.Dispose()
  }
  Start-Sleep -Seconds $IntervalSeconds
}
