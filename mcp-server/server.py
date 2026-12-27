import os
import jwt
import uvicorn
from typing import Optional
import httpx
from mcp.server.fastmcp import FastMCP

API_URL = os.getenv("TWIGGY_API_URL", "http://localhost:8000")
JWT_SECRET = os.getenv("JWT_SECRET", "development-only-secret")
mcp = FastMCP("Twiggy Genie Commerce", host="0.0.0.0", port=8001, streamable_http_path="/mcp")

def get(path: str, params=None):
    r = httpx.get(f"{API_URL}{path}", params=params, timeout=10)
    r.raise_for_status()
    return r.json()

@mcp.tool()
def search_restaurants(city: Optional[str] = None) -> object:
    """Search available restaurants, optionally by city."""
    return get("/api/restaurants", {"city": city} if city else None)

@mcp.tool()
def search_food_items(query: Optional[str] = None, vegetarian: Optional[bool] = None,
                      max_price: Optional[float] = None, allergen: Optional[str] = None) -> object:
    """Search verified menu items with dietary, budget and allergen filters."""
    params = {k: v for k, v in {"query": query, "vegetarian": vegetarian, "max_price": max_price, "allergen": allergen}.items() if v is not None}
    return get("/api/foods", params)

@mcp.tool()
def get_restaurant_details(restaurant_id: str) -> object:
    """Get a restaurant and its menu by restaurant ID."""
    restaurants = get("/api/restaurants")
    restaurant = next((r for r in restaurants if r["id"] == restaurant_id), None)
    if not restaurant:
        return {"error": "restaurant_not_found", "restaurant_id": restaurant_id}
    restaurant["menu"] = [f for f in get("/api/foods") if f["restaurant_id"] == restaurant_id]
    return restaurant

@mcp.tool()
def get_menu(restaurant_id: str) -> object:
    """Get the menu for a restaurant."""
    return [f for f in get("/api/foods") if f["restaurant_id"] == restaurant_id]

@mcp.tool()
def get_food_details(food_id: str) -> object:
    """Get details for a specific food item."""
    food = next((f for f in get("/api/foods") if f["id"] == food_id), None)
    return food or {"error": "food_not_found", "food_id": food_id}

@mcp.tool()
def check_food_availability(food_id: str) -> object:
    """Check whether a food item is currently available."""
    food = get_food_details(food_id)
    if "error" in food:
        return food
    return {"food_id": food_id, "available": bool(food["available"])}

@mcp.tool()
def get_delivery_estimate(restaurant_id: str) -> object:
    """Estimate delivery time for a restaurant."""
    restaurant = next((r for r in get("/api/restaurants") if r["id"] == restaurant_id), None)
    return {"restaurant_id": restaurant_id, "estimated_minutes": restaurant["delivery_minutes"]} if restaurant else {"error": "restaurant_not_found"}

@mcp.tool()
def get_user_preferences() -> object:
    """Return MCP-side preferences (demonstration: caller-owned preferences should be supplied by the client)."""
    return {"dietary": [], "allergens": [], "note": "No server preference record configured"}

asgi_app = mcp.streamable_http_app()

async def authenticated_app(scope, receive, send):
    if scope["type"] not in ("http", "websocket"):
        await asgi_app(scope, receive, send)
        return
    headers = dict(scope.get("headers", []))
    authorization = headers.get(b"authorization", b"").decode()
    if not authorization.startswith("Bearer "):
        await send({"type": "http.response.start", "status": 401, "headers": [(b"content-type", b"text/plain")]})
        await send({"type": "http.response.body", "body": b"Bearer authentication required"})
        return
    try:
        jwt.decode(authorization[7:], JWT_SECRET, algorithms=["HS256"])
    except Exception:
        await send({"type": "http.response.start", "status": 401, "headers": [(b"content-type", b"text/plain")]})
        await send({"type": "http.response.body", "body": b"Invalid or expired bearer token"})
        return
    await asgi_app(scope, receive, send)

if __name__ == "__main__":
    uvicorn.run(authenticated_app, host="0.0.0.0", port=8001)
