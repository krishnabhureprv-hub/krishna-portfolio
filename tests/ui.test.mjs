import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDuration } from '../src/utils/ui.js';

test('treats inclusive full-month end dates accurately', () => {
  assert.equal(calculateDuration('2025-01-01', '2025-06-30'), '6 mos');
  assert.equal(calculateDuration('2025-07-01', '2026-06-30'), '1 yr');
  assert.equal(calculateDuration('2025-01-01', '2025-01-31'), '1 mo');
  assert.equal(calculateDuration('2024-01-01', '2025-03-31'), '1 yr 3 mos');
});

test('handles mid-month inclusive boundaries cleanly', () => {
  assert.equal(calculateDuration('2025-01-15', '2025-03-14'), '2 mos');
});
