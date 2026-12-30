'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function figures(items, coupon) {
  return {
    invoice: invoice.computeInvoiceFigures({ items, coupon }),
    checkout: pricing.computeTotals(items, coupon)
  };
}

test('CURRENT BEHAVIOUR: mixed 5% and 12% HSN without coupon uses 18% on invoice', () => {
  const { invoice: actual, checkout } = figures([
    { id: 1, name: 'Rice', price: 100, qty: 1, hsn: '1006' },
    { id: 2, name: 'Ghee', price: 100, qty: 1, hsn: '0405' }
  ], '');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.cgst, actual.sgst, actual.total], [200, 0, 36, 18, 18, 236]);
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [18, 18]);
  assert.deepEqual([checkout.tax, checkout.total], [17, 217]);
});

test('CURRENT BEHAVIOUR: SAVE10 is applied after tax on invoice', () => {
  const { invoice: actual, checkout } = figures([
    { id: 1, name: 'Rice', price: 300, qty: 1, hsn: '1006' },
    { id: 2, name: 'Ghee', price: 300, qty: 1, hsn: '0405' }
  ], 'SAVE10');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total], [600, 70.8, 108, 637.2]);
  assert.deepEqual([checkout.discount, checkout.tax, checkout.total], [60, 45.9, 585.9]);
});

test('CURRENT BEHAVIOUR: SAVE10 invoice ignores the 150 cap at subtotal 2240', () => {
  const { invoice: actual, checkout } = figures([
    { id: 1, name: 'Rice', price: 1120, qty: 2, hsn: '1006' }
  ], 'SAVE10');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.total], [2240, 264.32, 403.2, 2378.88]);
  assert.deepEqual([checkout.discount, checkout.tax, checkout.total], [150, 104.5, 2194.5]);
});

test('CURRENT BEHAVIOUR: 18% HSN without coupon matches checkout', () => {
  const { invoice: actual, checkout } = figures([
    { id: 1, name: 'Tea', price: 100, qty: 2, hsn: '0902' }
  ], '');
  assert.deepEqual([actual.subtotal, actual.discount, actual.tax, actual.cgst, actual.sgst, actual.total], [200, 0, 36, 18, 18, 236]);
  assert.deepEqual([checkout.tax, checkout.total], [36, 236]);
});
