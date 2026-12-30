# Sevgan inson uchun interaktiv veb-sovg‘a ♡

React + Vite asosida yaratilgan zamonaviy, mobil qurilmalarga moslashgan, soft-romantic / editorial minimal uslubidagi interaktiv veb-sovg‘a.

## Imkoniyatlar

- **Kirish ekrani (Lock Screen):** 3D ochiluvchi konvert va mum muhr. Ixtiyoriy maxfiy sana/kod (`14.02`) — xato kiritilsa yumshoq tebranish va maslahat chiqadi.
- **Asosiy sahifa (Hero):** Ism/laqab, samimiy tabrik va real vaqtda ishlovchi **«Biz birgamiz»** hisoblagichi (kun, soat, daqiqa, soniya).
- **Xotiralar galereyasi:** 5 ta kartochka. Bosilganda modal oynada kattaroq rasm, sana, manzil va to‘liq hikoya ochiladi (`Esc`, `←`, `→` tugmalari ham ishlaydi).
- **«Nega seni yaxshi ko‘raman?»:** Tugma bosilganda yangi sabab animatsiya bilan chiqadi (takrorlanmasdan barcha sabablar ko‘rib chiqiladi).
- **Sovg‘a / Kuponlar (Gift Vault):** 4 ta yopiq kupon — ochilganda konfetti otiladi, «Ishlatildi» holati `localStorage`’da saqlanadi.
- **Yakuniy maktub:** Yozuv mashinkasi (typewriter) effektida chiqadigan iliq maktub, «Qayta o‘qish», «To‘liq ko‘rish» va **Musiqa** tugmasi (tashqi faylsiz Web Audio API orqali yumshoq pianino kuyi).
- **Kunduzgi / Sham yorug‘i rejimi:** Dark/Light rejim almashinuvi.

## Shaxsiy ma’lumotlarni o‘zgartirish

Barcha shaxsiy ma’lumotlar bitta faylda jamlangan: [`src/config.js`](./src/config.js).

1. **Ism / murojaat (`[ISM]`):** `recipientName` va `senderName` qiymatlarini o‘zgartiring.
2. **Tanishgan sana (`[YYYY-MM-DD HH:MM]`):** `startDate` va `startDateLabel` qiymatlarini o‘zgartiring.
3. **Maxfiy kod:** `lockScreen.secretCode` (masalan `'14.02'`). Kodni o‘chirib qo‘ymoqchi bo‘lsangiz `requireCode: false` qiling.
4. **Rasmlar (`[ASSETS]`):** O‘z rasmlaringizni `src/assets/` papkasiga qo‘ying, `src/config.js` tepasida import qiling va `memories` ro‘yxatida ko‘rsating.
5. **Yakuniy maktub (`[MAKTUB]`):** `letter.paragraphs` massiviga o‘z so‘zlaringizni yozing.
6. **O‘zingizning musiqangiz (ixtiyoriy):** MP3 faylni `public/music.mp3` qilib qo‘ying va `music.audioUrl` qiymatini `'/music.mp3'` qiling.

## Ishga tushirish

```bash
npm install
npm run dev
```

Production build olish uchun:

```bash
npm run build
npm run preview
```
