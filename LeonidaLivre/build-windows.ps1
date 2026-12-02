param(
    [Parameter(Mandatory)] [string] $WebViewPackage,
    [Parameter(Mandatory)] [string] $OutputDirectory,
    [Parameter(Mandatory)] [string] $BuildDirectory,
    [ValidatePattern('\A[0-9]{1,4}(\.[0-9]{1,4}){2,3}\z')] [string] $Version = '0.0.0.0'
)

$ErrorActionPreference = 'Stop'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$package = (Resolve-Path -LiteralPath $WebViewPackage).Path
$output = (New-Item -ItemType Directory -Path $OutputDirectory -Force).FullName
$build = (New-Item -ItemType Directory -Path $BuildDirectory -Force).FullName
$payload = (New-Item -ItemType Directory -Path (Join-Path $build 'payload') -Force).FullName
$icon = Join-Path $build 'leonida.ico'
$versionInfo = Join-Path $build 'FileVersion.cs'
if (([version] $Version).Revision -lt 0) { $Version += '.0' }
Set-Content -LiteralPath $versionInfo -Value "[assembly: System.Reflection.AssemblyFileVersion(`"$Version`")]" -Encoding ascii

Add-Type -AssemblyName System.Drawing
$bitmap = [System.Drawing.Bitmap]::new(64, 64)
$graphic = [System.Drawing.Graphics]::FromImage($bitmap)
$bounds = [System.Drawing.Rectangle]::new(0, 0, 64, 64)
$pink = [System.Drawing.Color]::FromArgb(255, 146, 208)
$peach = [System.Drawing.Color]::FromArgb(255, 196, 142)
$gradient = [System.Drawing.Drawing2D.LinearGradientBrush]::new($bounds, $pink, $peach, 35.0)
$graphic.FillRectangle($gradient, $bounds)
$gradient.Dispose()
$brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(41, 21, 45))
$graphic.FillRectangle($brush, 20, 15, 8, 34)
$graphic.FillRectangle($brush, 20, 41, 25, 8)
$png = [System.IO.MemoryStream]::new()
$bitmap.Save($png, [System.Drawing.Imaging.ImageFormat]::Png)
$icoWriter = [System.IO.BinaryWriter]::new([System.IO.File]::Create($icon))
try {
    $icoWriter.Write([uint16]0)
    $icoWriter.Write([uint16]1)
    $icoWriter.Write([uint16]1)
    $icoWriter.Write([byte[]]@(64, 64, 0, 0))
    $icoWriter.Write([uint16]1)
    $icoWriter.Write([uint16]32)
    $icoWriter.Write([uint32]$png.Length)
    $icoWriter.Write([uint32]22)
    $icoWriter.Write($png.ToArray())
} finally {
    $icoWriter.Dispose()
    $png.Dispose()
    $brush.Dispose()
    $graphic.Dispose()
    $bitmap.Dispose()
}

& (Join-Path $PSScriptRoot 'copy-guide.ps1') -Destination (Join-Path $payload 'interface')
foreach ($file in 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll') {
    Copy-Item -LiteralPath (Join-Path $package "lib/net462/$file") -Destination $payload
}
Copy-Item -LiteralPath (Join-Path $package 'runtimes/win-x64/native/WebView2Loader.dll') -Destination $payload
Copy-Item -LiteralPath (Join-Path $package 'LICENSE.txt') -Destination (Join-Path $payload 'Microsoft.Web.WebView2.LICENSE.txt')
Copy-Item -LiteralPath (Join-Path $package 'NOTICE.txt') -Destination (Join-Path $payload 'Microsoft.Web.WebView2.NOTICE.txt')

$desktop = Join-Path $payload 'Leonida.Desktop.exe'
& $compiler /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 "/out:$desktop" "/win32icon:$icon" `
    /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.Net.Http.dll /reference:System.Runtime.Serialization.dll `
    /reference:System.IO.Compression.dll /reference:System.IO.Compression.FileSystem.dll `
    "/reference:$(Join-Path $payload 'Microsoft.Web.WebView2.Core.dll')" `
    "/reference:$(Join-Path $payload 'Microsoft.Web.WebView2.WinForms.dll')" `
    (Join-Path $PSScriptRoot 'Desktop.cs') (Join-Path $PSScriptRoot 'UpdateChecker.cs') (Join-Path $PSScriptRoot 'GuideUpdater.cs') $versionInfo
if ($LASTEXITCODE -ne 0) { throw 'Falha ao compilar o aplicativo.' }

$archive = Join-Path $build 'LeonidaLivre.zip'
Compress-Archive -Path (Join-Path $payload '*') -DestinationPath $archive -CompressionLevel Optimal -Force
$launcher = Join-Path $output 'Leonida-Livre-Windows-x64.exe'
& $compiler /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 "/out:$launcher" "/win32icon:$icon" `
    /reference:System.Windows.Forms.dll /reference:System.IO.Compression.dll /reference:System.IO.Compression.FileSystem.dll `
    "/resource:$archive,LeonidaLivre.zip" (Join-Path $PSScriptRoot 'Launcher.cs') $versionInfo
if ($LASTEXITCODE -ne 0) { throw 'Falha ao compilar o executável de distribuição.' }

Get-Item -LiteralPath $launcher | Select-Object Name, Length, FullName
