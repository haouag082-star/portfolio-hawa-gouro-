<#
.SYNOPSIS
Convertit les images JPG/PNG d'un dossier en WebP via cwebp (libwebp).
.EXAMPLE
.\scripts\convert-webp.ps1 -SourceDir ".\Assets\profile" -MaxHeight 1200
#>
param(
  [string]$SourceDir = ".\Assets\gallery",
  [int]$Quality = 84,
  [int]$MaxHeight = 0
)

if (-not (Get-Command cwebp -ErrorAction SilentlyContinue)) {
  Write-Error "L'outil 'cwebp' est introuvable. Installez libwebp ou utilisez https://squoosh.app."
  exit 1
}

Get-ChildItem -Path $SourceDir -Include *.jpg,*.jpeg,*.png -File -Recurse | ForEach-Object {
  $outFile = [System.IO.Path]::ChangeExtension($_.FullName, ".webp")
  $argsList = @("-q", $Quality)
  if ($MaxHeight -gt 0) {
    $argsList += @("-resize", "0", $MaxHeight)
  }
  $argsList += @($_.FullName, "-o", $outFile)
  & cwebp @argsList
}
