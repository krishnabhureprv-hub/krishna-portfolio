import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addLineItem,
  calculateInvoiceTotals,
  removeLineItem,
  updateLineQty,
} from '../src/utils/billdotMath.js';

test('adds items and increments existing quantity', () => {
  const tea = { id: 'tea', name: 'Filter Coffee', pricePaise: 6000 };
  const once = addLineItem([], tea);
  assert.equal(once.length, 1);
  assert.equal(once[0].qty, 1);

  const twice = addLineItem(once, tea);
  assert.equal(twice.length, 1);
  assert.equal(twice[0].qty, 2);
});

test('updates quantity and removes line item at zero', () => {
  const start = [{ id: 'bun', name: 'Bun Maska', pricePaise: 5500, qty: 1 }];
  const up = updateLineQty(start, 'bun', 2);
  assert.equal(up[0].qty, 3);

  const removed = updateLineQty(start, 'bun', -1);
  assert.deepEqual(removed, []);

  const explicitlyRemoved = removeLineItem(up, 'bun');
  assert.deepEqual(explicitlyRemoved, []);
});

test('calculates integer paise subtotal, discount, GST split, and total accurately', () => {
  const items = [
    { id: 'a', name: 'Item A', pricePaise: 12550, qty: 3 }, // 37650
    { id: 'b', name: 'Item B', pricePaise: 4999, qty: 1 },  // 4999
  ];
  // Subtotal = 42649 paise
  const totals = calculateInvoiceTotals(items, { discountPercent: 10, taxPercent: 5 });
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotalPaise, 42649);
  assert.equal(totals.discountPaise, Math.round((42649 * 10) / 100)); // 4265
  assert.equal(totals.taxablePaise, 42649 - 4265); // 38384
  assert.equal(totals.cgstPaise + totals.sgstPaise, totals.taxPaise);
  assert.equal(totals.totalPaise, totals.taxablePaise + totals.taxPaise);
});

test('handles empty cart cleanly', () => {
  const totals = calculateInvoiceTotals([], { discountPercent: 10, taxPercent: 5 });
  assert.equal(totals.subtotalPaise, 0);
  assert.equal(totals.discountPaise, 0);
  assert.equal(totals.taxPaise, 0);
  assert.equal(totals.totalPaise, 0);
  assert.equal(totals.itemCount, 0);
});
