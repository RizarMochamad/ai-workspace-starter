<#
.SYNOPSIS
  Scaffold situs baru dari web-baseline (template + core + efek + vendor).
.EXAMPLE
  powershell -File new-site.ps1 -Target "$HOME\Projects\kopi-senja\Website" -Level L1
  powershell -File new-site.ps1 -Target ... -Content "...\examples\contoh-kopi\content.js"
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)][string]$Target,
  [ValidateSet('L1')][string]$Level = 'L1',
  [string]$Content,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$skill = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$template = Join-Path $skill "levels\$Level-editorial"
if (-not (Test-Path $template)) { throw "Template level $Level tidak ditemukan: $template" }

if ((Test-Path $Target) -and (Get-ChildItem -LiteralPath $Target -Force | Select-Object -First 1) -and -not $Force) {
  throw "Folder target tidak kosong: $Target (pakai -Force untuk tetap menulis; file yang sama akan ditimpa)"
}
$wb = Join-Path $Target 'assets\wb'
New-Item -ItemType Directory -Force -Path (Join-Path $wb 'effects') | Out-Null

Copy-Item -Path (Join-Path $template '*') -Destination $Target -Recurse -Force
Copy-Item (Join-Path $skill 'core\tokens.css'), (Join-Path $skill 'core\engine.js'), (Join-Path $skill 'vendor\lenis.min.js') -Destination $wb -Force
Copy-Item (Join-Path $skill 'effects\*.js') -Destination (Join-Path $wb 'effects') -Force
if ($Content) { Copy-Item -LiteralPath $Content -Destination (Join-Path $Target 'content.js') -Force }

$credits = Join-Path $Target 'assets\CREDITS.md'
if (-not (Test-Path $credits)) {
  @"
# Kredit aset

Setiap aset di folder ini wajib dicatat (lihat web-baseline/references/assets-licensing.md).

| File | Sumber (URL halaman) | Pembuat | Lisensi | Diunduh |
|---|---|---|---|---|
| assets/wb/lenis.min.js | https://unpkg.com/lenis@1.3.23 | darkroom.engineering | MIT | $(Get-Date -Format yyyy-MM-dd) |
"@ | Set-Content -LiteralPath $credits -Encoding utf8
}
Write-Host "Situs $Level dibuat di: $Target"
Write-Host "Langkah berikut: isi content.js, override token di <style> :root, ganti logo #i-logo, tambah aset + CREDITS.md."
