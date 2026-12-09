# CyberLearn — P25 Tashkilotlar uchun kiberxavfsizlik o‘quv portali

DIK1305 (**P25**) individual loyihasi asosida yaratilgan to‘liq Full-Stack (**Next.js 14 App Router + TypeScript + Tailwind CSS + Prisma + PostgreSQL + Gemini AI**) platforma.

## Asosiy imkoniyatlar
- **Yashirin Admin Paneli:** Ommaviy saytda hech qanday «Admin» tugmasi yo‘q. Kirish faqat maxsus URL orqali: `/admin/sec-portal/login`
- **Tashkilot va Unikal Taklif Havolalari + QR-kod:** Admin yangi tashkilot/jamoa uchun ishlaydigan link va QR-kod yaratadi; xodimlar pasportsiz (Ism, Familiya, Viloyat/Tuman, Bo‘lim, Lavozim, Telefon, Email + 6 xonali OTP) ro‘yxatdan o‘tadi.
- **Parolni tiklash (Email OTP):** Unutilgan parolni elektron pochtadagi 6 xonali kod orqali tiklash.
- **Ko‘p kanalli simulyator:** `EMAIL`, `TELEGRAM`, `SMS` ko‘rinishlari, **Hover-to-Inspect** yashirin URL tekshiruvi, **Click-the-Red-Flag** va **3 ta qiyinlik darajasi** (Oson 1b, O‘rta 2b, Qiyin 3b).
- **Anti-Cheat va Forse-Major:** Fullscreen + `Esc` qoraytiruvchi oyna, 3x Tab-Switch → avtomatik `LOCKED` (Admin ruxsati bilan ochiladi), dinamik Email+IP **Watermark**, 15 soniyalik **Heartbeat** (svet/internet o‘chsa vaqt to‘xtab qoladi).
- **Admin Live Monitor + ZIP Audit Log + Risk Heatmap:** Real vaqtda xodimlar IP/qurilmasini kuzatish, `.zip` audit log yuklab olish, Bo‘lim × Mavzu Xavf Xaritasi va CSV eksport.
- **Gemini AI Agent + ZIP Savol Yuklash + QR Sertifikat:** Progressive keshli tarjima (`UZ ↔ RU ↔ EN`), AI Shaxsiy Kiber-Murabbiy, `.zip` fayldan savol import qilish va `/verify/[code]` rasmiy sertifikat sahifasi.

---

## VS Code'da 3 daqiqada ishga tushirish

1. Arxivni ochib VS Code'da `cyberlearn-p25` papkasini oching.
2. `.env.example` faylidan nusxa olib `.env` nom bilan saqlang:
   ```bash
   cp .env.example .env
   ```
3. PostgreSQL bazani ishga tushiring (Docker bilan `docker compose up -d` yoki bepul **Neon.tech** `DATABASE_URL` ni `.env` ga qo‘ying).
4. Kutubxonalarni o‘rnating va demo bazani to‘ldiring:
   ```bash
   npm install
   npx prisma db push
   npx prisma db seed
   npm run dev
   ```

## Tayyor Demo Kirish Ma’lumotlari (Seed'dan keyin)
- **Yashirin Admin Panel:** `http://localhost:3000/admin/sec-portal/login`
  - Email: `admin@cyberlearn.uz` | Parol: `Admin123!`
- **Bo‘sh Demo Xodim (Himoyada jonli yechib ko‘rsatish uchun):** `http://localhost:3000/login`
  - Email: `dilshod@cyberlearn.uz` | Parol: `Xodim123!`
- **Tayyor Taklif Havolasi:** `http://localhost:3000/invite/yangi-xodimlar-2026`

## Vercel'ga bepul joylash (Taqdimot uchun)
1. Loyihani GitHub repoga yuklang.
2. [Neon.tech](https://neon.tech) da bepul PostgreSQL yarating va `DATABASE_URL` ni oling.
3. [Vercel.com](https://vercel.com) da GitHub reponi ulang va Environment Variables qismiga `DATABASE_URL`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL` (hamda ixtiyoriy `GEMINI_API_KEY`, `SMTP_USER`, `SMTP_PASS`) ni kiriting.
4. Deploy tugagach, lokal terminalda `npx prisma db push && npx prisma db seed` ni Neon bazasiga qarata bir marta yurgizing — tayyor!
