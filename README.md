# Twiggy Genie

Twiggy Genie is a demo-capable AI-powered food ordering monorepo. The workspace had no official dataset or Docker/PostgreSQL runtime, so a clearly labeled demonstration dataset is seeded locally. SQLite is used for local startup; Docker Compose is configured for PostgreSQL.

## Components
- `backend/`: FastAPI commerce API
- `mcp-server/`: authenticated official Python MCP SDK Streamable HTTP server
- `frontend/`: React/Vite responsive Genie UI
- `datasets/`: demo data and import notes

## Local startup (Windows)

### Terminal 1: Backend

```powershell
py -m pip install -r backend\requirements.txt
cd backend
py -m uvicorn app:app --host 127.0.0.1 --port 8000
```

Run the two commands below from the project root.

### Terminal 2: MCP server

```powershell
cd mcp-server
py -m pip install -r requirements.txt
py server.py
```

Run the two commands below from the project root.

### Terminal 3: Frontend

```powershell
Set-Location frontend
npm install
npm run dev -- --host 127.0.0.1
```

Open `http://localhost:5173`. The backend runs at `http://localhost:8000` and MCP at `http://localhost:8001/mcp`.

## MCP
The MCP endpoint requires `Authorization: Bearer <JWT>` and Accept `application/json, text/event-stream`. Obtain a JWT from `POST /api/auth/register`.

Example:
```json
{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}
```
Send with `Content-Type: application/json`.

## Docker
Docker was unavailable in this environment. Docker Compose is provided for PostgreSQL, API, MCP, and frontend when Docker is installed.

## Dataset status
No official dataset/problem-specific MCP schemas were present. `backend/app.py` seeds demonstration restaurants and menu items. Replace/import the official dataset when supplied; preserve source IDs and run consistency validation.
