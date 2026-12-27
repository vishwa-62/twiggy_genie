import os
from datetime import datetime, timedelta, timezone
from typing import Optional

import jwt
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from passlib.context import CryptContext
from pydantic import BaseModel
from sqlalchemy import (Column, Float, ForeignKey, Integer, String, Text, create_engine,
                        select)
from sqlalchemy.orm import declarative_base, Session, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./twiggy.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {})
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)
Base = declarative_base()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
JWT_SECRET = os.getenv("JWT_SECRET", "development-only-secret")

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)

class Restaurant(Base):
    __tablename__ = "restaurants"
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    city = Column(String, nullable=False)
    cuisine = Column(String, nullable=False)
    rating = Column(Float, default=0)
    delivery_minutes = Column(Integer, default=30)

class Food(Base):
    __tablename__ = "foods"
    id = Column(String, primary_key=True)
    restaurant_id = Column(String, ForeignKey("restaurants.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text)
    category = Column(String)
    cuisine = Column(String)
    price = Column(Float, nullable=False)
    vegetarian = Column(Integer, default=1)
    vegan = Column(Integer, default=0)
    spice = Column(String)
    allergens = Column(String, default="")
    available = Column(Integer, default=1)
    image = Column(String)

class CartItem(Base):
    __tablename__ = "cart_items"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, nullable=False)
    food_id = Column(String, nullable=False)
    quantity = Column(Integer, default=1)

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, nullable=False)
    address = Column(String, nullable=False)
    total = Column(Float, nullable=False)
    status = Column(String, default="Order Confirmed")
    items = Column(Text)
    created_at = Column(String)

Base.metadata.create_all(engine)

