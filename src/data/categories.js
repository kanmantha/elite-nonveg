/**
 * Storefront categories. Images live in `public/images/categories` so the demo
 * renders without third-party requests at runtime.
 */
export const CATEGORIES = [
  {
    id: 'chicken',
    name: 'Chicken',
    tagline: 'Whole, curry cut & boneless',
    image: '/images/categories/chicken.jpg',
    accent: '#D32323',
  },
  {
    id: 'mutton',
    name: 'Mutton',
    tagline: 'Tender biryani & curry cuts',
    image: '/images/categories/mutton.jpg',
    accent: '#9A3421',
  },
  {
    id: 'fish',
    name: 'Fish',
    tagline: 'Coastal & freshwater catch',
    image: '/images/categories/fish.jpg',
    accent: '#16647A',
  },
  {
    id: 'seafood',
    name: 'Seafood',
    tagline: 'Prawns, crab & squid',
    image: '/images/categories/seafood.jpg',
    accent: '#B45309',
  },
  {
    id: 'ready-to-cook',
    name: 'Ready-to-Cook',
    tagline: 'Marinated & ready-to-fry',
    image: '/images/categories/ready-to-cook.jpg',
    accent: '#7C3AED',
  },
  {
    id: 'pickles',
    name: 'Pickles',
    tagline: 'Small-batch traditional jars',
    image: '/images/categories/pickles.jpg',
    accent: '#B91C1C',
  },
  {
    id: 'cooked',
    name: 'Cooked Food',
    tagline: 'Heat, serve & enjoy',
    image: '/images/categories/cooked.jpg',
    accent: '#047857',
  },
];

export const CUTTING_STYLES = [
  { name: 'Curry Cut', category: 'Chicken', extra: 0, prep: 5 },
  { name: 'Biryani Cut', category: 'Chicken', extra: 0, prep: 8 },
  { name: 'Boneless', category: 'Chicken', extra: 40, prep: 15 },
  { name: 'Skinless', category: 'Chicken', extra: 10, prep: 10 },
  { name: 'Biryani Cut', category: 'Mutton', extra: 0, prep: 10 },
  { name: 'Curry Cut', category: 'Mutton', extra: 0, prep: 10 },
  { name: 'Boneless', category: 'Mutton', extra: 60, prep: 15 },
  { name: 'Steaks', category: 'Fish', extra: 30, prep: 15 },
  { name: 'Fillet', category: 'Fish', extra: 60, prep: 20 },
  { name: 'Whole', category: 'Fish', extra: 0, prep: 5 },
  { name: 'Cleaned & Deveined', category: 'Seafood', extra: 40, prep: 15 },
  { name: 'Whole', category: 'Seafood', extra: 0, prep: 5 },
];

export const DELIVERY_ZONES = [
  { pincode: '500081', area: 'Madhapur', fee: 39, minimum: 299, sameDay: true, fishPrebook: true },
  { pincode: '500032', area: 'Gachibowli', fee: 39, minimum: 299, sameDay: true, fishPrebook: true },
  { pincode: '500034', area: 'Banjara Hills', fee: 49, minimum: 399, sameDay: true, fishPrebook: true },
  { pincode: '500084', area: 'Kondapur', fee: 39, minimum: 299, sameDay: true, fishPrebook: true },
  { pincode: '500038', area: 'Ameerpet', fee: 49, minimum: 399, sameDay: false, fishPrebook: true },
  { pincode: '500001', area: 'Hyderabad Central', fee: 59, minimum: 499, sameDay: false, fishPrebook: true },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'fresh',
    name: 'Fresh Club',
    price: 299,
    period: '3 months',
    perks: ['Free delivery on orders above ₹499', 'Early access to weekend catches', '2% wallet credit on every order'],
    featured: false,
  },
  {
    id: 'prime',
    name: 'Elite Prime',
    price: 699,
    period: '12 months',
    perks: ['Unlimited free delivery', 'Priority same-day slots', '5% wallet credit', 'Dedicated support line'],
    featured: true,
  },
  {
    id: 'family',
    name: 'Family Table',
    price: 499,
    period: '6 months',
    perks: ['Free delivery on 12 orders', 'Bulk-cut discounts', 'Weekly curated bundle offer'],
    featured: false,
  },
];

export const DELIVERY_SLOTS = [
  { id: 'today-early', label: 'Today · 07:00 – 11:00', type: 'same-day' },
  { id: 'today-afternoon', label: 'Today · 12:00 – 15:00', type: 'same-day' },
  { id: 'today-evening', label: 'Today · 17:00 – 20:30', type: 'same-day' },
  { id: 'tomorrow-morning', label: 'Tomorrow · 07:00 – 11:00', type: 'next-day' },
  { id: 'tomorrow-evening', label: 'Tomorrow · 17:00 – 20:30', type: 'next-day' },
];
