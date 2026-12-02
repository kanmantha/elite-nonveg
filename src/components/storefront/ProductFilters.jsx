import { Filter, RotateCcw } from 'lucide-react';
import { money } from '../../utils/format';

export const EMPTY_FILTERS = {
  category: '',
  maxPrice: 1200,
  cut: '',
  prebook: '',
  sort: 'popular',
};

export default function ProductFilters({ filters, onChange, resultCount }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <aside className="sf-filters">
      <div className="row-between">
        <h3 className="panel-title"><Filter size={16} /> Filters</h3>
        <button className="sf-link-button" onClick={() => onChange(EMPTY_FILTERS)}><RotateCcw size={13} /> Reset</button>
      </div>

      <div className="sf-filter-block">
        <label>Category</label>
        <select className="select" value={filters.category} onChange={(event) => set({ category: event.target.value })}>
          <option value="">All categories</option>
          {['Chicken','Mutton','Fish','Fresh Water','Sea Food','Prawns','Crabs','Eggs','Ready to cook','Bulk Business Orders'].map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <div className="sf-filter-block">
        <label>Price up to <b>{money(filters.maxPrice)}</b></label>
        <input
          type="range"
          min="100"
          max="1200"
          step="50"
          value={filters.maxPrice}
          onChange={(event) => set({ maxPrice: Number(event.target.value) })}
        />
      </div>

      <div className="sf-filter-block">
        <label>Preparation / cut</label>
        <select className="select" value={filters.cut} onChange={(event) => set({ cut: event.target.value })}>
          <option value="">Any preparation</option>
          <option value="Biryani Cut">Biryani Cut</option>
          <option value="Curry Cut">Curry Cut</option>
          <option value="Boneless">Boneless</option>
          <option value="Steaks">Steaks</option>
          <option value="Fillet">Fillet</option>
          <option value="Cleaned & Deveined">Cleaned & Deveined</option>
          <option value="Marinated">Marinated</option>
        </select>
      </div>

      <div className="sf-filter-block">
        <label>Delivery</label>
        <div className="sf-radio-list">
          {[
            ['', 'All products'],
            ['same-day', 'Same-day only'],
            ['prebook', 'Fish / seafood pre-book'],
          ].map(([value, label]) => (
            <label key={label} className="checkline">
              <input
                type="radio"
                name="delivery"
                checked={filters.prebook === value}
                onChange={() => set({ prebook: value })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="sf-filter-block">
        <label>Sort by</label>
        <select className="select" value={filters.sort} onChange={(event) => set({ sort: event.target.value })}>
          <option value="popular">Most popular</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="new">Newest first</option>
        </select>
      </div>

      <div className="sf-filter-count">{resultCount} product{resultCount === 1 ? '' : 's'} found</div>
    </aside>
  );
}
