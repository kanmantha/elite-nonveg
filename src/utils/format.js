export const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

export const titleCase = (value = '') =>
  value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const orderNumber = () => `EN${Math.floor(10000 + Math.random() * 89999)}`;

export const todayLabel = () =>
  new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export const compactNumber = (value) =>
  Number(value || 0) >= 1000 ? `${(value / 1000).toFixed(1)}k` : String(value || 0);
