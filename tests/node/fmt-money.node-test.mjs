import test from 'node:test';
import assert from 'node:assert/strict';
import { fmtUsd, fmtCny } from '../../src/shared/usageFormat.ts';

test('负向费用显示为带负号的金额，而不是被当成「小于最小正数」', () => {
  assert.equal(fmtUsd(-1), '-$1.00');
  assert.equal(fmtUsd(-0.5), '-$0.500');
  assert.equal(fmtCny(-1, 7.1), '-¥7.10');
});
test('零与正数格式保持原样', () => {
  assert.equal(fmtUsd(0), '$0');
  assert.equal(fmtUsd(0.5), '$0.500');
  assert.equal(fmtUsd(2), '$2.00');
  assert.equal(fmtUsd(0.00001), '<$0.0001');
  assert.equal(fmtCny(0), '¥0');
  assert.equal(fmtCny(1, 7.1), '¥7.10');
});
