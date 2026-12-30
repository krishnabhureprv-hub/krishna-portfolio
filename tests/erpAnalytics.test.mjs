import test from 'node:test';
import assert from 'node:assert/strict';
import { ERP_SERIES } from '../src/data/demoData.js';
import { aggregateErpSeries } from '../src/utils/erpAnalytics.js';

test('returns exact number of months and consistent totals for all categories', () => {
  const res = aggregateErpSeries(ERP_SERIES, {
    months: 6,
    category: 'all',
    metric: 'revenue',
  });
  assert.equal(res.points.length, 6);
  const sumRev = res.points.reduce((s, p) => s + p.revenuePaise, 0);
  const sumOrders = res.points.reduce((s, p) => s + p.orders, 0);
  assert.equal(res.totalRevenuePaise, sumRev);
  assert.equal(res.activeHeadline, sumRev);
  assert.equal(res.totalOrders, sumOrders);
  assert.equal(res.avgOrderValuePaise, Math.round(sumRev / sumOrders));
  assert.equal(typeof res.deltaPercent, 'number');
});

test('category filter reduces totals accurately compared to all lines', () => {
  const all = aggregateErpSeries(ERP_SERIES, { months: 3, category: 'all', metric: 'orders' });
  const hw = aggregateErpSeries(ERP_SERIES, { months: 3, category: 'hardware', metric: 'orders' });
  const kits = aggregateErpSeries(ERP_SERIES, { months: 3, category: 'kits', metric: 'orders' });
  const acc = aggregateErpSeries(ERP_SERIES, { months: 3, category: 'accessories', metric: 'orders' });
  assert.equal(hw.totalOrders + kits.totalOrders + acc.totalOrders, all.totalOrders);
  assert.equal(hw.activeHeadline, hw.totalOrders);
});

test('12M range has null deltaPercent because no prior 12M window exists', () => {
  const res = aggregateErpSeries(ERP_SERIES, {
    months: 12,
    category: 'all',
    metric: 'inventory',
  });
  assert.equal(res.points.length, 12);
  assert.equal(res.deltaPercent, null);
  assert.equal(res.activeHeadline, res.points[res.points.length - 1].inventory);
});
