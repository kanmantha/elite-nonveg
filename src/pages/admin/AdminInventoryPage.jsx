import { useState } from 'react';
import { AlertTriangle, Minus, PackageCheck, Plus, Search } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';

export default function AdminInventoryPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [search, setSearch] = useState('');
  const [view, setView] = useState('All');

  const products = state.products.filter((product) => {
    const text = `${product.name} ${product.sku} ${product.category}`.toLowerCase();
    const matchesSearch = !search || text.includes(search.toLowerCase());
    const matchesView = view === 'All' || (view === 'Low stock' ? product.stock <= product.lowThreshold : product.stock > product.lowThreshold);
    return matchesSearch && matchesView;
  });

  const low = state.products.filter((product) => product.stock <= product.lowThreshold);
  const out = state.products.filter((product) => product.stock <= 0);

  const adjust = (product, amount) => {
    const stock = Math.max(0, product.stock + amount);
    dispatch({ type: 'UPSERT', collection: 'products', item: { ...product, stock }, auditDetail: `Stock adjusted for ${product.name}` });
    dispatch({ type: 'UPSERT', collection: 'inventoryLedger', item: { id: Date.now() + Math.random(), date: new Date().toISOString().slice(0,10), product: product.name, type: 'Adjustment', qty: amount, ref: 'INV-ADJ', by: state.adminRole, balance: stock }, audit: false });
    notify(`${product.name} stock set to ${stock}`);
  };

  return (
    <div className="ad-inventory-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Catalogue operations</div>
          <h1 className="ad-page-title">Inventory & stock</h1>
          <p className="muted">Live stock levels from the storefront catalogue. Adjustments reflect immediately at checkout.</p>
        </div>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Total SKUs</span><strong>{state.products.length}</strong><span className="badge">Across 7 categories</span></article>
        <article className="ad-stat-card"><span className="muted">Healthy stock</span><strong>{state.products.length - low.length}</strong><span className="badge badge-green">Available</span></article>
        <article className="ad-stat-card"><span className="muted">Low stock</span><strong>{low.length}</strong><span className="badge badge-amber">Needs attention</span></article>
        <article className="ad-stat-card"><span className="muted">Out of stock</span><strong>{out.length}</strong><span className="badge badge-red">Action now</span></article>
      </div>

      <div className="ad-toolbar">
        <label className="ad-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search product or SKU" /></label>
        <div className="ad-tabs">
          {['All', 'Low stock', 'Healthy'].map((option) => (
            <button key={option} className={view === option ? 'active' : ''} onClick={() => setView(option)}>{option}</button>
          ))}
        </div>
      </div>

      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Low at</th><th>Status</th><th>Adjust</th></tr></thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="ad-product-cell">
                      <img src={product.image} alt="" />
                      <div><b>{product.name}</b><small>{product.sku}</small></div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td><b className={product.stock <= product.lowThreshold ? 'ad-stock-low' : ''}>{product.stock}</b></td>
                  <td>{product.lowThreshold}</td>
                  <td><StatusBadge value={product.stock <= 0 ? 'Out of stock' : product.stock <= product.lowThreshold ? 'Low' : 'Active'} tone={product.stock <= 0 ? 'badge-red' : product.stock <= product.lowThreshold ? 'badge-amber' : 'badge-green'} /></td>
                  <td>
                    <div className="ad-row-actions">
                      <button className="icon-btn" onClick={() => adjust(product, -1)} aria-label="Decrease stock"><Minus size={14} /></button>
                      <button className="icon-btn" onClick={() => adjust(product, 1)} aria-label="Increase stock"><Plus size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel ad-panel" style={{ marginTop: 20 }}>
        <h3 className="panel-title"><AlertTriangle size={16} /> Restock suggestions</h3>
        <div className="ad-report-list" style={{ marginTop: 14 }}>
          {low.slice(0, 5).map((product) => (
            <div className="ad-report-row" key={product.id}>
              <span><PackageCheck size={15} /> {product.name} — {product.stock} left</span>
              <button className="btn btn-sm btn-outline" onClick={() => adjust(product, 20)}>Add 20 units</button>
            </div>
          ))}
          {low.length === 0 && <div className="subtle">All products are above their low-stock threshold.</div>}
        </div>
      </section>
    </div>
  );
}