app = FastAPI(title="Twiggy Commerce API", version="1.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def db():
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()

def seed(session: Session):
    if session.scalar(select(Restaurant).limit(1)):
        return
    restaurants = [
        Restaurant(id="r1", name="Saffron Lane", city="Delhi", cuisine="Indian", rating=4.7, delivery_minutes=28),
        Restaurant(id="r2", name="Green Fork", city="Delhi", cuisine="Healthy", rating=4.5, delivery_minutes=24),
        Restaurant(id="r3", name="Chilli & Dosa", city="Mumbai", cuisine="South Indian", rating=4.6, delivery_minutes=31),
    ]
    session.add_all(restaurants)
    session.add_all([
        Food(id="f1", restaurant_id="r1", name="Paneer Tikka Masala", description="Charred paneer in a creamy tomato gravy", category="Main", cuisine="Indian", price=249, vegetarian=1, vegan=0, spice="medium", allergens="dairy", image="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"),
        Food(id="f2", restaurant_id="r2", name="Buddha Bowl", description="Quinoa, greens, roasted vegetables and tahini", category="Bowls", cuisine="Healthy", price=289, vegetarian=1, vegan=1, spice="mild", allergens="sesame", image="https://images.unsplash.com/photo-1547592180-85f173990554"),
        Food(id="f3", restaurant_id="r3", name="Masala Dosa", description="Crisp rice crepe with spiced potato filling", category="Breakfast", cuisine="South Indian", price=190, vegetarian=1, vegan=1, spice="hot", allergens="", image="https://images.unsplash.com/photo-1668236543090-82eba5ee5976"),
        Food(id="f4", restaurant_id="r3", name="Idli Sambar", description="Steamed rice cakes with lentil vegetable sambar", category="Breakfast", cuisine="South Indian", price=160, vegetarian=1, vegan=1, spice="medium", allergens="", image="https://images.unsplash.com/photo-1589301760014-d929f3979dbc"),
    ])
    session.commit()

@app.on_event("startup")
def startup():
    with SessionLocal() as session:
        seed(session)

class Register(BaseModel):
    name: str
    email: str
    password: str

class Login(BaseModel):
    email: str
    password: str

def auth(authorization: Optional[str] = Header(default=None), session: Session = Depends(db)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Authentication required")
    try:
        payload = jwt.decode(authorization[7:], JWT_SECRET, algorithms=["HS256"])
        user = session.get(User, int(payload["sub"]))
        if not user:
            raise HTTPException(401, "Invalid user")
        return user
    except Exception as exc:
        raise HTTPException(401, "Expired or invalid token") from exc

@app.post("/api/auth/register")
def register(data: Register, session: Session = Depends(db)):
    if session.scalar(select(User).where(User.email == data.email)):
        raise HTTPException(409, "Email already registered")
    user = User(name=data.name, email=data.email, password_hash=pwd_context.hash(data.password))
    session.add(user)
    session.commit()
    session.refresh(user)
    token = jwt.encode({"sub": str(user.id), "exp": datetime.now(timezone.utc) + timedelta(days=7)}, JWT_SECRET, algorithm="HS256")
    return {"token": token, "user": {"id": user.id, "name": user.name, "email": user.email}}

@app.post("/api/auth/login")
def login(data: Login, session: Session = Depends(db)):
    user = session.scalar(select(User).where(User.email == data.email))
    if not user or not pwd_context.verify(data.password, user.password_hash):
        raise HTTPException(401, "Invalid credentials")
    token = jwt.encode({"sub": str(user.id), "exp": datetime.now(timezone.utc) + timedelta(days=7)}, JWT_SECRET, algorithm="HS256")
    return {"token": token, "user": {"id": user.id, "name": user.name, "email": user.email}}

@app.get("/api/restaurants")
def restaurants(city: Optional[str] = None, session: Session = Depends(db)):
    stmt = select(Restaurant)
    if city:
        stmt = stmt.where(Restaurant.city == city)
    return [dict(id=r.id, name=r.name, city=r.city, cuisine=r.cuisine, rating=r.rating, delivery_minutes=r.delivery_minutes) for r in session.scalars(stmt)]

@app.get("/api/foods")
def foods(query: Optional[str] = None, vegetarian: Optional[bool] = None, max_price: Optional[float] = None, allergen: Optional[str] = None, session: Session = Depends(db)):
    stmt = select(Food)
    if query:
        stmt = stmt.where(Food.name.ilike(f"%{query}%"))
    if vegetarian:
        stmt = stmt.where(Food.vegetarian == 1)
    if max_price:
        stmt = stmt.where(Food.price <= max_price)
    items = session.scalars(stmt)
    result = []
    for f in items:
        allergens = {x.strip().lower() for x in (f.allergens or "").split(",") if x.strip()}
        if allergen and allergen.lower() in allergens:
            continue
        result.append(dict(id=f.id, restaurant_id=f.restaurant_id, name=f.name, description=f.description, category=f.category, cuisine=f.cuisine, price=f.price, vegetarian=bool(f.vegetarian), vegan=bool(f.vegan), spice=f.spice, allergens=list(allergens), available=bool(f.available), image=f.image))
    return result

class CartAdd(BaseModel):
    food_id: str
    quantity: int = 1

@app.get("/api/cart")
def get_cart(user: User = Depends(auth), session: Session = Depends(db)):
    items = session.scalars(select(CartItem).where(CartItem.user_id == user.id))
    enriched = []
    for item in items:
        food = session.get(Food, item.food_id)
        if food:
            enriched.append({"id": item.id, "food_id": food.id, "name": food.name, "price": food.price, "quantity": item.quantity, "image": food.image})
    return enriched

@app.post("/api/cart")
def add_cart(data: CartAdd, user: User = Depends(auth), session: Session = Depends(db)):
    food = session.get(Food, data.food_id)
    if not food or not food.available:
        raise HTTPException(404, "Food unavailable")
    item = session.scalar(select(CartItem).where(CartItem.user_id == user.id, CartItem.food_id == data.food_id))
    if item:
        item.quantity += max(1, data.quantity)
    else:
        session.add(CartItem(user_id=user.id, food_id=data.food_id, quantity=max(1, data.quantity)))
    session.commit()
    return {"ok": True}

@app.delete("/api/cart/{item_id}")
def remove_cart(item_id: int, user: User = Depends(auth), session: Session = Depends(db)):
    item = session.get(CartItem, item_id)
    if not item or item.user_id != user.id:
        raise HTTPException(404, "Cart item not found")
    session.delete(item)
    session.commit()
    return {"ok": True}

class OrderCreate(BaseModel):
    address: str
    confirmed_cart_hash: str

@app.post("/api/orders")
def create_order(data: OrderCreate, user: User = Depends(auth), session: Session = Depends(db)):
    cart = session.scalars(select(CartItem).where(CartItem.user_id == user.id)).all()
    if not cart:
        raise HTTPException(400, "Cart is empty")
    items = []
    total = 0
    for ci in cart:
        food = session.get(Food, ci.food_id)
        if not food or not food.available:
            raise HTTPException(409, f"{ci.food_id} is unavailable")
        total += food.price * ci.quantity
        items.append({"food_id": food.id, "name": food.name, "quantity": ci.quantity, "price": food.price})
    order = Order(user_id=user.id, address=data.address, total=round(total + 49 + total * .05, 2), status="Order Confirmed", items=str(items), created_at=datetime.now(timezone.utc).isoformat())
    session.add(order)
    for ci in cart:
        session.delete(ci)
    session.commit()
    session.refresh(order)
    return {"id": order.id, "status": order.status, "total": order.total, "address": order.address}

@app.get("/api/orders")
def orders(user: User = Depends(auth), session: Session = Depends(db)):
    return [{"id": o.id, "status": o.status, "total": o.total, "address": o.address, "created_at": o.created_at} for o in session.scalars(select(Order).where(Order.user_id == user.id).order_by(Order.id.desc()))]

@app.get("/api/health")
def health():
    return {"status": "ok", "dataset": "demonstration"}
