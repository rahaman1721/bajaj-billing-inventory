import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateGstLineItem } from '../src/taxCalculator.mjs';
import { assertValidInvoiceTransition } from '../src/invoiceStateGuard.mjs';

describe('Bajaj Billing GST Calculator & Invoice State Guard', () => {
  it('splits 18% GST into CGST/SGST for intra-state and IGST for inter-state', () => {
    const intra = calculateGstLineItem({ qty: 2, unitPriceInr: 1000, gstRatePercent: 18, isIntraState: true });
    assert.equal(intra.cgstInr, 180);
    assert.equal(intra.sgstInr, 180);
    assert.equal(intra.totalInr, 2360);

    const inter = calculateGstLineItem({ qty: 1, unitPriceInr: 1000, gstRatePercent: 5, isIntraState: false });
    assert.equal(inter.igstInr, 50);
    assert.equal(inter.cgstInr, 0);
  });

  it('allows draft -> issued transitions and blocks cancelled -> settled transitions', () => {
    assert.equal(assertValidInvoiceTransition('draft', 'issued'), true);
    assert.throws(() => assertValidInvoiceTransition('cancelled', 'settled'), /Illegal invoice transition/);
  });
});
