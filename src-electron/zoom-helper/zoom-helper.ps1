# Starts M³'s Zoom helper (see ZoomHelper.cs) with nothing but what ships
# with Windows: Windows PowerShell 5.1 and the .NET Framework's C# compiler.
#
# M³ runs: powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass
#            -File zoom-helper.ps1 -CacheDir <folder>
# The helper then reads JSON requests on stdin and answers on stdout. Its
# first line is {"ready":true} or, if it couldn't start, {"ready":false,...}.

param(
  # Where the generated UI Automation interop assembly is kept between runs.
  [string]$CacheDir = (Join-Path $env:LOCALAPPDATA 'M3\zoom-helper')
)

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false
[Console]::InputEncoding = $utf8
[Console]::OutputEncoding = $utf8

function Write-StartupFailure([string]$reason, [string]$detail) {
  $failure = @{ ready = $false; error = $reason; detail = $detail } | ConvertTo-Json -Compress
  [Console]::Out.WriteLine($failure)
  [Console]::Out.Flush()
}

# Startup stages on stderr, before the helper is ready: M3 keeps them for the
# report of a helper that never gets ready, so its last line says where it
# stopped (MMM-V2-3NY). Stderr is not the JSON protocol on stdout.
function Write-StartupStage([string]$stage) {
  [Console]::Error.WriteLine("[zoom-helper] $stage")
  [Console]::Error.Flush()
}

# HRESULT 0x800711C7 (ERROR_SYSTEM_INTEGRITY_POLICY_VIOLATION, "An Application
# Control policy has blocked this file"): Windows App Control (Smart App
# Control, or an organization's App Control policy) refuses the files the
# helper generates, as they aren't signed (MMM-V2-3NY). Written in decimal:
# Windows PowerShell reads 0x800711C7 as this negative Int32 anyway.
$appControlBlockedHResult = -2147020345

# Whether the exception, or one it wraps, is Windows App Control's refusal.
function Test-BlockedByAppControl([Exception]$exception) {
  for ($inner = $exception; $inner; $inner = $inner.InnerException) {
    if ($inner.HResult -eq $appControlBlockedHResult) { return $true }
  }
  return $false
}

if ($ExecutionContext.SessionState.LanguageMode -ne 'FullLanguage') {
  # Locked-down computers (AppLocker / Device Guard) run PowerShell in a
  # restricted mode that can't compile or call native code.
  Write-StartupFailure 'powershell-restricted' "$($ExecutionContext.SessionState.LanguageMode)"
  exit 1
}

try {
  Write-StartupStage 'starting'
  # The native COM UI Automation API is described by a type library inside
  # Windows' own UIAutomationCore.dll; .NET turns it into an interop assembly
  # once per Windows version, then reuses it.
  Write-StartupStage 'reading UI Automation version'
  $core = Join-Path $env:SystemRoot 'System32\UIAutomationCore.dll'
  $version = ((Get-Item $core).VersionInfo.FileVersion -replace '[^\w.]', '_')
  # The file name is the assembly's identity, so it stays the same; the
  # folder tells Windows versions apart.
  $interop = Join-Path (Join-Path $CacheDir $version) 'Interop.UIAutomationClient.dll'

  if (-not (Test-Path $interop)) {
    Write-StartupStage 'generating UI Automation interop'
    New-Item -ItemType Directory -Force (Split-Path $interop) | Out-Null
    Add-Type -TypeDefinition @'
using System;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;

public class M3TypeLibSink : ITypeLibImporterNotifySink
{
    public void ReportEvent(ImporterEventKind kind, int code, string message) { }
    public Assembly ResolveRef(object typeLib) { return null; }
}

public static class M3TypeLibConverter
{
    [DllImport("oleaut32.dll", CharSet = CharSet.Unicode, PreserveSig = false)]
    static extern void LoadTypeLibEx(string file, int regKind, out ITypeLib typeLib);

    public static void Convert(string typeLibPath, string outputPath)
    {
        ITypeLib typeLib;
        LoadTypeLibEx(typeLibPath, 2 /* REGKIND_NONE */, out typeLib);
        var builder = new TypeLibConverter().ConvertTypeLibToAssembly(
            typeLib, outputPath, TypeLibImporterFlags.None, new M3TypeLibSink(),
            null, null, "Interop.UIAutomationClient", null);
        builder.Save(System.IO.Path.GetFileName(outputPath));
    }
}
'@
    # Generated under its final file name (which .NET ties to the assembly's
    # identity) in a folder of its own, then moved into place, so two M³
    # windows starting at once can't see a half-written file.
    $staging = Join-Path $CacheDir "staging-$PID"
    New-Item -ItemType Directory -Force $staging | Out-Null
    # AssemblyBuilder.Save writes to the current directory.
    Push-Location $staging
    try {
      [M3TypeLibConverter]::Convert($core, (Join-Path $staging (Split-Path $interop -Leaf)))
    } finally {
      Pop-Location
    }
    # Another M³ window may have generated it meanwhile; either copy works.
    Write-StartupStage 'saving UI Automation interop'
    Move-Item -Force (Join-Path $staging (Split-Path $interop -Leaf)) $interop -ErrorAction SilentlyContinue
    Remove-Item -Recurse -Force $staging -ErrorAction SilentlyContinue
    if (-not (Test-Path $interop)) { throw "Could not save $interop" }
  }

  Write-StartupStage 'loading UI Automation interop'
  [Reflection.Assembly]::LoadFrom($interop) | Out-Null
  Write-StartupStage 'compiling Zoom helper'
  Add-Type -Path (Join-Path $PSScriptRoot 'ZoomHelper.cs') `
    -ReferencedAssemblies $interop, 'System.Web.Extensions', 'WindowsBase'
} catch {
  $reason = if (Test-BlockedByAppControl $_.Exception) { 'helper-blocked' } else { 'helper-not-compiled' }
  Write-StartupFailure $reason "$_"
  exit 1
}

Write-StartupStage 'starting Zoom helper'
[M3.ZoomHelper.Program]::Run()
