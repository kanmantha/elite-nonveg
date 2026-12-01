import { Link, NavLink, Outlet } from 'react-router-dom';
import { Bike, ChevronRight, MapPin, Store } from 'lucide-react';
import { useStore } from '../../app/StoreContext';

export default function RiderLayout() {
  const { state, dispatch } = useStore();

  return (
    <div className="rd-app">
      <header className="rd-header">
        <div className="container rd-header-inner">
          <Link to="/" className="rd-brand"><Bike size={20} /> ELITE <b>RIDER</b></Link>
          <div className="rd-tabs">
            <NavLink to="/rider" end>Assigned orders</NavLink>
            <NavLink to="/rider/performance">Performance</NavLink>
            <NavLink to="/rider/navigation">Navigation</NavLink>
          </div>
          <label className="rd-rider-select">
            <MapPin size={14} />
            <select value={state.activeRider} onChange={(event) => dispatch({ type: 'SET_ACTIVE_RIDER', rider: event.target.value })}>
              {state.riders.map((rider) => (
                <option key={rider.id} value={rider.name}>{rider.name}</option>
              ))}
            </select>
            <ChevronRight size={14} />
          </label>
        </div>
      </header>
      <main className="container rd-main">
        <Outlet />
      </main>
      <footer className="rd-footer">
        <span>Delivery confirmation and navigation are demo workflows.</span>
        <Link to="/"><Store size={14} /> Storefront</Link>
      </footer>
    </div>
  );
}
