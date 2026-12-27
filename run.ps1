$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Set-Location $root
py -m pip install -r (Join-Path $root "backend\requirements.txt")
py -m pip install -r (Join-Path $root "mcp-server\requirements.txt")

Push-Location (Join-Path $root "frontend")
npm install
Pop-Location

$env:TWIGGY_API_URL = "http://localhost:8000"
$env:JWT_SECRET = "development-only-secret"

Start-Process py -ArgumentList "-m uvicorn app:app --host 127.0.0.1 --port 8000" -WorkingDirectory (Join-Path $root "backend")
Start-Process py -ArgumentList "server.py" -WorkingDirectory (Join-Path $root "mcp-server")
Start-Process npm -ArgumentList "run dev -- --host 127.0.0.1" -WorkingDirectory (Join-Path $root "frontend")

Write-Host "Twiggy Genie services are starting."
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://localhost:8000"
Write-Host "MCP:      http://localhost:8001/mcp"
