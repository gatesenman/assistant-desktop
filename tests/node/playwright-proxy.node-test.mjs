import test from 'node:test';
import assert from 'node:assert/strict';
import { playwrightProxy } from '../../src/main/net.ts';

test('自定义代理的 Playwright bypass 包含 IPv6 回环 ::1', () => {
  const p = playwrightProxy('custom', 'http://127.0.0.1:7890');
  assert.ok(p);
  assert.equal(p.server, 'http://127.0.0.1:7890');
  assert.match(p.bypass, /::1/);
  assert.match(p.bypass, /localhost/);
});
test('直连或系统代理不向 Playwright 注入代理', () => {
  assert.equal(playwrightProxy('direct', 'http://127.0.0.1:7890'), undefined);
  assert.equal(playwrightProxy('system', 'http://127.0.0.1:7890'), undefined);
  assert.equal(playwrightProxy('custom', 'ftp://127.0.0.1:21'), undefined);
  assert.equal(playwrightProxy('custom', ''), undefined);
});
