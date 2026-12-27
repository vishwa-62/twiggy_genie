# Architecture

React/Vite Genie -> FastAPI Commerce API -> SQLite (local) or PostgreSQL

External MCP clients -> authenticated MCP Streamable HTTP server -> Commerce API

JWT authentication is shared with the API and MCP boundary. MCP tools expose discovery and menu operations; cart/order tools require authenticated commerce endpoints and are not bypassed.
