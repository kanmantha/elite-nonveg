import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import { useStore } from '../../app/StoreContext';

const SORTS = [
  { value: 'popular', label: 'Default sorting' },
  { value: 'rating', label: 'Sort by average rating' },
  { value: 'new', label: 'Sort by latest' },
  { value: 'price-asc', label: 'Sort by price: low to high' },
  { value: 'price-desc', label: 'Sort by price: high to low' },
];

const CAT_SLUGS = {
  chicken: 'Chicken', mutton: 'Mutton', fish: 'Fish', seafood: 'Sea Food', 'sea-food': 'Sea Food',
  'fresh-water': 'Fresh Water', prawns: 'Prawns', crabs: 'Crabs', eggs: 'Eggs',
  'ready-to-cook': 'Ready to cook', 'bulk-business-orders': 'Bulk Business Orders',
};

export default function ShopPage() {
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState('popular');
  const [maxPrice, setMaxPrice] = useState(2000);
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const q = (params.get('q') || '').toLowerCase();
  const catParam = (params.get('category') || '').toLowerCase();
  const activeCat = CAT_SLUGS[catParam] || (catParam ? catParam : '');

  useEffect(() => { window.scrollTo(0, 0); }, [catParam, q]);

  const categories = useMemo(() => {
    const counts = {};
    state.products.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0]));
  }, [state.products]);

  const products = useMemo(() => {
    let list = state.products.filter((p) => {
      const text = `${p.name} ${p.category} ${p.subcategory} ${p.sku}`.toLowerCase();
      const catOk = !activeCat || p.category.toLowerCase() === activeCat.toLowerCase() || (activeCat === 'Fish' && ['Fresh Water', 'Sea Food', 'Prawns', 'Crabs'].includes(p.category));
      return (!q || text.includes(q)) && catOk && p.price <= maxPrice;
    });
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'new') list = [...list].reverse();
    else list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [state.products, q, activeCat, maxPrice, sort]);

  const setCat = (name) => {
    const next = new URLSearchParams(params);
    if (!name) next.delete('category'); else next.set('category', name.toLowerCase().replace(/ /g, '-'));
    setParams(next);
  };

  return (
    <div className="en-shop-page">
      <div className="sf-page-banner">
        <div className="container">
          <div className="sf-breadcrumbs"><Link to="/">Home</Link> / <span>{activeCat || 'Shop'}</span></div>
          <h1>{activeCat || 'Shop'}</h1>
          <p>Fresh, hygienic non-veg products cleaned and packed on order.</p>
        </div>
      </div>

      <div className="container sf-shop-layout">
        <aside className={`sf-filters ${showFilters ? 'is-open' : ''}`}>
          <div className="sf-filter-block">
            <label>Product Categories</label>
            <ul className="en-cat-list">
              <li><button className={!activeCat ? 'active' : ''} onClick={() => setCat('')}>All Products <span>{state.products.length}</span></button></li>
              {categories.map(([name, count]) => (
                <li key={name}><button className={activeCat.toLowerCase() === name.toLowerCase() ? 'active' : ''} onClick={() => setCat(name)}>{name} <span>{count}</span></button></li>
              ))}
            </ul>
          </div>
          <div className="sf-filter-block">
            <label>Filter by price</label>
            <input type="range" min="50" max="2000" step="50" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ width: '100%' }} />
            <div className="row-between" style={{ fontSize: 13, color: '#666', marginTop: 8 }}><span>Up to</span><b>₹{maxPrice}</b></div>
          </div>
          <div className="sf-filter-block">
            <label>Stock status</label>
            <div className="subtle">All products shown. Out-of-stock items are marked on cards.</div>
          </div>
        </aside>

        <div className="sf-shop-results">
          <div className="en-shop-toolbar">
            <div className="subtle">Showing {products.length} results{q ? ` for “${q}”` : ''}</div>
            <div className="row" style={{ gap: 10 }}>
              <button className="btn btn-outline btn-sm only-mobile" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={14} /> Filters</button>
              <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: 220 }}>
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <div className="en-view-toggle hide-mobile">
                <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Grid"><LayoutGrid size={16} /></button>
                <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="List"><List size={16} /></button>
              </div>
            </div>
          </div>

          {products.length ? (
            <div className={view === 'grid' ? 'sf-product-grid sf-product-grid-shop' : 'en-product-list'}>
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty"><b>No products found</b><p className="muted">Try a different category or price range.</p><button className="btn btn-outline btn-sm" onClick={() => { setParams({}); setMaxPrice(2000); }}>Clear filters</button></div>
          )}
        </div>
      </div>
    </div>
  );
}
