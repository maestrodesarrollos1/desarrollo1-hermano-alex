param([switch]$OpenBrowser)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$catalog = Get-Content (Join-Path $root 'config/plantillas.json') -Raw | ConvertFrom-Json
# Install once on local disk: extracting node_modules on shared drives is very slow.
$cache = Join-Path $env:LOCALAPPDATA 'NupiaPreview/corporativa-deps'
New-Item -ItemType Directory -Force -Path $cache | Out-Null
$sites = @($catalog.corporate) + @($catalog.templates)
$dependencies = @{}
$devDependencies = @{}
foreach ($site in $sites) {
    $source = Join-Path $root $site.path
    $destination = Join-Path $cache $site.path
    & robocopy $source $destination /E /MT:16 /R:1 /W:1 /XD node_modules dist .git /NFL /NDL /NJH /NJS /NP
    if ($LASTEXITCODE -ge 8) { throw "No se pudo copiar $($site.path)" }
    $package = Get-Content (Join-Path $source 'package.json') -Raw | ConvertFrom-Json
    foreach ($entry in $package.dependencies.PSObject.Properties) { $dependencies[$entry.Name] = $entry.Value }
    foreach ($entry in $package.devDependencies.PSObject.Properties) { $devDependencies[$entry.Name] = $entry.Value }
}
& robocopy (Join-Path $root 'config') (Join-Path $cache 'config') /E /MT:16 /R:1 /W:1 /NFL /NDL /NJH /NJS /NP
if ($LASTEXITCODE -ge 8) { throw 'No se pudo copiar la configuracion' }
$packageText = @{ name = 'nupia-local-preview'; private = $true; type = 'module'; dependencies = $dependencies; devDependencies = $devDependencies } | ConvertTo-Json -Depth 10
$packagePath = Join-Path $cache 'package.json'
$stampPath = Join-Path $cache 'installed-package.json'
[System.IO.File]::WriteAllText($packagePath, $packageText)
if (!(Test-Path $stampPath) -or [System.IO.File]::ReadAllText($stampPath) -ne $packageText) {
    Push-Location $cache
    try {
        & npm.cmd install --no-package-lock --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw 'Fallo la instalacion de dependencias' }
        [System.IO.File]::WriteAllText($stampPath, $packageText)
    } finally { Pop-Location }
}
$node = (Get-Command node.exe).Source
$vite = Join-Path $cache 'node_modules/vite/bin/vite.js'
foreach ($site in $sites) {
    $port = [int]$site.port
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        try {
            $client = Invoke-WebRequest "http://127.0.0.1:$port/@vite/client" -UseBasicParsing -TimeoutSec 3
            if ($client.Content -notmatch 'vite') { throw 'No es Vite' }
        } catch { throw "El puerto $port esta ocupado por otro servicio. Cambia el puerto en config/plantillas.json y en los enlaces de la corporativa." }
        Write-Host "Ya activo: $($site.name) -> http://127.0.0.1:$port"
        continue
    }
    Start-Process -FilePath $node -ArgumentList "`"$vite`"", '--host', '0.0.0.0', '--port', $port, '--strictPort' -WorkingDirectory (Join-Path $cache $site.path) -WindowStyle Hidden -RedirectStandardOutput (Join-Path $cache "$port.out.log") -RedirectStandardError (Join-Path $cache "$port.err.log") | Out-Null
}
foreach ($site in $sites) {
    $previewPath = if ($site.port -eq $catalog.corporate.port) { '/' } else { '/es' }
    $url = "http://127.0.0.1:$($site.port)$previewPath"
    $ready = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
        try {
            $response = Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 2
            if ($response.StatusCode -eq 200) { $ready = $true; break }
        } catch { Start-Sleep -Milliseconds 500 }
    }
    if (!$ready) { throw "No responde $url. Consulta $cache/$($site.port).err.log" }
    Write-Host "OK $($site.name): $url"
}
if ($OpenBrowser) { Start-Process "http://127.0.0.1:$($catalog.corporate.port)/" }
