import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Bot, MapPin, Search, ShoppingBag, Star, Clock, Plus, Minus, X } from 'lucide-react'
import './styles.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App(){
  const [foods,setFoods]=useState([])
  const [restaurants,setRestaurants]=useState([])
  const [cart,setCart]=useState([])
  const [token,setToken]=useState(localStorage.getItem('twiggy_token'))
  const [query,setQuery]=useState('')
  const [chat,setChat]=useState([])
  const [message,setMessage]=useState('')
  const [cartOpen,setCartOpen]=useState(false)
  const [loading,setLoading]=useState(true)

  async function load(){
    setLoading(true)
    const [f,r]=await Promise.all([fetch(`${API}/api/foods`).then(r=>r.json()),fetch(`${API}/api/restaurants`).then(r=>r.json())])
    setFoods(f); setRestaurants(r); setLoading(false)
  }
  async function loadCart(){
    if(!token) return
    const r=await fetch(`${API}/api/cart`,{headers:{Authorization:`Bearer ${token}`}})
    if(r.ok) setCart(await r.json())
  }
  useEffect(()=>{load()},[])
  useEffect(()=>{loadCart()},[token])

  async function add(food){
    if(!token){setChat(c=>[...c,{role:'assistant',text:'Please register or log in before adding items.'}]); return}
    await fetch(`${API}/api/cart`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({food_id:food.id,quantity:1})})
    loadCart()
  }
  async function registerDemo(){
    const r=await fetch(`${API}/api/auth/register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Twiggy Guest',email:`guest${Date.now()}@example.com`,password:'guest123'})})
    const data=await r.json()
    if(data.token){localStorage.setItem('twiggy_token',data.token);setToken(data.token)}
  }
  function sendChat(e){
    e.prevent?.prevent()
    if(!message.trim()) return
    const text=message.trim(); setMessage('')
    setChat(c=>[...c,{role:'user',text}])
    const lower=text.toLower;
    const matches=foods.filter(f=>{
      if(lower().includes('vegetarian')&&!f.vegetarian)return false
      if(lower().includes('vegan')&&!f.vegan)return false
      if(/under ₹?(\d+)/.test(lower())){
        const n=Number(lower().match(/under ₹?(\d+)/)[1]); if(f.price>n)return false
      }
      return true
    })
    setTimeout(()=>setChat(c=>[...c,{role:'assistant',text:matches.length?`I found ${matches.length} verified option(s). Please review allergens and availability before checkout.`:'No verified item matches these constraints. Try widening the budget or dietary filters.',tool:'search_food_items',matches:matches.slice(0,3)}]),300)
  }
  const filtered=foods.filter(f=>!query||(`${f.name} ${f.cuisine}`.toLowerCase().includes(query.toLowerCase())))

  return <div>
    <nav><div className="brand"><span className="brandmark">T</span><b>Twiggy <em>Genie</em></b></div>
      <div className="navlinks"><a>Discover</a><a>Restaurants</a><a>Orders</a></div>
      <div className="navactions"><button className="location"><MapPin size={16}/>Delhi</button>{token?<button className="bag" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/>{cart.length}</button>:<button className="login" onClick={registerDemo}>Guest login</button>}</div>
    </nav>
    <main>
      <section className="hero">
        <div className="heroText"><p className="eyebrow">YOUR AI FOOD COMPANION</p><h1>Craving something?<br/><span>Ask Genie.</span></h1><p>Discover exactly what you want, with every dietary constraint respected.</p>
          <div className="search"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dosa, biryani, vegan..."/><button>Search</button></div>
        </div>
        <div className="genieCard"><div className="orb"><Bot/></div><h3>Hi, I’m Genie!</h3><p>Tell me your cravings, budget and allergies.</p><button onClick={()=>document.getElementById('chat')?.scrollIntoView({behavior:'smooth'})}>Chat with Genie</button></div>
      </section>
      <section className="section"><div className="sectionHead"><div><p>HANDPICKED NEAR YOU</p><h2>Featured restaurants</h2></div></div>
        <div className="restaurantGrid">{restaurants.map(r=><article className="restaurant" key={r.id}><div className={`restPhoto rest${r.id.slice(-1)}`}><b>{r.cuisine}</b></div><div><h3>{r.name}</h3><div className="meta"><span><Star size={14} fill="currentColor"/>{r.rating}</span><span><Clock size={14}/>{r.delivery_minutes} min</span></div></div></article>)}</div>
      </section>
      <section className="section"><div className="sectionHead"><div><p>CURATED FOR YOU</p><h2>Popular right now</h2></div></div>
        {loading?<div className="foodGrid">{[1,2,3,4].map(i=> <div className="skeleton" key={i}/>)}</div>:<div className="foodGrid">{filtered.map(f=><article className="food" key={f.id}><img src={f.image} alt={f.name}/><div className="foodBody"><div className="badges">{f.vegetarian&&<span className="veg">VEG</span>} {f.vegan&&<span>VEGAN</span>}</div><h3>{f.name}</h3><p>{f.description}</p><div className="foodFoot"><b>₹{f.price}</b><button onClick={()=>add(f)}><Plus size={18}/>Add</button></div></div></article>)}</div>}
      </section>
      <section className="chatSection" id="chat"><div className="chatTitle"><div className="orb small"><Bot/></div><div><h2>Chat with Genie</h2><p>MCP-powered recommendations</p></div></div><div className="chatWindow">
        {chat.length===0&&<div className="prompts">{['Find spicy vegetarian food under ₹300','Find vegan food without dairy','Track my latest order'].map(p=> <button key={p} onClick={()=>setMessage(p)}>{p}</button>)}</div>}
        {chat.map((m,i)=><div key={i} className={`message ${m.role}`}><div>{m.text}</div>{m.matches&&<div className="miniCards">{m.matches.map(f=><button key={f.id} onClick={()=>add(f)}><b>{f.name}</b><span>₹{f.price}</span></button>)}</div>}</div>)}
        <form onSubmit={sendChat}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask about food, budgets, allergies..."/><button>Send</button></form>
      </div></section>
    </main>
    {cartOpen&&<aside className="cartDrawer"><div className="cartHead"><h2>Your cart</h2><button onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length?cart.map(i=><div className="cartItem" key={i.id}><img src={i.image}/><div><b>{i.name}</b><p>₹{i.price} × {i.quantity}</p></div></div>):<p className="empty">Your cart is waiting for something delicious.</p>}<button className="checkout" onClick={()=>alert('Review and confirm in the full checkout flow.')}>Review checkout</button></aside>}
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
