import { useState, useMemo } from "react";
import { ShoppingCart, Search, X, SlidersHorizontal, ChevronDown, Plus, Minus, Tag } from "lucide-react";

const PRODUCTS = [
  { id: 1,  name: "Wireless Noise-Cancelling Headphones", price: 2999, category: "Electronics",  emoji: "🎧", bg: "#E8EAF6" },
  { id: 2,  name: "Men's Slim Fit Kurta",                 price: 449,  category: "Clothing",     emoji: "👕", bg: "#E8F5E9" },
  { id: 3,  name: "Leather Crossbody Bag",                price: 1299, category: "Accessories",  emoji: "👜", bg: "#FFF3E0" },
  { id: 4,  name: "Smart Watch Series 5",                 price: 3499, category: "Electronics",  emoji: "⌚", bg: "#F3E5F5" },
  { id: 5,  name: "Women's Floral Kurti",                 price: 599,  category: "Clothing",     emoji: "👗", bg: "#FCE4EC" },
  { id: 6,  name: "Aviator Sunglasses",                   price: 799,  category: "Accessories",  emoji: "🕶️", bg: "#E3F2FD" },
  { id: 7,  name: "Bluetooth Speaker Portable",          price: 1599, category: "Electronics",  emoji: "🔊", bg: "#E0F7FA" },
  { id: 8,  name: "Denim Jacket Classic",                 price: 1199, category: "Clothing",     emoji: "🧥", bg: "#E8EAF6" },
  { id: 9,  name: "Silver Hoop Earrings Set",             price: 349,  category: "Accessories",  emoji: "💍", bg: "#F9FBE7" },
  { id: 10, name: "USB-C Fast Charger 65W",               price: 899,  category: "Electronics",  emoji: "🔌", bg: "#FFF8E1" },
  { id: 11, name: "Ethnic Printed Saree",                 price: 2299, category: "Clothing",     emoji: "🥻", bg: "#FCE4EC" },
  { id: 12, name: "Canvas Backpack 30L",                  price: 1099, category: "Accessories",  emoji: "🎒", bg: "#E8F5E9" },
  { id: 13, name: "True Wireless Earbuds",                price: 1799, category: "Electronics",  emoji: "🎵", bg: "#F3E5F5" },
  { id: 14, name: "Men's Formal Trousers",                price: 849,  category: "Clothing",     emoji: "👔", bg: "#E3F2FD" },
  { id: 15, name: "Minimalist Wrist Watch",               price: 2499, category: "Accessories",  emoji: "🕰️", bg: "#FFF3E0" },
];

const CATEGORIES = ["All", "Clothing", "Electronics", "Accessories"];
const PRICE_RANGES = [
  { label: "All Prices",    min: 0,    max: Infinity },
  { label: "Under ₹500",    min: 0,    max: 499 },
  { label: "₹500 – ₹1,000", min: 500,  max: 1000 },
  { label: "Above ₹1,000",  min: 1001, max: Infinity },
];
const SORT_OPTIONS = [
  { label: "Default",           value: "default" },
  { label: "Price: Low → High", value: "asc" },
  { label: "Price: High → Low", value: "desc" },
];

