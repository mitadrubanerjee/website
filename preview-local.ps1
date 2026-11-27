$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$photos = @()
if (Test-Path -LiteralPath 'pics') {
  $photos = @(Get-ChildItem -LiteralPath 'pics' -File | Where-Object { $_.Extension -match '^\.(jpe?g|png|webp|avif|gif)$' -and -not $_.Name.StartsWith('.') } | ForEach-Object {
    @{src = 'pics/' + [Uri]::EscapeDataString($_.Name); title = 'Photograph from my collection'; year = ''; category = ''; featured = $true}
  })
}
$json = ConvertTo-Json -InputObject $photos -Depth 4 -Compress
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'assets\gallery-data.js'), ('window.MBC_PHOTOS = ' + $json + ';'), (New-Object System.Text.UTF8Encoding($false)))
Write-Host ('Found ' + $photos.Count + ' photographs in pics/')
Start-Process (Join-Path $PSScriptRoot 'index.html')
