# mini-shop: Code Review test projesi

Küçük bir sipariş API'si. `coupons-and-refunds` dalında **bilerek bırakılmış hatalar ve güvenlik açıkları** var. Yalnız denemek için kullan, gerçek bir sunucuda çalıştırma.

Rehber: [Codex Code Review rehberi](../code-review-rehberi-benkarsininyazilimcisiyim.md)

```bash
git clone -b coupons-and-refunds mini-shop.bundle mini-shop
cd mini-shop
git branch main origin/main
codex review --base main
```

- `cevap-anahtari.md`: bilerek konan 6 hata. Codex'i çalıştırmadan önce bakma.
- `codex-ciktisi.txt`: 14 Aralık 2026'da benim aldığım çıktı.

Hazırlayan: [@benkarsininyazilimcisiyim](https://www.instagram.com/benkarsininyazilimcisiyim/)
