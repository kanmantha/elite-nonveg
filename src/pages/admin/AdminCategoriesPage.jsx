import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import { CATEGORIES, CUTTING_STYLES } from '../../data/categories';
import { money } from '../../utils/format';

export default function AdminCategoriesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [cuts, setCuts] = useState(CUTTING_STYLES);
  const [showCutModal, setShowCutModal] = useState(false);
  const [newCut, setNewCut] = useState({ name: '', category: 'Chicken', extra: 0, prep: 5 });
  const [zoneDraft, setZoneDraft] = useState({ pincode: '', area: '', fee: 39, minimum: 299, sameDay: true, fishPrebook: true });

  const addCut = (event) => {
    event.preventDefault();
    if (!newCut.name.trim()) return notify('Enter a cutting style name');
    setCuts((current) => [...current, { ...newCut, extra: Number(newCut.extra), prep: Number(newCut.prep) }]);
    setNewCut({ name: '', category: 'Chicken', extra: 0, prep: 5 });
    setShowCutModal(false);
    notify('Cutting style added to this session');
  };

  const addZone = (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(zoneDraft.pincode)) return notify('Enter a valid 6-digit pincode');
    dispatch({ type: 'UPSERT', collection: 'pincodes', item: zoneDraft });
    setZoneDraft({ pincode: '', area: '', fee: 39, minimum: 299, sameDay: true, fishPrebook: true });
    notify('Delivery zone saved');
  };

  return (
    <div className="ad-categories-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Catalogue setup</div>
          <h1 className="ad-page-title">Categories & cutting</h1>
          <p className="muted">Manage storefront categories, preparation styles and serviceable pincodes.</p>
        </div>
        <button className="btn" onClick={() => setShowCutModal(true)}><Plus size={16} /> Add cutting style</button>
      </div>

      <section className="panel ad-panel">
        <h3 className="panel-title">Storefront categories</h3>
        <div className="ad-category-grid">
          {CATEGORIES.map((category) => (
            <article className="ad-category-card" key={category.id}>
              <img src={category.image} alt="" />
              <div>
                <b>{category.name}</b>
                <span className="subtle">{category.tagline}</span>
                <small>{state.products.filter((product) => product.category === category.name).length} products</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="ad-two-col">
        <section className="panel ad-panel">
          <div className="row-between">
            <h3 className="panel-title">Cutting styles</h3>
            <span className="badge">{cuts.length} options</span>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Style</th><th>Category</th><th>Extra</th><th>Prep</th><th /></tr></thead>
              <tbody>
                {cuts.map((cut, index) => (
                  <tr key={`${cut.category}-${cut.name}-${index}`}>
                    <td><b>{cut.name}</b></td>
                    <td>{cut.category}</td>
                    <td>{cut.extra ? money(cut.extra) : '—'}</td>
                    <td>{cut.prep ? `${cut.prep} min` : '—'}</td>
                    <td>
                      <button className="icon-btn danger" onClick={() => { setCuts(cuts.filter((_, i) => i !== index)); notify('Removed for this session'); }} aria-label="Delete cutting style">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel ad-panel">
          <h3 className="panel-title">Delivery pincodes</h3>
          <form className="ad-zone-form" onSubmit={addZone}>
            <InputField label="Pincode" maxLength={6} value={zoneDraft.pincode} onChange={(event) => setZoneDraft({ ...zoneDraft, pincode: event.target.value.replace(/\D/g, '') })} />
            <InputField label="Area" value={zoneDraft.area} onChange={(event) => setZoneDraft({ ...zoneDraft, area: event.target.value })} />
            <InputField label="Delivery fee" type="number" value={zoneDraft.fee} onChange={(event) => setZoneDraft({ ...zoneDraft, fee: Number(event.target.value) })} />
            <InputField label="Minimum order" type="number" value={zoneDraft.minimum} onChange={(event) => setZoneDraft({ ...zoneDraft, minimum: Number(event.target.value) })} />
            <label className="checkline"><input type="checkbox" checked={zoneDraft.sameDay} onChange={(event) => setZoneDraft({ ...zoneDraft, sameDay: event.target.checked })} /> Same-day available</label>
            <label className="checkline"><input type="checkbox" checked={zoneDraft.fishPrebook} onChange={(event) => setZoneDraft({ ...zoneDraft, fishPrebook: event.target.checked })} /> Fish pre-book available</label>
            <button className="btn btn-sm" type="submit">Save zone</button>
          </form>
          <div className="table-wrap" style={{ marginTop: 18 }}>
            <table className="table">
              <thead><tr><th>Area</th><th>Pincode</th><th>Fee</th><th>Minimum</th><th /></tr></thead>
              <tbody>
                {state.pincodes.map((zone) => (
                  <tr key={zone.pincode}>
                    <td><b>{zone.area}</b></td>
                    <td>{zone.pincode}</td>
                    <td>{money(zone.fee)}</td>
                    <td>{money(zone.minimum)}</td>
                    <td><button className="icon-btn danger" onClick={() => dispatch({ type: 'DELETE', collection: 'pincodes', id: zone.pincode, key: 'pincode' })} aria-label="Delete zone"><Trash2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {showCutModal && (
        <Modal title="Add cutting style" onClose={() => setShowCutModal(false)} footer={<><button className="btn btn-outline" onClick={() => setShowCutModal(false)}>Cancel</button><button className="btn" form="cut-form" type="submit">Add style</button></>}>
          <form id="cut-form" className="ad-form-grid" onSubmit={addCut}>
            <InputField label="Style name" value={newCut.name} onChange={(event) => setNewCut({ ...newCut, name: event.target.value })} required />
            <SelectField label="Category" value={newCut.category} onChange={(event) => setNewCut({ ...newCut, category: event.target.value })} options={CATEGORIES.map((item) => item.name)} />
            <InputField label="Extra charge (₹)" type="number" value={newCut.extra} onChange={(event) => setNewCut({ ...newCut, extra: event.target.value })} />
            <InputField label="Prep time (mins)" type="number" value={newCut.prep} onChange={(event) => setNewCut({ ...newCut, prep: event.target.value })} />
          </form>
        </Modal>
      )}
    </div>
  );
}
