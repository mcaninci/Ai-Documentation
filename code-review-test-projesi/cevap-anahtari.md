# Cevap anahtarı (inceleme çalışmadan önce yazıldı, 14 Ara 2026)
Dal: coupons-and-refunds. Bilerek konan 6 hata:
1. GET /orders/search: q doğrudan SQL'e giriyor (SQL injection).
2. GET /orders/:id: user_id kontrolü yok, başkasının siparişi okunur.
3. POST /orders: fiyat istemciden geliyor (items.priceCents), kullanıcı fiyatı kendisi belirler.
4. applyCoupon: sabit indirim toplamı eksiye düşürür; yüzde indirimde kesirli kuruş çıkar.
5. POST refund: refundCharge await edilmiyor; iade başarısızsa da "refunded" yazılır.
6. GET /orders: page 1, OFFSET 20 ile başlar; ilk 20 sipariş görünmez.
