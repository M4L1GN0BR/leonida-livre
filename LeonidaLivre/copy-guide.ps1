param([Parameter(Mandatory)] [string] $Destination)

$ErrorActionPreference = 'Stop'
$webSource = Join-Path (Split-Path -Parent $PSScriptRoot) 'docs'
$interface = (New-Item -ItemType Directory -Path $Destination -Force).FullName

Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'index.html') -Destination $interface
foreach ($file in 'style.css', 'app.js', 'locais.js', 'guias.js', 'guias-adicionais.js', 'guias-descobertas.js', 'mapa.js', 'mapa-config.js', 'mapa-pontos.js') {
    Copy-Item -LiteralPath (Join-Path $webSource $file) -Destination $interface
}

foreach ($collection in @(@('armas', '*.jpg'), @('veiculos', '*.webp'), @('exploracao', '*.webp'))) {
    $source = Join-Path $webSource ('images/' + $collection[0])
    $target = (New-Item -ItemType Directory -Path (Join-Path $interface ('images/' + $collection[0])) -Force).FullName
    Get-ChildItem -LiteralPath $source -File -Filter $collection[1] | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $target
    }
}

$mapMedia = (New-Item -ItemType Directory -Path (Join-Path $interface 'images/mapa') -Force).FullName
Copy-Item -LiteralPath (Join-Path $webSource 'images/mapa/rockstar-leonida.jpg') -Destination $mapMedia
Copy-Item -LiteralPath (Join-Path $webSource 'images/mapa/detalhe') -Destination $mapMedia -Recurse -Force

$leaflet = (New-Item -ItemType Directory -Path (Join-Path $interface 'vendor/leaflet') -Force).FullName
foreach ($file in 'leaflet.js', 'leaflet.css', 'LICENSE') {
    Copy-Item -LiteralPath (Join-Path $webSource "vendor/leaflet/$file") -Destination $leaflet
}
