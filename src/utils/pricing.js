import { money } from './format';

/** Stable identifier for a product + pack + cutting combination. */
export const cartKey = (productId, weight, cutting) => `${productId}::${weight}::${cutting || 'Standard'}`;

export function unitPrice(product, weightLabel, cuttingName) {
  const pack = product.weights?.find((item) => item.label === weightLabel) || product.weights?.[0];
  const multiplier = pack?.multiplier ?? 1;
  const cut = product.cutting?.find((item) => item.name === cuttingName);
  return Math.round(product.price * multiplier + (cut?.extra || 0));
}

/** Hydrate cart records with their live product data and line totals. */
export function hydrateCart(cart, products) {
  return cart
    .map((line) => {
      const product = products.find((item) => item.id === line.productId);
      if (!product) return null;
      const price = unitPrice(product, line.weight, line.cutting);
      return { ...line, product, price, lineTotal: price * line.quantity };
    })
    .filter(Boolean);
}

export function cartTotals(lines, coupon, deliveryFee = 0) {
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  let discount = 0;

  if (coupon && subtotal >= coupon.minimum) {
    discount = coupon.type === 'Percentage'
      ? Math.min(Math.round((subtotal * coupon.value) / 100), coupon.max)
      : coupon.value;
    discount = Math.min(discount, subtotal);
  }

  const delivery = coupon?.freeDelivery || subtotal >= 999 ? 0 : deliveryFee;
  const total = Math.max(0, subtotal - discount + delivery);

  return { subtotal, discount, delivery, total, savings: discount + (coupon?.freeDelivery ? deliveryFee : 0) };
}

export function describeCartLines(lines) {
  return lines
    .map((line) => `${line.product.name} (${line.weight})${line.cutting ? ` · ${line.cutting}` : ''} × ${line.quantity}`)
    .join(', ');
}

export function couponLabel(coupon) {
  return coupon.type === 'Percentage' ? `${coupon.value}% off` : `${money(coupon.value)} off`;
}
