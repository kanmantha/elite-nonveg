import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { SEED_NOTIFICATIONS, SEED_STATE, SEED_USER } from '../data/seed';
import { cartKey } from '../utils/pricing';
import { API_URL, api, setToken } from './api';

const STORAGE_KEY = 'elite_nonveg_react_v4';

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Guest Shopper',
    line: 'Flat 402, Example Residency, Madhapur',
    city: 'Hyderabad',
    pincode: '500081',
    phone: '9000000001',
    isDefault: true,
  },
];

function buildInitialState() {
  return {
    ...structuredClone(SEED_STATE),
    cart: [],
    wishlist: [],
    compare: [],
    recentlyViewed: [],
    user: { ...SEED_USER },
    addresses: structuredClone(DEFAULT_ADDRESSES),
    couponCode: '',
    notifications: structuredClone(SEED_NOTIFICATIONS),
    adminRole: 'Owner',
    activeRider: 'Ramesh K.',
  };
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored) return buildInitialState();
    const base = buildInitialState();
    return {
      ...base,
      ...stored,
      settings: { ...base.settings, ...stored.settings },
      user: { ...base.user, ...stored.user },
      compare: stored.compare || [],
      grns: stored.grns || base.grns,
      purchaseReturns: stored.purchaseReturns || base.purchaseReturns,
      supplierPayments: stored.supplierPayments || base.supplierPayments,
      inventoryLedger: stored.inventoryLedger || base.inventoryLedger,
      invoices: stored.invoices || base.invoices,
      creditNotes: stored.creditNotes || base.creditNotes,
      refunds: stored.refunds || base.refunds,
      stockAdjustments: stored.stockAdjustments || base.stockAdjustments,
      auditLogs: stored.auditLogs || base.auditLogs,
      expenses: stored.expenses || base.expenses,
      purchaseOrders: stored.purchaseOrders || base.purchaseOrders,
      suppliers: stored.suppliers || base.suppliers,
    };
  } catch {
    return buildInitialState();
  }
}

