import test from 'node:test';
import assert from 'node:assert/strict';
import { hitRate, usageLine } from '../../src/shared/usageFormat.ts';

test('缓存命中率被限制在 0–1，不再出现 150%', () => {
  assert.equal(hitRate({ input: 10, cacheHit: 15, output: 1 }), 1);
  assert.match(usageLine({ input: 10, output: 1, cacheHit: 15, cost: 0, priced: false, calls: 1 }), /缓存命中 100%/);
});
test('无输入或负命中视为 0；正常比例保持', () => {
  assert.equal(hitRate({ input: 0, cacheHit: 5, output: 1 }), 0);
  assert.equal(hitRate({ input: 10, cacheHit: -2, output: 1 }), 0);
  assert.equal(hitRate({ input: 10, cacheHit: 4, output: 1 }), 0.4);
});
