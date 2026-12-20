import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Store } from './store.js';
import { girisYap, kim } from './auth.js';

function govde(req) {
  return new Promise((ok, hata) => {
    var s = '';
    req.on('data', (d) => (s += d));
    req.on('end', () => { try { ok(s ? JSON.parse(s) : {}); } catch (e) { hata(e); } });
  });
}
function yaz(res, kod, veri) {
  res.writeHead(kod, { 'content-type': 'application/json' });
  res.end(veri === undefined ? '' : JSON.stringify(veri));
}

// users: { ad: { sifre } }, publicDir: statik dosya klasoru
export function createApp({ users, publicDir }) {
  const store = new Store();
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'POST' && url.pathname === '/login') {
      const b = await govde(req);
      const token = girisYap(users, b.ad, b.sifre);
      return token ? yaz(res, 200, { token }) : yaz(res, 401, { hata: 'giris basarisiz' });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/files/')) {
      const ad = decodeURIComponent(url.pathname.slice('/files/'.length));
      const dosya = path.join(publicDir, ad);
      if (!fs.existsSync(dosya)) return yaz(res, 404, { hata: 'yok' });
      res.writeHead(200);
      return res.end(fs.readFileSync(dosya));
    }
    const ben = kim(req);
    if (!ben) return yaz(res, 401, { hata: 'giris gerekli' });
    if (url.pathname === '/tasks' && req.method === 'GET') return yaz(res, 200, store.list());
    if (url.pathname === '/tasks' && req.method === 'POST') {
      const b = await govde(req);
      return yaz(res, 201, store.add(ben, b.baslik));
    }
    const m = url.pathname.match(/^\/tasks\/(\w+)$/);
    if (m && req.method === 'DELETE') {
      return store.remove(m[1]) ? yaz(res, 204) : yaz(res, 404, { hata: 'yok' });
    }
    yaz(res, 404, { hata: 'yok' });
  });
}
