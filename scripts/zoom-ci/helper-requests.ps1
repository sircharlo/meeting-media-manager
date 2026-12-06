# Spike: starts M³'s Zoom helper (src-electron/zoom-helper) the way M³ does,
# sends it the given requests one by one and writes its replies to
# <OutDir>/<Label>.json. Proves the helper compiles and can read Zoom on the
# runner. Requests are JSON objects without an id, joined with ';;' (one
# string, so the workflow can pass them through -File).

param(
  [Parameter(Mandatory = $true)][string]$Label,
  [Parameter(Mandatory = $true)][string]$Requests,
  [string]$OutDir = (Join-Path $env:RUNNER_TEMP 'zoom-ci'),
  [int]$TimeoutSeconds = 120
)

$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $OutDir | Out-Null
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$helperScript = Join-Path $root 'src-electron\zoom-helper\zoom-helper.ps1'
$cacheDir = Join-Path $env:RUNNER_TEMP 'zoom-helper-cache'

$secrets = @($env:ZOOM_TEST_MEETING_ID, $env:ZOOM_TEST_PASSCODE, $env:ZOOM_TEST_HOST_KEY) |
  Where-Object { $_ }
function Hide-Secrets([string]$text) {
  if (-not $text) { return $text }
  foreach ($secret in $secrets) { $text = $text.Replace($secret, '***') }
  return $text
}

$start = New-Object System.Diagnostics.ProcessStartInfo
$start.FileName = 'powershell.exe'
$start.Arguments = "-NoProfile -NonInteractive -ExecutionPolicy Bypass -File `"$helperScript`" -CacheDir `"$cacheDir`""
$start.UseShellExecute = $false
$start.RedirectStandardInput = $true
$start.RedirectStandardOutput = $true
$start.RedirectStandardError = $true
$start.StandardOutputEncoding = New-Object System.Text.UTF8Encoding $false
$start.StandardErrorEncoding = New-Object System.Text.UTF8Encoding $false

# Process.Start writes stdin's byte order mark at once, in the console's
# input encoding: with a UTF-8 one, the mark spoils the first request.
# Requests go out as UTF-8 without one, as from M3's Node process.
try { [Console]::InputEncoding = New-Object System.Text.UTF8Encoding $false } catch { }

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
  }
} finally {
  try { $stdin.Close() } catch { }
  if (-not $helper.WaitForExit(10000)) { $helper.Kill() }
  $errors = Hide-Secrets $stderr.Result
  if ($errors) { "helper stderr: $errors" }
  [IO.File]::WriteAllText((Join-Path $OutDir "$Label.json"), ($results | ConvertTo-Json -Depth 4), (New-Object System.Text.UTF8Encoding $false))
}
