/**
 * Seed data for the interactive prototype. All records are local-only and can
 * be reset from Admin → Settings. Shapes mirror the planned API responses so
 * the UI can later be connected to Node/MongoDB without restructuring.
 */
import { PRODUCTS } from './products';
import { DELIVERY_ZONES } from './categories';

export const ORDER_STATUSES = [
  'New',
  'Accepted',
  'Packing',
  'Ready for dispatch',
  'Out for delivery',
  'Delivered',
  'Cancelled',
];

export const SEED_STATE = {
  products: PRODUCTS,
  orders: [
    {
      id: 'EN1001',
      customer: 'Ravi Kumar',
      phone: '9000000001',
      address: 'Plot 42, Madhapur, Hyderabad',
      items: 'Chicken Biryani Cuts (500g) · Biryani Cut × 2',
      total: 298,
      payment: 'Paid · UPI',
      status: 'New',
      slot: 'Today · 12:00–14:00',
      channel: 'Website',
      rider: '',
      note: 'Keep medium pieces',
      placedAt: '2026-12-01T09:12:00',
    },
    {
      id: 'EN1002',
      customer: 'Sana Ali',
      phone: '9000000002',
      address: 'Road No 12, Banjara Hills',
      items: 'Seer Fish / Vanjaram (500g) · Steaks × 2',
      total: 1358,
      payment: 'COD',
      status: 'Accepted',
      slot: 'Tomorrow · 07:00–10:00',
      channel: 'WhatsApp',
      rider: '',
      note: 'Pre-booked fish',
      placedAt: '2026-12-01T08:40:00',
    },
    {
      id: 'EN1003',
      customer: 'Kiran Rao',
      phone: '9000000003',
      address: 'Gachibowli Phase 2',
      items: 'Mutton Biryani Cuts (1kg) · Biryani Cut',
      total: 890,
      payment: 'Paid · Card',
      status: 'Packing',
      slot: 'Today · 17:00–20:00',
      channel: 'App',
      rider: '',
      note: '',
      placedAt: '2026-11-30T18:20:00',
    },
    {
      id: 'EN1004',
      customer: 'Deepak Sharma',
      phone: '9000000004',
      address: 'Kondapur Botanical Garden Rd',
      items: 'Big White Prawns (500g) · Cleaned & Deveined',
      total: 619,
      payment: 'Paid · UPI',
      status: 'Out for delivery',
      slot: 'Today · 17:00–20:00',
      channel: 'Website',
      rider: 'Ramesh K.',
      note: '',
      placedAt: '2026-11-30T16:05:00',
    },
  ],
  customers: [
    { id: 1, name: 'Ravi Kumar', phone: '9000000001', email: 'ravi@example.com', orders: 7, spent: 5800, last: '2026-11-28', tag: 'VIP', source: 'Website' },
    { id: 2, name: 'Sana Ali', phone: '9000000002', email: 'sana@example.com', orders: 2, spent: 2150, last: '2026-11-28', tag: 'Repeat', source: 'WhatsApp' },
    { id: 3, name: 'Kiran Rao', phone: '9000000003', email: 'kiran@example.com', orders: 4, spent: 3940, last: '2026-11-28', tag: 'Repeat', source: 'App' },
    { id: 4, name: 'Meera Nair', phone: '9989055667', email: 'meera@example.com', orders: 1, spent: 728, last: '2026-11-22', tag: 'At Risk', source: 'Website' },
  ],
  leads: [
    { id: 501, name: 'Ananya Reddy', phone: '9848011223', source: 'Website', stage: 'Drop-off', product: 'Mutton Biryani Cuts (1kg)', preferredDate: '2026-12-02 · Morning', cart: 890, time: '14 mins ago', note: 'Entered phone & delivery date, closed at payment screen' },
    { id: 502, name: 'Vikram Joshi', phone: '9701233445', source: 'WhatsApp', stage: 'Drop-off', product: 'Seer Fish / Vanjaram (1kg)', preferredDate: '2026-12-02 · Morning', cart: 1298, time: '42 mins ago', note: 'Asked for steak cut price, left before payment' },
    { id: 503, name: 'Meera Nair', phone: '9989055667', source: 'App', stage: 'Follow-up Sent', product: 'Chicken Biryani Cuts + Prawns', preferredDate: '2026-12-01 · Evening', cart: 728, time: '2 hrs ago', note: 'WhatsApp reminder sent with ₹50 off code' },
  ],
  supportTickets: [
    { id: 901, customer: 'Ravi Kumar', phone: '9000000001', subject: 'Cut size too large', priority: 'High', status: 'Open', opened: '25 mins ago', note: 'Requested medium biryani pieces for the next order.' },
    { id: 902, customer: 'Sana Ali', phone: '9000000002', subject: 'Slot change request', priority: 'Medium', status: 'In progress', opened: '1 hr ago', note: 'Wants to move tomorrow morning to evening.' },
    { id: 903, customer: 'Meera Nair', phone: '9989055667', subject: 'Freshness feedback', priority: 'Low', status: 'Resolved', opened: 'Yesterday', note: 'Prawns were fresh; delivery was slightly late.' },
  ],
  bulkLeads: [
    { id: 951, business: 'Saffron Grand Hotel', contact: 'Chef Mohammed', phone: '9848012233', city: 'Hyderabad', item: 'Chicken Biryani Cuts · 8 kg/week', value: 4800, status: 'New', note: 'Needs Monday and Thursday morning deliveries.' },
    { id: 952, business: 'Green Bites Cafe', contact: 'Priya Shetty', phone: '9701233446', city: 'Hyderabad', item: 'Boneless Chicken · 4 kg/week', value: 2600, status: 'Quote sent', note: 'Asked for a 10% bulk discount.' },
    { id: 953, business: 'Nellore Mess', contact: 'Ramesh Babu', phone: '9989055668', city: 'Hyderabad', item: 'Rohu Fish · 6 kg/week', value: 3300, status: 'Negotiation', note: 'Pre-book only; wants Friday slot.' },
  ],
  reviews: [
    { id: 301, product: 'Chicken Biryani Cuts', customer: 'Ravi Kumar', rating: 5, comment: 'Very fresh cuts, zero smell and delivered right on time in Madhapur!', date: '2026-11-28', status: 'Approved' },
    { id: 302, product: 'Seer Fish / Vanjaram', customer: 'Sana Ali', rating: 5, comment: 'Steaks were cleanly sliced and neatly vacuum packed.', date: '2026-11-27', status: 'Approved' },
    { id: 303, product: 'Big White Prawns', customer: 'Guest User', rating: 3, comment: 'Delivery was 15 mins late due to rain, prawns quality was good.', date: '2026-11-26', status: 'Pending' },
  ],
  coupons: [
    { id: 1, code: 'FIRST50', type: 'Fixed', value: 50, max: 50, minimum: 299, limit: 1, status: 'Active' },
    { id: 2, code: 'FRESH10', type: 'Percentage', value: 10, max: 150, minimum: 599, limit: 3, status: 'Active' },
    { id: 3, code: 'PRIME15', type: 'Percentage', value: 15, max: 250, minimum: 999, limit: 2, status: 'Paused' },
  ],
  campaigns: [
    { id: 1, name: 'First order welcome', audience: 'First-time buyers', channel: 'WhatsApp', offer: '₹50 off above ₹299', status: 'Active' },
    { id: 2, name: 'Inactive 30-day win-back', audience: 'Inactive customers', channel: 'SMS', offer: '10% off', status: 'Scheduled' },
    { id: 3, name: 'Fish pre-book reminder', audience: 'Seafood buyers', channel: 'WhatsApp', offer: 'Cutting fee waived', status: 'Draft' },
  ],
  demandForecast: [
    { id: 1, category: 'Chicken', demand: 'High', expected: 128, confidence: 92, note: 'Biryani cuts peak Fri–Sun, 11 AM–2 PM', suggested: 'Keep 15% extra Biryani Cut stock' },
    { id: 2, category: 'Fish & seafood', demand: 'Rising', expected: 74, confidence: 84, note: 'Vanjaram and prawns drive pre-book interest', suggested: 'Confirm morning slot capacity' },
    { id: 3, category: 'Mutton', demand: 'Steady', expected: 46, confidence: 78, note: 'Weekend curry-cut demand is stable', suggested: 'Maintain current par level' },
    { id: 4, category: 'Pickles & RTC', demand: 'Rising', expected: 52, confidence: 81, note: 'Bundle offers lift add-on purchases', suggested: 'Pair with biryani packs at checkout' },
  ],
  suppliers: [
    { id: 1, name: 'Coastal Catch Traders', contact: 'Ravi', phone: '9848001111', category: 'Sea Food', gst: '36AAAAA0000A1Z5', terms: 'Net 7', status: 'Active' },
    { id: 2, name: 'Deccan Poultry Farms', contact: 'Suresh', phone: '9848002222', category: 'Chicken', gst: '36BBBBB0000B1Z5', terms: 'Net 3', status: 'Active' },
    { id: 3, name: 'Mutton Source LLP', contact: 'Imran', phone: '9848003333', category: 'Mutton', gst: '36CCCCC0000C1Z5', terms: 'COD', status: 'Active' },
  ],
  purchaseOrders: [
    { id: 'PO-1001', supplier: 'Deccan Poultry Farms', date: '2026-12-01', expected: '2026-12-02', items: 'Chicken whole · 50 kg', total: 22500, status: 'Received', paid: 22500 },
    { id: 'PO-1002', supplier: 'Coastal Catch Traders', date: '2026-12-01', expected: '2026-12-02', items: 'Vanjaram · 20 kg', total: 34000, status: 'Ordered', paid: 0 },
  ],
  grns: [
    { id: 'GRN-1001', poId: 'PO-1001', supplier: 'Deccan Poultry Farms', date: '2026-12-02', receivedBy: 'Operations Staff', status: 'Received', items: [{ product: 'Chicken Biryani Cuts', ordered: 50, received: 50, rejected: 0 }] },
  ],
  purchaseReturns: [
    { id: 'PR-1001', supplier: 'Coastal Catch Traders', poId: 'PO-1002', date: '2026-12-02', reason: 'Quality issue', amount: 1200, status: 'Requested', items: 'Vanjaram · 1 kg' },
  ],
  supplierPayments: [
    { id: 'PAY-1001', supplier: 'Deccan Poultry Farms', poId: 'PO-1001', date: '2026-12-02', amount: 22500, mode: 'Bank', ref: 'UTR12345', status: 'Paid' },
  ],
  expenses: [
    { id: 1, date: '2026-12-01', category: 'Packaging', vendor: 'PackPro', amount: 3200, mode: 'UPI', note: 'Insulated boxes', status: 'Paid' },
    { id: 2, date: '2026-12-01', category: 'Fuel', vendor: 'HP Petrol', amount: 1800, mode: 'Card', note: 'Delivery bikes', status: 'Paid' },
    { id: 3, date: '2026-11-30', category: 'Rent', vendor: 'Warehouse', amount: 25000, mode: 'Bank', note: 'Monthly rent', status: 'Paid' },
  ],
  invoices: [
    { id: 'INV-1001', orderId: 'EN1001', customer: 'Ravi Kumar', date: '2026-12-01', subtotal: 298, tax: 0, total: 298, status: 'Paid', gstRate: 0 },
    { id: 'INV-1002', orderId: 'EN1002', customer: 'Sana Ali', date: '2026-12-01', subtotal: 1358, tax: 0, total: 1358, status: 'Due', gstRate: 0 },
  ],
  creditNotes: [
    { id: 'CN-1001', invoiceId: 'INV-1002', orderId: 'EN1002', customer: 'Sana Ali', date: '2026-12-02', amount: 200, reason: 'Late delivery compensation', status: 'Issued' },
  ],
  refunds: [
    { id: 'RF-1001', orderId: 'EN1004', customer: 'Deepak Sharma', date: '2026-12-01', amount: 619, mode: 'UPI', reason: 'Order cancelled', status: 'Processed' },
  ],
  inventoryLedger: [
    { id: 1, date: '2026-12-01', product: 'Chicken Biryani Cuts', type: 'Sale', qty: -2, ref: 'EN1001', by: 'System', balance: 36 },
    { id: 2, date: '2026-12-01', product: 'Chicken Biryani Cuts', type: 'Purchase', qty: 20, ref: 'PO-1001', by: 'Owner', balance: 56 },
    { id: 3, date: '2026-12-02', product: 'Chicken Biryani Cuts', type: 'GRN', qty: 50, ref: 'GRN-1001', by: 'Operations Staff', balance: 106 },
  ],
  stockAdjustments: [
    { id: 'ADJ-1001', date: '2026-12-02', product: 'Freshwater Rohu', qty: -2, reason: 'Damage/spoilage', by: 'Operations Staff', status: 'Approved' },
  ],
  auditLogs: [
    { id: 1, at: '2026-12-02T09:00:00', actor: 'Owner', action: 'System', entity: 'Seed', ref: 'INIT', detail: 'Demo ERP seed initialized' },
  ],
  pincodes: DELIVERY_ZONES,
  riders: [
    { id: 1, name: 'Ramesh K.', phone: '9000000011', vehicle: 'Bike · TS09 AB 1234', city: 'Hyderabad', status: 'On shift', orders: 12, rating: 4.9, kyc: 'Verified' },
    { id: 2, name: 'Suresh P.', phone: '9000000012', vehicle: 'Scooter · TS09 CD 5678', city: 'Hyderabad', status: 'Available', orders: 8, rating: 4.8, kyc: 'Verified' },
    { id: 3, name: 'Imran Q.', phone: '9000000013', vehicle: 'Bike · TS09 EF 9012', city: 'Hyderabad', status: 'Off shift', orders: 5, rating: 4.7, kyc: 'Pending' },
  ],
  team: [
    { id: 1, name: 'Vinesh', email: 'owner@elitenonveg.com', role: 'Owner', access: 'Full access', status: 'Active' },
    { id: 2, name: 'Operations Staff', email: 'ops@elitenonveg.com', role: 'Operations', access: 'Orders, POS, stock', status: 'Active' },
    { id: 3, name: 'Growth Staff', email: 'growth@elitenonveg.com', role: 'Growth', access: 'CRM, reviews, content', status: 'Active' },
  ],
  socialPosts: [
    {
      id: 701,
      date: '2026-12-02 · 10:30 AM',
      theme: 'Sunday Biryani Special',
      headline: 'Authentic Hyderabadi Biryani Starts With Fresh Cuts!',
      caption: 'Tender, hygienically cleaned Chicken & Mutton Biryani Cuts delivered to your doorstep in Hyderabad.',
      hashtags: '#EliteNonveg #HyderabadFoodies #SundayBiryani #FreshChickenHyderabad',
      platforms: ['Instagram', 'Facebook', 'WhatsApp Status'],
      status: 'Scheduled',
    },
    {
      id: 702,
      date: '2026-12-03 · 05:00 PM',
      theme: 'Fresh Coastal Catch',
      headline: 'Vanjaram / Seer Fish Pre-Bookings Open!',
      caption: 'Coastal catch sliced into perfect steaks on order. Pre-book before 6 PM for morning delivery.',
      hashtags: '#VanjaramFish #FreshSeafoodHyderabad #EliteNonveg',
      platforms: ['Instagram', 'Facebook'],
      status: 'Draft',
    },
  ],
  blogs: [
    { id: 801, title: 'How to Choose the Best Chicken Cuts for Hyderabadi Dum Biryani', keyword: 'chicken biryani cuts hyderabad', status: 'Published', date: '2026-11-25' },
    { id: 802, title: '5 Ways to Identify Truly Fresh Sea Fish Before Cooking', keyword: 'fresh sea fish delivery hyderabad', status: 'Scheduled', date: '2026-12-03' },
  ],
  settings: {
    storeName: 'Elite Nonveg',
    city: 'Hyderabad',
    fishCutoff: '18:00',
    sameDayCutoff: '16:00',
    morningSlot: '07:00 – 11:00',
    eveningSlot: '17:00 – 20:30',
    razorpayMode: 'Test',
    whatsappConnected: false,
    autoSocial: true,
    referralEnabled: true,
    referralMin: 899,
    referralPercent: 5,
    showFreshnessBadge: true,
    showHygieneBadge: true,
    showColdChainBadge: true,
    qualityScore: 96,
    coldChainTemp: '2–8°C',
    packingType: 'Insulated box + gel packs',
    httpsEnabled: true,
    tokenAuth: true,
    dataEncryption: false,
    pciCompliance: true,
    privacyPolicy: true,
    termsPublished: true,
    fssaiLicense: true,
    fssaiNumber: 'FSSAI-1122-2026',
    gstin: '',
  },
};

export const SEED_USER = {
  name: 'Guest Shopper',
  phone: '',
  email: '',
  signedIn: false,
  membership: 'Guest',
  wallet: 0,
  referralCode: 'ELITE-FRESH',
};

export const SEED_NOTIFICATIONS = [
  { id: 1, title: 'Fresh catch alert', body: 'Vanjaram pre-bookings for tomorrow are now open.', time: '10 min ago', read: false },
  { id: 2, title: 'Your order is packing', body: 'Order EN1003 is being packed with insulated gel packs.', time: '1 hr ago', read: false },
  { id: 3, title: 'Weekend offer', body: 'Use FRESH10 for 10% off orders above ₹599.', time: 'Yesterday', read: true },
];
