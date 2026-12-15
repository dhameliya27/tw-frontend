export const inr = (n) =>
  `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const inrWhole = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/** Prices are tax-inclusive: base + 18% tax. Fees = ₹70 base fee + 18% GST. */
export function computeBilling(orderAmount) {
  const base = +(orderAmount / 1.18).toFixed(2);
  const tax = +(orderAmount - base).toFixed(2);
  const baseFee = orderAmount > 0 ? 70 : 0;
  const gst = +(baseFee * 0.18).toFixed(2);
  const fees = +(baseFee + gst).toFixed(2);
  return { order: orderAmount, base, tax, baseFee, gst, fees, total: +(orderAmount + fees).toFixed(2) };
}
