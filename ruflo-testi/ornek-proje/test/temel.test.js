import test from 'node:test'; import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
test('giris calisir', async () => {
  const s = createApp({ users: { ali: { sifre: '1' } }, publicDir: 'public' }); await new Promise(r => s.listen(0, r));
  const r = await fetch(`http://127.0.0.1:${s.address().port}/login`, { method: 'POST', body: JSON.stringify({ ad: 'ali', sifre: '1' }) });
  assert.equal(r.status, 200); s.close();
});
