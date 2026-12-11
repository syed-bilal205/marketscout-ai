import { useMemo, useState, type FormEvent } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bell, Boxes, ChartNoAxesCombined, CircleHelp, ExternalLink, Filter, LayoutDashboard, Lightbulb, Package, Plus, Search, Settings2, ShoppingBag, Sparkles, Wallet, X } from "lucide-react";

type Product = { id: string; name: string; category: string; purchase_price: number; target_price: number; estimated_costs: number; score: number; source: string; };

const starterProducts: Product[] = [
  { id: "demo-1", name: "Rechargeable LED light", category: "Home & electronics", purchase_price: 650, target_price: 1050, estimated_costs: 100, score: 72, source: "Illustrative sample" },
  { id: "demo-2", name: "Car phone holder", category: "Automotive", purchase_price: 450, target_price: 850, estimated_costs: 80, score: 67, source: "Illustrative sample" },
  { id: "demo-3", name: "Mini rechargeable fan", category: "Electronics", purchase_price: 900, target_price: 1500, estimated_costs: 130, score: 68, source: "Illustrative sample" }
];
const money = (n: number) => "Rs. " + Math.round(n).toLocaleString("en-PK");

function App() {
  const [products, setProducts] = useState(starterProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [showAdd, setShowAdd] = useState(false);
  const [notice, setNotice] = useState("Demo workspace · connect a permitted research source to replace sample data");
  const [form, setForm] = useState({ name: "", category: "Home & electronics", purchase: "500", selling: "850", costs: "80" });

  const visible = useMemo(() => products.filter(p =>
    (category === "All categories" || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  ), [products, category, query]);

  const addProduct = (e: FormEvent) => {
    e.preventDefault();
    const purchase = Number(form.purchase), selling = Number(form.selling), costs = Number(form.costs);
    if (!form.name.trim() || purchase < 0 || selling < 0 || costs < 0) return;
    const margin = selling - purchase - costs;
    const score = Math.max(10, Math.min(95, Math.round(45 + (margin / Math.max(selling, 1)) * 55)));
    setProducts(prev => [{ id: crypto.randomUUID(), name: form.name.trim(), category: form.category, purchase_price: purchase, target_price: selling, estimated_costs: costs, score, source: "Manually added" }, ...prev]);
    setShowAdd(false);
    setForm({ name: "", category: "Home & electronics", purchase: "500", selling: "850", costs: "80" });
    setNotice("Product added. Verify supplier pricing and demand before purchasing stock.");
  };

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><ChartNoAxesCombined size={21}/></div><div><b>MarketScout</b><span>AI COMMERCE DESK</span></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>
        <a className="nav-item active"><LayoutDashboard size={18}/> Overview</a>
        <a className="nav-item" onClick={() => document.getElementById("opportunities")?.scrollIntoView({ behavior: "smooth" })}><Search size={18}/> Discover products</a>
        <a className="nav-item" onClick={() => setNotice("Inventory module is next in the build roadmap.")}><Package size={18}/> Inventory</a>
        <a className="nav-item" onClick={() => setNotice("Sales tracking module is next in the build roadmap.")}><ShoppingBag size={18}/> Sales</a>
        <a className="nav-item" onClick={() => setNotice("Restock recommendations will use your confirmed sales history.")}><Activity size={18}/> Restock planner</a>
      </nav>
      <div className="sidebar-bottom">
        <div className="capital-mini"><span>STARTING CAPITAL</span><b>Rs. 15,000</b><div className="mini-track"><i/></div><small>Rs. 9,000 inventory ceiling</small></div>
        <a className="nav-item" onClick={() => setNotice("Settings and integrations will be added in a later milestone.")}><Settings2 size={18}/> Settings</a>
        <a className="nav-item" onClick={() => setNotice("Help: start by adding a product and entering a verified local purchase price.")}><CircleHelp size={18}/> Help & guide</a>
        <div className="profile"><div className="avatar">MS</div><div><b>My business</b><span>Karachi, Pakistan</span></div><span className="online-dot"/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> Overview</div><div className="top-actions"><span className="market-pill"><i/> Karachi market</span><button className="icon-btn" aria-label="Notifications" onClick={() => setNotice("You're all caught up.")}><Bell size={18}/></button><div className="avatar small">MS</div></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR RESALE COMMAND CENTER</div><h1>Find the next thing <em>worth selling.</em></h1><p>Research carefully. Start small. Let real sales guide your next move.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add product</button></section>

        <div className="notice"><Lightbulb size={17}/><span>{notice}</span><button onClick={() => setNotice("Demo workspace · connect a permitted research source to replace sample data")} aria-label="Dismiss"><X size={15}/></button></div>

        <section className="stats-grid">
          <div className="stat-card capital-card"><div className="stat-top"><span>Available business capital</span><Wallet size={18}/></div><strong>Rs. 15,000</strong><div className="capital-line"><span>Starting capital</span><b>100% unallocated</b></div><div className="progress"><i style={{width:"0%"}}/></div><small>Rs. 9,000 suggested inventory ceiling</small></div>
          <div className="stat-card"><div className="stat-top"><span>Research shortlist</span><Search size={18}/></div><strong>{products.length.toString().padStart(2,"0")}</strong><div className="stat-foot"><span className="muted">Sample & manually added</span></div></div>
          <div className="stat-card"><div className="stat-top"><span>Units in stock</span><Boxes size={18}/></div><strong>—</strong><div className="stat-foot"><span className="muted">Inventory not connected yet</span></div></div>
          <div className="stat-card"><div className="stat-top"><span>Realized net profit</span><ChartNoAxesCombined size={18}/></div><strong>—</strong><div className="stat-foot"><span className="muted">No confirmed sales recorded</span></div></div>
        </section>

        <section className="section-head" id="opportunities"><div><div className="eyebrow">RESEARCH WORKSPACE</div><h2>Product opportunities</h2><p>Illustrative examples to test the workflow — not live Facebook sales data.</p></div><button className="secondary-btn" onClick={() => setNotice("Live research is not connected yet. Add products manually or connect a permitted data source in a future phase.")}><Activity size={16}/> Research sources</button></section>
        <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..."/></div><div className="filter-box"><Filter size={16}/><select value={category} onChange={e => setCategory(e.target.value)}><option>All categories</option>{Array.from(new Set(products.map(p => p.category))).map(c => <option key={c}>{c}</option>)}</select></div><span className="result-count">{visible.length} products</span></div>

        <div className="product-grid" >
          {visible.map(p => {
            const profit = p.target_price - p.purchase_price - p.estimated_costs;
            return <article className="product-card" key={p.id}>
              <div className="product-card-top"><span className="category-tag">{p.category}</span><span className="score"><Sparkles size={13}/>{p.score}/100</span></div>
              <div className="product-title-row"><div className="product-icon"><Package size={22}/></div><div><h3>{p.name}</h3><span className="source-label">{p.source}</span></div></div>
              <div className="price-grid"><div><span>Buy price</span><b>{money(p.purchase_price)}</b></div><div><span>Target sale</span><b>{money(p.target_price)}</b></div></div>
              <div className="profit-row"><div><span>Estimated profit / unit</span><b className={profit >= 0 ? "positive" : "negative"}>{money(profit)}</b></div><span className="profit-icon">{profit >= 0 ? <ArrowUpRight size={17}/> : <ArrowDownRight size={17}/>}</span></div>
              <div className="card-actions"><button onClick={() => setNotice("Before buying " + p.name + ", verify the wholesale price, quality, competitor listings and delivery costs.")}>Review opportunity <ExternalLink size={14}/></button><button className="more-btn" onClick={() => setNotice(p.name + ": estimated costs include " + money(p.estimated_costs) + " per unit. Edit or add a fresh record to update assumptions.")}>Details</button></div>
            </article>;
          })}
          {visible.length === 0 && <div className="empty-state">No products match this search. Try another name or add a product.</div>}
        </div>

        <section className="bottom-grid"><div className="info-panel"><div className="panel-icon"><Lightbulb size={19}/></div><div><h3>Your first buying rule</h3><p>Don't spend the full Rs. 9,000 inventory allowance just because it's available. Validate a few products, inspect quality in person, then buy a tiny test batch.</p></div></div><div className="info-panel ai-panel"><div className="panel-icon"><Sparkles size={19}/></div><div><h3>No AI account yet? That's okay.</h3><p>Core calculations and transparent scoring work without an AI provider. We'll connect an LLM API key later for natural-language research summaries.</p></div></div></section>
        <footer>MarketScout AI <span>·</span> Built for disciplined small-batch reselling <span>·</span> PKR</footer>
      </div>
    </main>

    {showAdd && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowAdd(false); }}><form className="modal" onSubmit={addProduct}><div className="modal-head"><div><div className="eyebrow">PRODUCT RESEARCH</div><h2>Add a product</h2></div><button type="button" className="icon-btn" onClick={() => setShowAdd(false)}><X size={18}/></button></div><label>Product name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="e.g. Rechargeable desk lamp"/></label><label>Category<select value={form.category} onChange={e => setForm({...form,category:e.target.value})}><option>Home & electronics</option><option>Electronics</option><option>Automotive</option><option>Fashion</option><option>Kitchen</option><option>Other</option></select></label><div className="form-row"><label>Purchase price (PKR)<input type="number" min="0" required value={form.purchase} onChange={e => setForm({...form,purchase:e.target.value})}/></label><label>Target selling price<input type="number" min="0" required value={form.selling} onChange={e => setForm({...form,selling:e.target.value})}/></label></div><label>Other estimated costs / unit<input type="number" min="0" value={form.costs} onChange={e => setForm({...form,costs:e.target.value})}/></label><div className="form-hint">Estimated profit per unit: <b>{money(Number(form.selling || 0)-Number(form.purchase || 0)-Number(form.costs || 0))}</b></div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save product</button></div></form></div>}
  </div>;
}

export default App;
