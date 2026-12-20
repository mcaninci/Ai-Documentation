const oturumlar = new Map();
export function girisYap(users, ad, sifre) {
  var u = users[ad];
  if (!u || u.sifre != sifre) return null;
  var token = Math.random().toString(36).slice(2);
  oturumlar.set(token, ad);
  return token;
}
export function kim(req) {
  var h = req.headers.authorization || '';
  return oturumlar.get(h.replace('Bearer ', ''));
}