const upsert = (list = [], item, key = 'id') => {
  const index = list.findIndex((entry) => entry[key] === item[key]);
  if (index === -1) return [...list, item];
  const next = [...list];
  next[index] = { ...next[index], ...item };
  return next;
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, weight, cutting, quantity = 1 } = action;
      const key = cartKey(product.id, weight, cutting);
      const existing = state.cart.find((line) => line.key === key);
      const cart = existing
        ? state.cart.map((line) =>
            line.key === key ? { ...line, quantity: Math.min(line.quantity + quantity, product.stock || 99) } : line,
          )
        : [...state.cart, { key, productId: product.id, weight, cutting, quantity }];
      return { ...state, cart };
    }

    case 'UPDATE_CART':
      return {
        ...state,
        cart: state.cart
          .map((line) => (line.key === action.key ? { ...line, quantity: Math.max(0, action.quantity) } : line))
          .filter((line) => line.quantity > 0),
      };

    case 'REMOVE_CART':
      return { ...state, cart: state.cart.filter((line) => line.key !== action.key) };

    case 'CLEAR_CART':
      return { ...state, cart: [], couponCode: '' };

    case 'TOGGLE_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };

    case 'TOGGLE_COMPARE':
      return {
        ...state,
        compare: state.compare.includes(action.id)
          ? state.compare.filter((id) => id !== action.id)
          : state.compare.length >= 4 ? state.compare : [...state.compare, action.id],
      };

    case 'CLEAR_COMPARE':
      return { ...state, compare: [] };

    case 'VIEW_PRODUCT':
      return {
        ...state,
        recentlyViewed: [action.id, ...state.recentlyViewed.filter((id) => id !== action.id)].slice(0, 8),
      };

    case 'SET_COUPON':
      return { ...state, couponCode: action.code };

    case 'PLACE_ORDER': {
      const updatedProducts = state.products.map((product) => {
        const sold = action.lines
          .filter((line) => line.productId === product.id)
          .reduce((sum, line) => sum + line.quantity, 0);
        return sold ? { ...product, stock: Math.max(0, product.stock - sold) } : product;
      });
      return {
        ...state,
        products: updatedProducts,
        orders: [action.order, ...state.orders],
        cart: [],
        couponCode: '',
        customers: (() => {
          const existing = state.customers.find((customer) => customer.phone === action.order.phone);
          return upsert(state.customers, {
            id: existing?.id || Date.now(),
            name: action.order.customer,
            phone: action.order.phone,
            email: state.user.email || existing?.email || '',
            orders: (existing?.orders || 0) + 1,
            spent: (existing?.spent || 0) + action.order.total,
            last: new Date().toISOString().slice(0, 10),
            tag: existing?.tag || 'New',
            source: existing?.source || 'Website',
          }, 'phone');
        })(),
        notifications: [
          {
            id: Date.now(),
            title: 'Order confirmed',
            body: `Order ${action.order.id} is confirmed. You can track it live.`,
            time: 'Just now',
            read: false,
          },
          ...state.notifications,
        ],
      };
    }

    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map((order) => (order.id === action.id ? { ...order, ...action.patch } : order)),
      };

    case 'ASSIGN_RIDER':
      return {
        ...state,
        orders: state.orders.map((order) => (order.id === action.id ? { ...order, rider: action.rider } : order)),
      };

    case 'ADD_REVIEW':
      return { ...state, reviews: [action.review, ...state.reviews] };

    case 'SET_REVIEW_STATUS':
      return {
        ...state,
        reviews: state.reviews.map((review) =>
          review.id === action.id ? { ...review, status: action.status } : review,
        ),
      };

    case 'UPSERT': {
      const collection = action.collection;
      const next = { ...state, [collection]: upsert(state[collection], action.item, action.key || 'id') };
      if (action.audit !== false) {
        next.auditLogs = [{ id: Date.now() + Math.random(), at: new Date().toISOString(), actor: state.adminRole || 'System', action: 'UPSERT', entity: collection, ref: String(action.item?.id ?? ''), detail: action.auditDetail || `Upserted ${collection}` }, ...(state.auditLogs || [])].slice(0, 300);
      }
      return next;
    }

    case 'DELETE': {
      const collection = action.collection;
      const next = { ...state, [collection]: state[collection].filter((item) => item[action.key || 'id'] !== action.id) };
      next.auditLogs = [{ id: Date.now() + Math.random(), at: new Date().toISOString(), actor: state.adminRole || 'System', action: 'DELETE', entity: collection, ref: String(action.id), detail: action.auditDetail || `Deleted from ${collection}` }, ...(state.auditLogs || [])].slice(0, 300);
      return next;
    }

    case 'LOG_AUDIT':
      return { ...state, auditLogs: [{ id: Date.now() + Math.random(), at: new Date().toISOString(), actor: state.adminRole || 'System', ...action.entry }, ...(state.auditLogs || [])].slice(0, 300) };

    case 'LOGIN':
      return { ...state, user: { ...state.user, ...action.user, signedIn: true } };

    case 'LOGOUT':
      return { ...state, user: { ...SEED_USER } };

    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.patch } };

    case 'ADD_ADDRESS': {
      const addresses = action.address.isDefault
        ? state.addresses.map((address) => ({ ...address, isDefault: false }))
        : state.addresses;
      return { ...state, addresses: [...addresses, action.address] };
    }

    case 'SET_DEFAULT_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.map((address) => ({ ...address, isDefault: address.id === action.id })),
      };

    case 'MARK_NOTIFICATIONS_READ':
      return {
        ...state,
        notifications: state.notifications.map((notification) => ({ ...notification, read: true })),
      };

    case 'PUSH_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications] };

    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.patch } };

    case 'SET_ADMIN_ROLE':
      return { ...state, adminRole: action.role };

    case 'SET_ACTIVE_RIDER':
      return { ...state, activeRider: action.rider };

    case 'HYDRATE_REMOTE':
      return { ...state, ...action.payload, settings: { ...state.settings, ...(action.payload.settings || {}) } };

    case 'RESET':
      return buildInitialState();

    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  useEffect(() => {
    if (!API_URL) return;
    (async () => {
      try {
        const data = await api('/erp/state');
        dispatch({ type: 'HYDRATE_REMOTE', payload: data });
      } catch (e) {
        console.warn('Remote ERP state not loaded', e.message);
      }
    })();
  }, []);

  const enhancedDispatch = useMemo(() => {
    if (!API_URL) return dispatch;
    return (action) => {
      dispatch(action);
      // Best-effort sync for collection mutations; keeps local-first UX.
      if (action.type === 'UPSERT' && action.collection) {
        api(`/erp/collection/${action.collection}`, { method: 'POST', body: action.item }).catch(console.warn);
      }
      if (action.type === 'DELETE' && action.collection) {
        api(`/erp/collection/${action.collection}/${action.id}`, { method: 'DELETE' }).catch(console.warn);
      }
      if (action.type === 'SET_SETTINGS') {
        api('/erp/settings', { method: 'PUT', body: action.patch }).catch(console.warn);
      }
      if (action.type === 'LOGIN' && action.token) setToken(action.token);
      if (action.type === 'LOGOUT') setToken(null);
    };
  }, [dispatch]);

  const value = useMemo(() => ({ state, dispatch: enhancedDispatch, apiEnabled: !!API_URL }), [state, enhancedDispatch]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
