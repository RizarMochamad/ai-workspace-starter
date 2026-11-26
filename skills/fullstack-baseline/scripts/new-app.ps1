<#
.SYNOPSIS
  Scaffold aplikasi fullstack baru dari template fullstack-baseline (Tier B).
.EXAMPLE
  powershell -File new-app.ps1 -Name kasir-kopi -Destination "$HOME\Projects"
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)][ValidatePattern('^[a-z0-9]+(-[a-z0-9]+)*$')][string]$Name,
  [Parameter(Mandatory)][string]$Destination,
  [switch]$SkipInstall
)
$ErrorActionPreference = 'Stop'
$skillRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$template = Join-Path $skillRoot 'template'
$target = Join-Path $Destination $Name

if (Test-Path $target) { throw "Folder sudah ada: $target (tidak ditimpa)." }
# pnpm menulis file berhash panjang di node_modules; path proyek >90 karakter bisa melewati batas 260 Windows.
if ($target.Length -gt 90) {
  Write-Warning "Path proyek $($target.Length) karakter. Di atas ~90, pnpm bisa gagal (batas MAX_PATH Windows). Pilih folder yang lebih pendek."
}
if (-not (Test-Path $template)) { throw "Template tidak ditemukan: $template" }

New-Item -ItemType Directory -Path $target | Out-Null
Copy-Item -Path (Join-Path $template '*') -Destination $target -Recurse
foreach ($dot in '.env.example', '.gitignore') { Copy-Item (Join-Path $template $dot) $target }

# Ganti nama proyek (bukan scope @app/*, supaya import tetap seragam di semua proyek).
$files = 'package.json', 'README.md', 'apps\web\index.html', 'packages\db\scripts\dev-db.ts'
foreach ($rel in $files) {
  $p = Join-Path $target $rel
  $text = [IO.File]::ReadAllText($p)
  $text = $text.Replace('my-fullstack', $Name).Replace('__PROJECT_NAME__', $Name).Replace('My Fullstack', $Name)
  [IO.File]::WriteAllText($p, $text, (New-Object Text.UTF8Encoding $false))
}
Copy-Item (Join-Path $target '.env.example') (Join-Path $target '.env')

Write-Host "Dibuat: $target"
if (-not $SkipInstall) {
  Push-Location $target
  try {
    pnpm install
    if ($LASTEXITCODE -ne 0) { throw "pnpm install gagal ($LASTEXITCODE)" }
    pnpm db:generate
    if ($LASTEXITCODE -ne 0) { throw "pnpm db:generate gagal ($LASTEXITCODE). Bila errornya 'cannot find the path specified', path proyek terlalu panjang." }
    git init -q 2>$null
  } finally { Pop-Location }
}
Write-Host "Berikutnya: cd `"$target`" ; pnpm db:dev (terminal 1) ; pnpm db:migrate ; pnpm dev"
