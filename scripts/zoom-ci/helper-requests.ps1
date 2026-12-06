# Starts M³'s Zoom helper (src-electron/zoom-helper) the way M³ does, sends
# it the given requests one by one and writes its replies to
# <OutDir>/<Label>.json, for the daily Zoom compatibility check
# (.github/workflows/zoom-compat.yml). Its first run also builds the UI
# Automation interop assembly that zoom-act.ps1 and probe.ps1 load.
# Requests are JSON objects without an id, joined with ';;' (one string, so
# the workflow can pass them through -File). Fails when a reply isn't ok,
# unless -AllowErrors.

param(
  [Parameter(Mandatory = $true)][string]$Label,
  [Parameter(Mandatory = $true)][string]$Requests,
  [string]$OutDir,
  [int]$TimeoutSeconds = 120,
  [switch]$AllowErrors
)

$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\common.ps1"
if (-not $OutDir) { $OutDir = $ZoomCiPrivateDir }
New-Item -ItemType Directory -Force $OutDir | Out-Null
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$helperScript = Join-Path $root 'src-electron\zoom-helper\zoom-helper.ps1'

$start = New-Object System.Diagnostics.ProcessStartInfo
$start.FileName = 'powershell.exe'
$start.Arguments = "-NoProfile -NonInteractive -ExecutionPolicy Bypass -File `"$helperScript`" -CacheDir `"$ZoomHelperCacheDir`""
$start.UseShellExecute = $false
$start.RedirectStandardInput = $true
$start.RedirectStandardOutput = $true
$start.RedirectStandardError = $true
$start.StandardOutputEncoding = New-Object System.Text.UTF8Encoding $false
$start.StandardErrorEncoding = New-Object System.Text.UTF8Encoding $false

# Process.Start writes stdin's byte order mark at once, in the console's
# input encoding: with a UTF-8 one, the mark spoils the first request.
# Requests go out as UTF-8 without one, as from M3's Node process.
try {
  [Console]::InputEncoding = New-Object System.Text.UTF8Encoding $false
} catch {
  "Kept the console's input encoding ($($_.Exception.Message)): the first request may fail"
}

$clock = [Diagnostics.Stopwatch]::StartNew()
$helper = [Diagnostics.Process]::Start($start)
$stderr = $helper.StandardError.ReadToEndAsync()
$stdin = New-Object System.IO.StreamWriter($helper.StandardInput.BaseStream, (New-Object System.Text.UTF8Encoding $false))
$stdin.AutoFlush = $true

function Read-Reply {
  $line = $helper.StandardOutput.ReadLineAsync()
  if (-not $line.Wait($TimeoutSeconds * 1000)) { throw "No answer from the helper within $TimeoutSeconds s" }
  return $line.Result
}

$results = New-Object System.Collections.ArrayList
$failed = New-Object System.Collections.ArrayList
try {
  $ready = Read-Reply
  [void]$results.Add([ordered]@{ request = 'startup'; ms = $clock.ElapsedMilliseconds; reply = (Hide-Secrets $ready) })
  "startup ($($clock.ElapsedMilliseconds) ms): $(Hide-Secrets $ready)"
  if ($ready -notmatch '"ready"\s*:\s*true') { throw 'The helper did not start' }

  $id = 0
  foreach ($request in ($Requests -split ';;' | Where-Object { $_.Trim() })) {
    $id++
    $withId = $request.Trim() -replace '^\{', "{`"id`":$id,"
    $clock.Restart()
    $stdin.WriteLine($withId)
    # Its logs go to stderr; anything else on stdout isn't this reply.
    do {
      $reply = Read-Reply
      # A request it can't parse is answered with "id":null.
      $isReply = $reply -match "`"id`"\s*:\s*($id\b|null)"
      if (-not $isReply) { "  other output: $(Hide-Secrets $reply)" }
    } while (-not $isReply)
    [void]$results.Add([ordered]@{ request = $request.Trim(); ms = $clock.ElapsedMilliseconds; reply = (Hide-Secrets $reply) })
    "$($request.Trim()) ($($clock.ElapsedMilliseconds) ms): $(Hide-Secrets $reply)"
    if ($reply -notmatch '"ok"\s*:\s*true') { [void]$failed.Add($request.Trim()) }
  }
} finally {
  try {
    $stdin.Close()
  } catch {
    "Could not close the helper's input ($($_.Exception.Message)): it may not exit by itself"
  }
  if (-not $helper.WaitForExit(10000)) { $helper.Kill() }
  $errors = Hide-Secrets $stderr.Result
  if ($errors) { "helper stderr: $errors" }
  Write-Utf8File (Join-Path $OutDir "$Label.json") ($results | ConvertTo-Json -Depth 4)
}
if ($failed.Count -gt 0 -and -not $AllowErrors) {
  throw "The helper answered with an error to: $($failed -join ', ')"
}
