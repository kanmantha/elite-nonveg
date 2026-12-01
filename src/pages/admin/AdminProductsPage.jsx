import { useState } from 'react';
import { ImageIcon, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField, TextAreaField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { CATEGORIES } from '../../data/categories';
import { money } from '../../utils/format';

const IMAGE_OPTIONS = [
  ...CATEGORIES.map((category) => `/images/categories/${category.id}.jpg`),
  '/images/products/chicken-biryani.jpg',
  '/images/products/boneless-chicken.jpg',
  '/images/products/whole-chicken.jpg',
  '/images/products/mutton-biryani.jpg',
  '/images/products/seer-fish.jpg',
  '/images/products/white-prawns.jpg',
  '/images/products/chicken-pickle.jpg',
  '/images/products/cooked-food.jpg',
];

const EMPTY_PRODUCT = {
  name: '',
  sku: '',
  category: 'Chicken',
  subcategory: '',
  price: 199,
  mrp: 249,
  unit: '500 g',
  stock: 20,
  lowThreshold: 10,
  badge: '',
  status: 'Active',
  prebook: false,
  image: '/images/products/chicken-biryani.jpg',
  description: '',
  weightsText: '500 g,1 kg',
  cuttingText: 'Curry Cut,Biryani Cut',
};

const parseWeights = (text) => String(text || '').split(',').map((label) => label.trim()).filter(Boolean).map((label) => ({ label, multiplier: /kg/i.test(label) ? 2 : 1 }));
const parseCutting = (text) => String(text || '').split(',').map((entry) => entry.trim()).filter(Boolean).map((entry) => {
  const [name, extra = '0', prep = '0'] = entry.split('|').map((value) => value.trim());
  return { name, extra: Number(extra) || 0, prep: Number(prep) || 0 };
});

export default function AdminProductsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [editing, setEditing] = useState(null);

  const products = state.products.filter((product) => {
    const text = `${product.name} ${product.sku} ${product.category}`.toLowerCase();
    return (!search || text.includes(search.toLowerCase())) && (!category || product.category === category);
  });

  const openNew = () => setEditing({ ...EMPTY_PRODUCT, id: `EN-${Date.now().toString().slice(-3)}` });
  const openEdit = (product) => setEditing({
    ...product,
    weightsText: product.weights.map((weight) => weight.label).join(', '),
    cuttingText: product.cutting.map((cut) => `${cut.name}|${cut.extra}|${cut.prep}`).join(', '),
  });

  const save = (event) => {
    event.preventDefault();
    if (!editing.name.trim() || !editing.sku.trim()) return notify('Name and SKU are required');
    const { weightsText, cuttingText, ...rest } = editing;
    const record = {
      ...rest,
      rating: rest.rating || 4.5,
      reviews: rest.reviews || 0,
      mrp: Number(rest.mrp) || Number(rest.price) + 30,
      price: Number(rest.price),
      stock: Number(rest.stock),
      lowThreshold: Number(rest.lowThreshold),
      weights: parseWeights(weightsText),
      cutting: parseCutting(cuttingText),
      highlights: rest.highlights || ['Fresh-cut on order', 'Hygienically packed'],
    };
    dispatch({ type: 'UPSERT', collection: 'products', item: record });
    notify(`Saved ${record.name}`);
    setEditing(null);
  };

  const remove = (product) => {
    if (!window.confirm(`Delete ${product.name} from the catalogue?`)) return;
    dispatch({ type: 'DELETE', collection: 'products', id: product.id });
    notify(`${product.name} deleted`);
  };

  return (
    <div className="ad-products-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Catalogue</div>
          <h1 className="ad-page-title">All products</h1>
          <p className="muted">{state.products.length} products · edit prices, stock, cutting options and status.</p>
        </div>
        <button className="btn" onClick={openNew}><Plus size={16} /> Add product</button>
      </div>

      <div className="ad-toolbar">
        <label className="ad-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or SKU" /></label>
        <select className="select" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
        </select>
        <span className="badge">{products.length} shown</span>
      </div>

      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Pre-book</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="ad-product-cell">
                      <img src={product.image} alt="" />
                      <div><b>{product.name}</b><small>{product.sku} · {product.id}</small></div>
                    </div>
                  </td>
                  <td>{product.category}<div className="subtle">{product.subcategory}</div></td>
                  <td><b>{money(product.price)}</b><div className="subtle">MRP {money(product.mrp)}</div></td>
                  <td>
                    <span className={product.stock <= product.lowThreshold ? 'ad-stock-low' : ''}>{product.stock}</span>
                    <div className="subtle">Low at {product.lowThreshold}</div>
                  </td>
                  <td>{product.prebook ? <span className="badge badge-amber">Yes</span> : '—'}</td>
                  <td><StatusBadge value={product.status} /></td>
                  <td>
                    <div className="ad-row-actions">
                      <button className="icon-btn" onClick={() => openEdit(product)} aria-label={`Edit ${product.name}`}><Pencil size={15} /></button>
                      <button className="icon-btn danger" onClick={() => remove(product)} aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {editing && (
        <Modal
          title={state.products.some((item) => item.id === editing.id) ? 'Edit product' : 'Add product'}
          subtitle="Changes are saved to browser storage and reflected on the storefront."
          wide
          onClose={() => setEditing(null)}
          footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="product-form" type="submit">Save product</button></>}
        >
          <form id="product-form" className="ad-form-grid" onSubmit={save}>
            <InputField label="Product name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required />
            <InputField label="SKU" value={editing.sku} onChange={(event) => setEditing({ ...editing, sku: event.target.value.toUpperCase() })} required />
            <SelectField label="Category" value={editing.category} onChange={(event) => setEditing({ ...editing, category: event.target.value })} options={CATEGORIES.map((item) => item.name)} />
            <InputField label="Subcategory" value={editing.subcategory} onChange={(event) => setEditing({ ...editing, subcategory: event.target.value })} />
            <InputField label="Price (₹)" type="number" min="0" value={editing.price} onChange={(event) => setEditing({ ...editing, price: event.target.value })} />
            <InputField label="MRP (₹)" type="number" min="0" value={editing.mrp} onChange={(event) => setEditing({ ...editing, mrp: event.target.value })} />
            <InputField label="Unit" value={editing.unit} onChange={(event) => setEditing({ ...editing, unit: event.target.value })} />
            <InputField label="Stock" type="number" min="0" value={editing.stock} onChange={(event) => setEditing({ ...editing, stock: event.target.value })} />
            <InputField label="Low-stock threshold" type="number" min="0" value={editing.lowThreshold} onChange={(event) => setEditing({ ...editing, lowThreshold: event.target.value })} />
            <InputField label="Badge" value={editing.badge} onChange={(event) => setEditing({ ...editing, badge: event.target.value })} placeholder="Bestseller, Limited…" />
            <SelectField label="Status" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value })} options={['Active', 'Paused', 'Out of stock']} />
            <label className="field">
              <span>Product image</span>
              <div className="ad-image-picker">
                <img src={editing.image} alt="Selected product" />
                <select className="select" value={editing.image} onChange={(event) => setEditing({ ...editing, image: event.target.value })}>
                  {[...new Set([editing.image, ...IMAGE_OPTIONS])].map((image) => <option key={image} value={image}>{image.split('/').pop()}</option>)}
                </select>
              </div>
            </label>
            <InputField label="Pack sizes" hint="Comma-separated labels" className="span-2" value={editing.weightsText} onChange={(event) => setEditing({ ...editing, weightsText: event.target.value })} placeholder="500 g, 1 kg" />
            <InputField label="Cutting styles" hint="Comma-separated: Name|extra₹|prep minutes" className="span-2" value={editing.cuttingText} onChange={(event) => setEditing({ ...editing, cuttingText: event.target.value })} placeholder="Curry Cut, Biryani Cut, Boneless|40|15" />
            <TextAreaField label="Description" className="span-2" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} />
            <div className="span-2 ad-check-row">
              <label className="checkline"><input type="checkbox" checked={editing.prebook} onChange={(event) => setEditing({ ...editing, prebook: event.target.checked })} /> Fish/seafood pre-book item</label>
              <span className="subtle"><ImageIcon size={13} /> Representative local image</span>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
