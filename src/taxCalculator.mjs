const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateGstLineItem({ qty, unitPriceInr, gstRatePercent, isIntraState = true }) {
  if (!Number.isFinite(qty) || qty <= 0) throw new Error('Quantity must be greater than zero.');
  if (!Number.isFinite(unitPriceInr) || unitPriceInr < 0) throw new Error('Unit price must be non-negative.');
  if (![0, 5, 12, 18, 28].includes(gstRatePercent)) {
    throw new Error(`Unsupported Indian GST rate ${gstRatePercent}%.`);
  }

  const taxableInr = r2(qty * unitPriceInr);
  const fullTax = r2((taxableInr * gstRatePercent) / 100);
  const cgstInr = isIntraState ? r2(fullTax / 2) : 0;
  const sgstInr = isIntraState ? r2(fullTax - cgstInr) : 0;
  const igstInr = isIntraState ? 0 : fullTax;

  return {
    taxableInr,
    cgstInr,
    sgstInr,
    igstInr,
    totalInr: r2(taxableInr + cgstInr + sgstInr + igstInr),
  };
}
