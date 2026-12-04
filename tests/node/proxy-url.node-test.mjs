import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProxyUrl } from '../../src/main/net.ts';

test('保留认证信息，不再丢掉 user:pass', () => {
  assert.equal(normalizeProxyUrl('http://user:pass@127.0.0.1:7890'), 'http://user:pass@127.0.0.1:7890');
});
test('http/https 缺省端口补 80/443；IPv6 带方括号', () => {
  assert.equal(normalizeProxyUrl('http://127.0.0.1'), 'http://127.0.0.1:80');
  assert.equal(normalizeProxyUrl('https://proxy.example.com'), 'https://proxy.example.com:443');
  assert.equal(normalizeProxyUrl('http://[::1]:7890'), 'http://[::1]:7890');
});
test('socks5 与非法协议', () => {
  assert.equal(normalizeProxyUrl('socks5://127.0.0.1:1080'), 'socks5://127.0.0.1:1080');
  assert.equal(normalizeProxyUrl('ftp://127.0.0.1:21'), null);
  assert.equal(normalizeProxyUrl(''), null);
  assert.equal(normalizeProxyUrl('socks5://127.0.0.1'), null);
});
