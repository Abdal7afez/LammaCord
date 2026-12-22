$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$dir = $PSScriptRoot
$result = & $csc /nologo /target:winexe /platform:anycpu /optimize+ /utf8output `
    "/win32manifest:$dir\LammaCord.manifest" `
    "/win32icon:$dir\icon.ico" `
    /reference:System.Windows.Forms.dll `
    /reference:System.Drawing.dll `
    "/out:$dir\LammaCordSetup.exe" `
    "$dir\LammaCord-Installer.cs" 2>&1
$result | Out-File "$dir\build.log" -Encoding utf8
if (Test-Path "$dir\LammaCordSetup.exe") {
    $info = Get-Item "$dir\LammaCordSetup.exe"
    "SUCCESS: $($info.Length) bytes, $($info.LastWriteTime)" | Add-Content "$dir\build.log"
}