export default function ShopMerge() {
  const [search, setSearch]       = useState("");
  const [category, setCategory]   = useState("All");
  const [priceIdx, setPriceIdx]   = useState(0);
  const [sort, setSort]           = useState("default");
  const [cart, setCart]           = useState({});
  const [cartOpen, setCartOpen]   = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const cartCount  = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal  = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === +id);
    return sum + (p ? p.price * qty : 0);
  }, 0);

  const filtered = useMemo(() => {
    const range = PRICE_RANGES[priceIdx];
    let list = PRODUCTS.filter(p => {
      const matchCat  = category === "All" || p.category === category;
      const matchPrc  = p.price >= range.min && p.price <= range.max;
      const matchSrch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchPrc && matchSrch;
    });
    if (sort === "asc")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, category, priceIdx, sort]);

  const addToCart    = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = id => setCart(c => {
    const next = { ...c };
    if (next[id] > 1) next[id]--; else delete next[id];
    return next;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#F8F7F4", fontFamily: "'Outfit', 'Segoe UI', sans-serif" }}>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card-hover { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .card-hover:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }
        .btn-primary { transition: background 0.15s; }
        .btn-primary:hover { background: #2C1654 !important; }
        .filter-pill { cursor: pointer; transition: all 0.15s; user-select: none; }
        .filter-pill:hover { border-color: #3D1F6E !important; }
        input:focus, select:focus { outline: 2px solid #7C4DCC; outline-offset: 1px; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 4px; }
        .qty-btn { transition: background 0.12s; } .qty-btn:hover { background: #EDE8F5 !important; }
        .add-cart-btn { transition: all 0.15s; }
        .add-cart-btn:hover { background: #3D1F6E !important; color: #fff !important; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ background: "#1E0E3A", padding: "0 24px", height: 64, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,0.18)" }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "0 0 auto" }}>
          <div style={{ width: 32, height: 32, background: "#A56DFF", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🛍️</div>
          <span style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>ShopMerge</span>
        </div>

        {/* Search */}
        <div style={{ flex: 1, maxWidth: 480, margin: "0 auto", position: "relative" }}>
          <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9E8BB5" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products…"
            style={{ width: "100%", paddingLeft: 36, paddingRight: search ? 36 : 12, paddingTop: 9, paddingBottom: 9, background: "#2D1857", border: "1px solid #4A2E82", borderRadius: 10, color: "#fff", fontSize: 14 }}
          />
          {search && <X size={14} onClick={() => setSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#9E8BB5", cursor: "pointer" }} />}
        </div>

        {/* Cart */}
        <button onClick={() => setCartOpen(o => !o)} style={{ background: "#3D1F6E", border: "none", borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", position: "relative", color: "#fff", fontSize: 14, fontWeight: 600 }}>
          <ShoppingCart size={18} />
          <span style={{ display: cartCount ? "flex" : "none", position: "absolute", top: -6, right: -6, background: "#F97316", color: "#fff", borderRadius: "50%", width: 20, height: 20, fontSize: 11, fontWeight: 700, alignItems: "center", justifyContent: "center" }}>{cartCount}</span>
          <span style={{ display: "none" }} className="cart-label">Cart</span>
        </button>
      </nav>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px", display: "flex", gap: 24, alignItems: "flex-start" }}>

        {/* ── FILTER SIDEBAR ── */}
        <aside style={{ width: 220, flex: "0 0 220px", position: "sticky", top: 88 }}>
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8E4F0", padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
              <SlidersHorizontal size={16} color="#7C4DCC" />
              <span style={{ fontWeight: 700, fontSize: 15, color: "#1E0E3A" }}>Filters</span>
            </div>

            {/* Category */}
            <div style={{ marginBottom: 22 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#9E8BB5", textTransform: "uppercase", marginBottom: 10 }}>Category</p>
              {CATEGORIES.map(cat => (
                <div key={cat} onClick={() => setCategory(cat)} className="filter-pill"
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, marginBottom: 4, cursor: "pointer", background: category === cat ? "#EDE8F5" : "transparent", border: `1px solid ${category === cat ? "#7C4DCC" : "#E8E4F0"}` }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: category === cat ? "#7C4DCC" : "#D1CAE0" }} />
                  <span style={{ fontSize: 13, fontWeight: category === cat ? 600 : 400, color: category === cat ? "#3D1F6E" : "#555" }}>{cat}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#9E8BB5", textTransform: "uppercase", marginBottom: 10 }}>Price Range</p>
              {PRICE_RANGES.map((range, i) => (
                <div key={i} onClick={() => setPriceIdx(i)} className="filter-pill"
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, marginBottom: 4, cursor: "pointer", background: priceIdx === i ? "#EDE8F5" : "transparent", border: `1px solid ${priceIdx === i ? "#7C4DCC" : "#E8E4F0"}` }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: priceIdx === i ? "#7C4DCC" : "#D1CAE0" }} />
                  <span style={{ fontSize: 13, fontWeight: priceIdx === i ? 600 : 400, color: priceIdx === i ? "#3D1F6E" : "#555" }}>{range.label}</span>
                </div>
              ))}
            </div>

            {/* Reset */}
            {(category !== "All" || priceIdx !== 0 || search) && (
              <button onClick={() => { setCategory("All"); setPriceIdx(0); setSearch(""); }}
                style={{ marginTop: 16, width: "100%", padding: "8px", background: "transparent", border: "1px solid #E8E4F0", borderRadius: 8, fontSize: 12, color: "#9E8BB5", cursor: "pointer", fontWeight: 500 }}>
                Clear all filters
              </button>
            )}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main style={{ flex: 1, minWidth: 0 }}>

          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: 18, color: "#1E0E3A" }}>{filtered.length} Products</span>
              {(category !== "All" || priceIdx !== 0 || search) && (
                <span style={{ marginLeft: 10, fontSize: 13, color: "#9E8BB5" }}>
                  {search && `"${search}"`}{category !== "All" && ` in ${category}`}{priceIdx !== 0 && ` · ${PRICE_RANGES[priceIdx].label}`}
                </span>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ChevronDown size={14} color="#7C4DCC" />
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ fontSize: 13, fontWeight: 500, color: "#3D1F6E", background: "#fff", border: "1px solid #E8E4F0", borderRadius: 8, padding: "7px 12px", cursor: "pointer" }}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1E0E3A", marginBottom: 8 }}>No products found</h2>
              <p style={{ color: "#9E8BB5", fontSize: 14 }}>Try adjusting your filters or searching for something else.</p>
              <button onClick={() => { setCategory("All"); setPriceIdx(0); setSearch(""); }}
                style={{ marginTop: 20, padding: "10px 24px", background: "#7C4DCC", color: "#fff", border: "none", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 18 }}>
              {filtered.map(product => (
                <div key={product.id} className="card-hover"
                  style={{ background: "#fff", borderRadius: 16, border: "1px solid #EEE", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  {/* Product Image */}
                  <div style={{ background: product.bg, height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
                    {product.emoji}
                    <span style={{ position: "absolute", top: 10, right: 10, background: "#1E0E3A", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, letterSpacing: "0.04em" }}>
                      {product.category}
                    </span>
                  </div>

                  {/* Info */}
                  <div style={{ padding: "14px 14px 10px", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#1E0E3A", lineHeight: 1.35 }}>{product.name}</p>
                    <p style={{ fontSize: 18, fontWeight: 700, color: "#7C4DCC", marginTop: "auto" }}>₹{product.price.toLocaleString("en-IN")}</p>
                  </div>

                  {/* Cart Controls */}
                  <div style={{ padding: "0 14px 14px" }}>
                    {cart[product.id] ? (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#EDE8F5", borderRadius: 10, padding: "6px 10px" }}>
                        <button className="qty-btn" onClick={() => removeFromCart(product.id)}
                          style={{ width: 28, height: 28, borderRadius: 7, border: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Minus size={13} color="#7C4DCC" />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: 15, color: "#3D1F6E" }}>{cart[product.id]}</span>
                        <button className="qty-btn" onClick={() => addToCart(product.id)}
                          style={{ width: 28, height: 28, borderRadius: 7, border: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Plus size={13} color="#7C4DCC" />
                        </button>
                      </div>
                    ) : (
                      <button className="add-cart-btn" onClick={() => addToCart(product.id)}
                        style={{ width: "100%", padding: "9px", background: "transparent", border: "2px solid #7C4DCC", borderRadius: 10, color: "#7C4DCC", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                        <ShoppingCart size={14} /> Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200 }} onClick={() => setCartOpen(false)}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
          <div onClick={e => e.stopPropagation()}
            style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 340, background: "#fff", boxShadow: "-4px 0 24px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column" }}>

            {/* Header */}
            <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #F0EDF8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: "#1E0E3A" }}>Your Cart</span>
              <button onClick={() => setCartOpen(false)} style={{ background: "#F0EDF8", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <X size={16} color="#7C4DCC" />
              </button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
              {cartCount === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
                  <p style={{ color: "#9E8BB5", fontSize: 14 }}>Your cart is empty</p>
                </div>
              ) : (
                Object.entries(cart).map(([id, qty]) => {
                  const p = PRODUCTS.find(p => p.id === +id);
                  if (!p) return null;
                  return (
                    <div key={id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #F0EDF8" }}>
                      <div style={{ width: 50, height: 50, borderRadius: 10, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{p.emoji}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 12, fontWeight: 600, color: "#1E0E3A", lineHeight: 1.3, marginBottom: 4 }}>{p.name}</p>
                        <p style={{ fontSize: 13, color: "#7C4DCC", fontWeight: 700 }}>₹{(p.price * qty).toLocaleString("en-IN")}</p>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <button className="qty-btn" onClick={() => removeFromCart(p.id)} style={{ width: 24, height: 24, border: "1px solid #E8E4F0", borderRadius: 6, background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Minus size={11} color="#7C4DCC" />
                        </button>
                        <span style={{ fontSize: 14, fontWeight: 600, color: "#1E0E3A", minWidth: 16, textAlign: "center" }}>{qty}</span>
                        <button className="qty-btn" onClick={() => addToCart(p.id)} style={{ width: 24, height: 24, border: "1px solid #E8E4F0", borderRadius: 6, background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Plus size={11} color="#7C4DCC" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {cartCount > 0 && (
              <div style={{ padding: "16px 20px 24px", borderTop: "1px solid #F0EDF8" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                  <span style={{ color: "#9E8BB5", fontSize: 14 }}>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
                  <span style={{ fontWeight: 700, fontSize: 18, color: "#1E0E3A" }}>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button className="btn-primary" style={{ width: "100%", padding: "13px", background: "#7C4DCC", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                  Checkout
                </button>
                <button onClick={() => setCart({})} style={{ width: "100%", padding: "10px", background: "transparent", border: "none", color: "#9E8BB5", fontSize: 13, cursor: "pointer", marginTop: 8 }}>
                  Clear cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
