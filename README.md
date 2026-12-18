# CyberAware UZ — Tashkilotlar uchun kiberxavfsizlik ta’lim platformasi

DIK1305 (**P25**) loyihasi asosida yaratilgan Full-Stack (**Next.js 14 App Router + TypeScript + Tailwind CSS + Prisma + PostgreSQL + AI Failover**) kiberxavfsizlik ta’lim va phishing simulyatsiyasi platformasi.

## Asosiy imkoniyatlar
- **Semantik Light / Dark Dizayn Tizimi:** «Гроза» kiberxavfsizlik rang palitrasi (`#12141F` – `#E4E6F0`) va FOUC’siz bir zumlik mavzu almashinuvi.
- **Ko‘p kanalli simulyator (`Detect Scam Lab`):** `EMAIL`, `TELEGRAM`, `SMS` va ijtimoiy muhandislik ssenariylari, **Hover-to-Inspect** havola tekshiruvi hamda 3 ta qiyinlik darajasi.
- **Tashkilot va Unikal Taklif Havolalari + QR-kod:** Xodimlar pasportsiz (Ism, Familiya, Viloyat/Tuman, Bo‘lim, Lavozim, Telefon, Email + 6 xonali OTP) ro‘yxatdan o‘tadi.
- **Anti-Cheat va Forse-Major:** Fullscreen nazorati, 3x Tab-Switch blokirovkasi, dinamik Email+IP Watermark, 15 soniyalik Heartbeat.
- **Admin Live Monitor + ZIP Audit Log + Risk Heatmap:** Real vaqtda xodimlar natijalari, `.zip` audit log, Bo‘lim × Mavzu xavf xaritasi va CSV eksport.
- **AI Yordamchi + QR Sertifikat:** `UZ ↔ RU ↔ EN` kiber-yordamchi va `/verify/[code]` rasmiy sertifikat tekshiruvi.

## Lokal ishga tushirish

1. `.env.example` faylidan nusxa olib `.env` yarating va `DATABASE_URL` hamda `JWT_SECRET` (kamida 32 belgi) qiymatlarini kiriting.
2. Kutubxonalarni o‘rnating va bazani sozlang:
   ```bash
   npm install
   npm run db:push
   npm run db:seed
   npm run dev
   ```
3. Avtomatik testlarni ishga tushiring:
   ```bash
   npm test
   ```

## Xavfsizlik qoidalari (Production)
- Production muhitida `JWT_SECRET` majburiy (standart fallback o‘chirilgan).
- Demo seed skripti production muhitida bloklangan (`ALLOW_PROD_SEED=true` qo‘lda berilmaguncha ishlamaydi).
- Parollar `SEED_ADMIN_PASSWORD` va `SEED_EMPLOYEE_PASSWORD` muhit o‘zgaruvchilari orqali beriladi.
- `npm run build` bazani o‘zgartirmaydi (`prisma generate && next build`). Sxema yangilash alohida `npm run db:push` orqali bajariladi.
