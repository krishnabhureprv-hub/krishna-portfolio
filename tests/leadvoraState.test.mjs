import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPipelineTotalPaise,
  getStageCounts,
  moveLeadToStage,
  updateLeadNote,
} from '../src/utils/leadvoraState.js';

const STAGES = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
];
const LABELS = { new: 'New', contacted: 'Contacted', qualified: 'Qualified' };

const SAMPLE_LEADS = [
  { id: '1', name: 'Clinic A', stage: 'new', valuePaise: 1000000, note: 'Initial' },
  { id: '2', name: 'Clinic B', stage: 'contacted', valuePaise: 2500000, note: 'Called' },
];

test('moves lead to target stage and reports activity message', () => {
  const result = moveLeadToStage(SAMPLE_LEADS, '1', 'qualified', LABELS);
  assert.equal(result.moved, true);
  assert.equal(result.previousStage, 'new');
  assert.equal(result.message, 'Moved Clinic A from New to Qualified.');

  const counts = getStageCounts(result.leads, STAGES);
  assert.deepEqual(counts, { new: 0, contacted: 1, qualified: 1 });
  assert.equal(getPipelineTotalPaise(result.leads, 'qualified'), 1000000);
  assert.equal(getPipelineTotalPaise(result.leads), 3500000);
});

test('does not move when target stage is unchanged', () => {
  const result = moveLeadToStage(SAMPLE_LEADS, '1', 'new', LABELS);
  assert.equal(result.moved, false);
  assert.equal(result.message, null);
  assert.equal(result.leads, SAMPLE_LEADS);
});

test('updates follow-up note without mutating original array', () => {
  const updated = updateLeadNote(SAMPLE_LEADS, '2', 'Follow up Monday');
  assert.equal(updated[1].note, 'Follow up Monday');
  assert.equal(SAMPLE_LEADS[1].note, 'Called');
});
