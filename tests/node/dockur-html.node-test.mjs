import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDockurMsgHtml } from '../../src/shared/vmProfiles.ts';

test('HTML 实体被解码，进度百分比仍从末尾提取', () => {
  const r = parseDockurMsgHtml('状态 &lt;完成&gt; (80.9%)');
  assert.deepEqual(r, { text: '状态 <完成>', percent: 80 });
});
test('空内容返回 null；无百分比则只返回文本', () => {
  assert.equal(parseDockurMsgHtml('   '), null);
  assert.deepEqual(parseDockurMsgHtml('Starting&amp;ready'), { text: 'Starting&ready' });
});
