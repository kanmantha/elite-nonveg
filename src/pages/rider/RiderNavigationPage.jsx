import { useState } from 'react';
import { ClipboardCheck, MapPin, Navigation, Phone, Snowflake, Truck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { DELIVERY_ZONES } from '../../data/categories';

export default function RiderNavigationPage() {
  const { state } = useStore();
  const notify = useToast();
  const [selected, setSelected] = useState(DELIVERY_ZONES[0].pincode);
  const zone = DELIVERY_ZONES.find((item) => item.pincode === selected);
  const stops = state.orders.slice(0, 4);

  return (
    <div className="rd-page">
      <div className="rd-page-head">
        <div>
          <div className="eyebrow">Route planner</div>
          <h1 className="rd-title">Navigation & handover</h1>
          <p className="muted">Plan your zone and follow the cold-chain checklist before each delivery.</p>
        </div>
      </div>

      <div className="rd-nav-grid">
        <section className="panel rd-panel">
          <h3 className="panel-title"><MapPin size={16} /> Choose delivery zone</h3>
          <div className="rd-zone-list">
            {DELIVERY_ZONES.map((item) => (
              <button key={item.pincode} className={selected === item.pincode ? 'active' : ''} onClick={() => setSelected(item.pincode)}>
                <span><b>{item.area}</b><small>{item.pincode} · {item.sameDay ? 'Same-day' : 'Pre-book'}</small></span>
                <Navigation size={15} />
              </button>
            ))}
          </div>
          <div className="rd-map-preview">
            <div className="rd-map-grid" />
            <div className="rd-map-pin"><MapPin size={24} /><span>{zone?.area} · {zone?.pincode}</span></div>
          </div>
          <a
            className="btn btn-block"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${zone?.area}, Hyderabad`)}`}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation size={16} /> Open in Google Maps
          </a>
        </section>

        <div>
          <section className="panel rd-panel">
            <h3 className="panel-title"><ClipboardCheck size={16} /> Cold-chain checklist</h3>
            <ul className="sf-check-list">
              <li><Snowflake size={16} /> Insulated box and gel packs packed</li>
              <li><Truck size={16} /> Vehicle pre-cooled before pickup</li>
              <li><ClipboardCheck size={16} /> Order label matched to customer name</li>
              <li><Phone size={16} /> Customer contacted on arrival</li>
            </ul>
            <button className="btn btn-sm btn-outline" onClick={() => notify('Checklist completed in demo mode')}>Mark checklist complete</button>
          </section>

          <section className="panel rd-panel" style={{ marginTop: 20 }}>
            <h3 className="panel-title">Today's stops</h3>
            <div className="rd-stop-list">
              {stops.map((order, index) => (
                <div className="rd-stop" key={order.id}>
                  <span>{index + 1}</span>
                  <div><b>{order.customer}</b><small>{order.address} · {order.slot}</small></div>
                  <StatusBadgeSimple value={order.status} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatusBadgeSimple({ value }) {
  return <span className="badge badge-green">{value}</span>;
}
