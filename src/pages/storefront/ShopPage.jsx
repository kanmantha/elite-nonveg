import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImagePlus, Mic, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import ProductFilters, { EMPTY_FILTERS } from '../../components/storefront/ProductFilters';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';

export default function ShopPage() {
  const { state } = useStore();
  const notify = useToast();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [voiceActive, setVoiceActive] = useState(false);
  const [imageChip, setImageChip] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const category = params.get('category') || '';
    setFilters((current) => ({ ...current, category }));
  }, [params]);

  const query = params.get('q') || '';
  const categoryName = CATEGORIES.find((category) => category.id === filters.category)?.name;

  const products = useMemo(() => {
    let list = state.products.filter((product) => {
      const text = `${product.name} ${product.category} ${product.subcategory} ${product.sku}`.toLowerCase();
      return (
        (!query || text.includes(query.toLowerCase())) &&
        (!categoryName || product.category === categoryName) &&
        product.price <= filters.maxPrice &&
        (!filters.cut || product.cutting.some((item) => item.name === filters.cut)) &&
        (filters.prebook !== 'prebook' || product.prebook) &&
        (filters.prebook !== 'same-day' || !product.prebook)
      );
    });

    switch (filters.sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'new': list = [...list].reverse(); break;
      default: list = [...list].sort((a, b) => b.reviews - a.reviews);
    }
    return list;
  }, [state.products, query, categoryName, filters]);

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return notify('Voice search is not supported in this browser');
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.onstart = () => setVoiceActive(true);
    recognition.onend = () => setVoiceActive(false);
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      setParams({ q: spoken });
      notify(`Searching for “${spoken}”`);
    };
    recognition.start();
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageChip(file.name);
    setParams({ category: 'seafood' });
    notify('Visual search preview: showing similar seafood picks');
  };

  return (
    <div className="sf-shop-page">
      <div className="sf-shop-hero">
        <div className="container">
          <div className="eyebrow">The fresh marketplace</div>
          <h1>Shop fresh, cut your way</h1>
          <p>Browse {state.products.length} products across chicken, mutton, fish, seafood, ready-to-cook meals and pickles.</p>
          <div className="sf-shop-tools">
            <label className="sf-shop-search">
              <Sparkles size={16} />
              <input
                value={query}
                onChange={(event) => setParams(event.target.value ? { q: event.target.value } : {})}
                placeholder="Try ‘boneless chicken’ or ‘prawn pickle’"
              />
              {query && <button onClick={() => setParams({ category: filters.category })} aria-label="Clear search"><X size={15} /></button>}
            </label>
            <button className={`btn btn-outline btn-sm${voiceActive ? ' is-listening' : ''}`} onClick={startVoiceSearch}>
              <Mic size={15} /> {voiceActive ? 'Listening…' : 'Voice search'}
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => imageRef.current?.click()}>
              <ImagePlus size={15} /> Image search
            </button>
            <input ref={imageRef} type="file" accept="image/*" hidden onChange={handleImage} />
            <button className="btn btn-outline btn-sm only-mobile" onClick={() => setShowMobileFilters(!showMobileFilters)}>
              <SlidersHorizontal size={15} /> Filters
            </button>
          </div>
          {imageChip && (
            <div className="sf-image-chip"><ImagePlus size={13} /> Visual match: {imageChip} <button onClick={() => setImageChip('')}><X size={13} /></button></div>
          )}
        </div>
      </div>

      <div className="container sf-shop-layout">
        <div className={showMobileFilters ? 'is-visible' : ''}>
          <ProductFilters filters={filters} onChange={setFilters} resultCount={products.length} />
        </div>
        <div className="sf-shop-results">
          <div className="row-between wrap" style={{ marginBottom: 18 }}>
            <div>
              <h2 className="panel-title">{categoryName || (query ? `Results for “${query}”` : 'All products')}</h2>
              <span className="subtle">Showing {products.length} items · prices inclusive of all taxes</span>
            </div>
            <div className="sf-reco-chip"><Sparkles size={14} /> AI-ranked for freshness and popularity</div>
          </div>

          {products.length > 0 ? (
            <div className="sf-product-grid sf-product-grid-shop">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="empty">
              <Sparkles size={26} />
              <b>No matching products</b>
              <p className="muted">Try widening your price range or clearing a filter.</p>
              <button className="btn btn-outline btn-sm" onClick={() => { setFilters(EMPTY_FILTERS); setParams({}); }}>Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
