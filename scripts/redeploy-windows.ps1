# Redeploy local do Replyloom no Windows (engine primeiro, depois o CRM).
# Uso: powershell -ExecutionPolicy Bypass -File scripts\redeploy-windows.ps1
$ErrorActionPreference = "Stop"
$env:WRANGLER_HIDE_BANNER = "true"
$env:CI = "true"
$root = Split-Path -Parent $PSScriptRoot
if (-not $env:CLOUDFLARE_ACCOUNT_ID) {
  $cfg = Join-Path $root "apps\web\wrangler.jsonc"
  if (Test-Path $cfg) {
    $m = [regex]::Match((Get-Content $cfg -Raw -Encoding UTF8), '"account_id"\s*:\s*"([^"]+)"')
    if ($m.Success) { $env:CLOUDFLARE_ACCOUNT_ID = $m.Groups[1].Value }
  }
}
if (-not $env:CLOUDFLARE_ACCOUNT_ID) { throw "Defina a variavel CLOUDFLARE_ACCOUNT_ID antes de rodar o script." }

Push-Location $root
try {
  Write-Host "==> Validando configuracao local..." -ForegroundColor Cyan
  node scripts/config.mjs --check
  if ($LASTEXITCODE -ne 0) { throw "Config local com placeholders. Rode 'node scripts/config.mjs' e revise os arquivos." }

  Write-Host "==> Aplicando migracoes pendentes no D1 (replyloom-db)..." -ForegroundColor Cyan
  Push-Location "$root\apps\worker"
  pnpm exec wrangler d1 migrations apply replyloom-db --remote
  if ($LASTEXITCODE -ne 0) { throw "Falha ao aplicar migracoes." }
  Pop-Location

  Write-Host "==> Build..." -ForegroundColor Cyan
  pnpm build
  if ($LASTEXITCODE -ne 0) { throw "Falha no build." }

  Write-Host "==> Deploy do engine (replyloom-engine)..." -ForegroundColor Cyan
  Push-Location "$root\apps\worker"
  pnpm exec wrangler deploy
  if ($LASTEXITCODE -ne 0) { throw "Falha no deploy do engine." }
  Pop-Location

  Write-Host "==> Deploy do CRM (replyloom-crm)..." -ForegroundColor Cyan
  Push-Location "$root\apps\web"
  pnpm exec wrangler deploy
  if ($LASTEXITCODE -ne 0) { throw "Falha no deploy do CRM." }
  Pop-Location

  Write-Host "==> Deploy concluido." -ForegroundColor Green
  Write-Host "    URLs publicas: veja REPLYLOOM-CLOUDFLARE.md ou o painel da Cloudflare (Workers & Pages)."
} finally {
  Pop-Location
}
