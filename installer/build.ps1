param(
    [string]$OutputPath = (Join-Path $PSScriptRoot 'LammaCordSetup.exe')
)

$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$root = Split-Path -Parent $PSScriptRoot
$dir = $PSScriptRoot
$cli = Join-Path $root 'dist\Installer\EquilotlCli.exe'
$desktop = Join-Path $root 'dist\desktop'
$stage = Join-Path $env:TEMP ("LammaCordPayload-" + [guid]::NewGuid().ToString('N'))
$zip = Join-Path $env:TEMP ("LammaCordPayload-" + [guid]::NewGuid().ToString('N') + '.zip')

if (-not (Test-Path -LiteralPath $cli -PathType Leaf)) { throw "Missing installer CLI: $cli. Run 'node scripts/runInstaller.mjs -- --help' first." }
if (-not (Test-Path -LiteralPath (Join-Path $desktop 'patcher.js') -PathType Leaf)) { throw "Missing local desktop build: $desktop. Run 'pnpm buildStandalone' first." }

try {
    New-Item -ItemType Directory -Path (Join-Path $stage 'dist\desktop') -Force | Out-Null
    Copy-Item -LiteralPath $cli -Destination (Join-Path $stage 'EquilotlCli.exe')
    Copy-Item -Path (Join-Path $desktop '*') -Destination (Join-Path $stage 'dist\desktop') -Recurse -Force
    Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip -CompressionLevel Optimal

    $result = & $csc /nologo /target:winexe /platform:anycpu /optimize+ /utf8output `
        "/win32manifest:$dir\LammaCord.manifest" `
        "/win32icon:$dir\icon.ico" `
        /reference:System.Windows.Forms.dll `
        /reference:System.Drawing.dll `
        /reference:System.IO.Compression.dll `
        "/resource:$zip,LammaCord.Payload.zip" `
        "/out:$OutputPath" `
        "$dir\LammaCord-Installer.cs" 2>&1
    $result | Out-File "$dir\build.log" -Encoding utf8
    if ($LASTEXITCODE -ne 0) { throw "Compilation failed (csc exit $LASTEXITCODE). See $dir\build.log" }
    if (-not (Test-Path -LiteralPath $OutputPath)) { throw "Compilation failed: $OutputPath was not produced." }
    $info = Get-Item -LiteralPath $OutputPath
    "SUCCESS: $($info.Length) bytes, $($info.LastWriteTime)" | Add-Content "$dir\build.log"
} finally {
    Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -LiteralPath $zip -Force -ErrorAction SilentlyContinue
}
