# Twiggy Genie

Twiggy Genie is a demo-capable AI-powered food ordering application. It uses SQLite and runs locally without Docker.

## Components

- `backend/`: FastAPI commerce API
- `mcp-server/`: authenticated Python MCP SDK Streamable HTTP server
- `frontend/`: React/Vite Genie UI
- `datasets/`: demo data and import notes

## Requirements

- Python 3.11 or newer
- Node.js 18 or newer
- npm

On Windows, `py` must be available as the Python launcher.

## Quick start (Windows)

From the project root:

```powershell
powershell -ExecutionPolicy Bypass -File .\run.ps1
```

The launcher installs missing Python/npm dependencies and starts:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- MCP server: `http://localhost:8001/mcp`

Stop each started terminal window to stop its service.

## Manual startup

```powershell
py -m pip install -r backend\requirements.txt
cd backend
py -m uvicorn app:app --host 127.0.0.1 --port 8000
```

In a second terminal:

```powershell
py -m pip install -r mcp-server\requirements.txt
cd mcp-server
$env:TWIGGY_API_URL = "http://localhost:8000"
py server.py
```

In a third terminal:

```powershell
cd frontend
npm install
npm run dev -- --host 127.0.0.1
```

Open `http://localhost:5173`.

## MCP

The MCP endpoint requires `Authorization: Bearer <JWT>` and `Accept: application/json, text/event-stream`. Obtain a JWT from `POST /api/auth/register`.

Example JSON-RPC request:

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}
```

Send it to `/mcp` with `Content-Type: application/json`.

## Dataset status

No official dataset/problem-specific MCP schemas were included. `backend/app.py` seeds a clearly labeled demonstration dataset. Replace or import the official dataset when supplied; preserve source IDs and run consistency validation.
