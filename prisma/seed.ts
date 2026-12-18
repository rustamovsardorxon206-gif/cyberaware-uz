import { PrismaClient, Role, Channel, Difficulty, AttemptStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_PROD_SEED !== "true") {
    throw new Error(
      "Refusing to run demo seed in production. Set ALLOW_PROD_SEED=true explicitly if intended."
    );
  }
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "DevAdmin!2026";
  const employeePassword = process.env.SEED_EMPLOYEE_PASSWORD || "DevEmployee!2026";
  console.log("Seeding CyberAware UZ database...");

  // 1. Organization
  const org = await prisma.organization.upsert({
    where: { slug: "toshkent-raqamli-markaz" },
    update: {},
    create: {
      name: "Toshkent Raqamli Texnologiyalar Markazi",
      slug: "toshkent-raqamli-markaz",
    },
  });

  // 2. Group
  const group = await prisma.group.create({
    data: {
      name: "Yangi xodimlar — 2026",
      description: "2026-yilgi kiberxavfsizlik bo‘yicha asosiy o‘quv guruhi",
      organizationId: org.id,
    },
  });

  // 3. Hidden Admin / Manager Account
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cyberlearn.uz" },
    update: {},
    create: {
      email: "admin@cyberlearn.uz",
      passwordHash: adminHash,
      firstName: "Azizbek",
      lastName: "Karimov",
      department: "Axborot texnologiyalari (IT)",
      position: "Kiberxavfsizlik bo‘yicha mas’ul",
      region: "Toshkent shahri",
      district: "Yunusobod tumani",
      phone: "+998 90 100 00 01",
      role: Role.MANAGER,
      emailVerifiedAt: new Date(),
      organizationId: org.id,
    },
  });

  // 4. 4 Core Topics (P25 balanced design)
  const topicDefs = [
    {
      code: "sender_address",
      nameUz: "Jo‘natuvchi manzilini tekshirish",
      nameRu: "Проверка адреса отправителя",
      nameEn: "Sender Address Verification",
      description: "Soxta domenlar, Reply-To farqi va brend spoofingini aniqlash",
    },
    {
      code: "phishing_links",
      nameUz: "Phishing havolalar va QR",
      nameRu: "Фишинговые ссылки и QR",
      nameEn: "Phishing Links & QR",
      description: "Homoglyph URL lar va yashirin havolalarni hover orqali tekshirish",
    },
    {
      code: "file_security",
      nameUz: "Fayl va qurilma xavfsizligi",
      nameRu: "Безопасность файлов и устройств",
      nameEn: "File & Device Security",
      description: "Xavfli .apk/.zip biriktirmalar va tasdiqlangan hujjatlarni ajratish",
    },
    {
      code: "social_engineering",
      nameUz: "Ijtimoiy muhandislik va bosim",
      nameRu: "Социальная инженерия",
      nameEn: "Social Engineering & Urgency",
      description: "Rahbar nomidan shoshilinch to‘lov so‘rovlari va psixologik bosim",
    },
  ];

  const topics: Record<string, string> = {};
  for (const t of topicDefs) {
    const rec = await prisma.topic.upsert({
      where: { organizationId_code: { organizationId: org.id, code: t.code } },
      update: {},
      create: { ...t, organizationId: org.id },
    });
    topics[t.code] = rec.id;
  }

  // 5. 8 Balanced Multi-Channel Scenarios (5 Phishing + 3 Safe, 2 per topic, 3 difficulties)
  const scenarioDefs = [
    {
      topicCode: "sender_address",
      channel: Channel.EMAIL,
      difficulty: Difficulty.MEDIUM,
      points: 2,
      title: "Hisobingizni zudlik bilan tasdiqlang",
      senderName: "IT Xavfsizlik Xizmati",
      senderEmail: "support@secure-login.example",
      replyTo: "collector99@free-mail.xyz",
      subject: "DIQQAT: Korporativ hisobingiz 2 soat ichida bloklanadi",
      body: "Hurmatli xodim, tizimda shubhali kirish aniqlandi. Hisobingizni saqlab qolish uchun quyidagi havola orqali parolingizni qayta tasdiqlang.",
      linkText: "Hisobni tasdiqlash",
      hiddenUrl: "https://secure-login.example/verify-account?id=8821",
      attachmentName: null,
      isPhishing: true,
      redFlagTarget: "sender",
      redFlagsJson: JSON.stringify([
        "Jo‘natuvchi manzili tashkilot domeni emas (@secure-login.example)",
        "Reply-To manzili umuman boshqa shubhali pochtaga yo‘naltirilgan",
        "2 soat ichida bloklanadi degan sun’iy shoshilinch bosim mavjud",
      ]),
      explanation:
        "Bu klassik phishing xati: jo‘natuvchi manzili rasmiy tashkilot domeniga mos kelmaydi va Reply-To boshqa shubhali pochtaga ko‘rsatilgan.",
    },
    {
      topicCode: "sender_address",
      channel: Channel.EMAIL,
      difficulty: Difficulty.HARD,
      points: 3,
      title: "Office 365 parol muddati tugadi (Dropbox spoofing)",
      senderName: "Dropbox Office Support",
      senderEmail: "support.services@supportservices365.com",
      replyTo: "support.services@supportservices365.com",
      subject: "Action required: Parolingiz bugun tugaydi",
      body: "Salom, sizning Office 365 hisobingiz paroli bugun muddati tugaydi. Eski parolingizni saqlab qolish uchun pastdagi tugmani bosing.",
      linkText: "Eski parolni saqlab qolish",
      hiddenUrl: "http://office365-keep-pass.supportservices365.com/login",
      attachmentName: null,
      isPhishing: true,
      redFlagTarget: "sender",
      redFlagsJson: JSON.stringify([
        "Xat Office 365 haqida, lekin jo‘natuvchi nomi Dropbox deb ko‘rsatilgan",
        "Domen rasmiy microsoft.com emas (@supportservices365.com)",
        "Havola HTTP orqali tashqi soxta sahifaga olib boradi",
      ]),
      explanation:
        "Brend spoofingi: Office 365 xabari Dropbox nomidan va rasmiy bo‘lmagan supportservices365.com domenidan yuborilgan.",
    },
    {
      topicCode: "phishing_links",
      channel: Channel.SMS,
      difficulty: Difficulty.HARD,
      points: 3,
      title: "Soxta soliq/bank SMS havolasi (Homoglyph)",
      senderName: "SoliqInfo",
      senderEmail: "+998 99 000 11 22",
      replyTo: null,
      subject: "Soliq qarzdorligi haqida ogohlantirish",
      body: "Hurmatli fuqaro! Sizda 450 000 so‘m miqdorida qarzdorlik aniqlandi. Jarima qo‘llanilmasligi uchun bugun tekshiring:",
      linkText: "my.so1iq.uz/check",
      hiddenUrl: "https://my.so1iq-cabinet.example/pay",
      attachmentName: null,
      isPhishing: true,
      redFlagTarget: "link",
      redFlagsJson: JSON.stringify([
        "Domen nomida 'l' harfi o‘rniga '1' raqami ishlatilgan (so1iq)",
        "Rasmiy davlat SMS'lari oddiy +998 mobil raqamidan kelmaydi",
        "Yashirin URL rasmiy .gov.uz yoki soliq.uz domeniga tegishli emas",
      ]),
      explanation:
        "Homoglyph hujumi: havolada 'soliq' so‘zi 'so1iq' qilib o‘zgartirilgan va xabar rasmiy qisqa raqamdan emas, oddiy mobil raqamdan kelgan.",
    },
    {
      topicCode: "phishing_links",
      channel: Channel.EMAIL,
      difficulty: Difficulty.MEDIUM,
      points: 2,
      title: "Ichki HR portalidan 2026-yilgi ta’til jadvali",
      senderName: "Kadrlar bo‘limi (HR)",
      senderEmail: "hr@markaz.uz",
      replyTo: "hr@markaz.uz",
      subject: "2026-yilgi mehnat ta’tili jadvali tasdiqlandi",
      body: "Hurmatli hamkasblar, 2026-yil uchun tasdiqlangan ta’til jadvali bilan tashkilotimizning rasmiy ichki portalida tanishishingiz mumkin.",
      linkText: "Ichki HR portalini ochish",
      hiddenUrl: "https://portal.markaz.uz/hr/vacation-2026",
      attachmentName: null,
      isPhishing: false,
      redFlagTarget: null,
      redFlagsJson: JSON.stringify([
        "Jo‘natuvchi rasmiy korporativ domen (@markaz.uz)",
        "Havola ham aynan rasmiy https://portal.markaz.uz manziliga olib boradi",
        "Parol yoki karta ma’lumoti so‘ralmagan, sun’iy bosim yo‘q",
      ]),
      explanation:
        "Bu XAVFSIZ ichki ishchi xabar: domen, Reply-To va havola bir-biriga to‘liq mos keladi hamda maxfiy ma’lumot talab qilinmaydi.",
    },
    {
      topicCode: "file_security",
      channel: Channel.TELEGRAM,
      difficulty: Difficulty.EASY,
      points: 1,
      title: "Telegram'da shubhali .apk «Mukofot ro‘yxati» fayli",
      senderName: "Buxgalteriya (Yangi akkaunt)",
      senderEmail: "@buxgalteriya_yordamchi_2026",
      replyTo: null,
      subject: "Dekabr oyi mukofot puli ro‘yxati",
      body: "Assalomu alaykum! Yangi yil mukofot pullari ro‘yxati chiqdi, o‘zingizning ismingizni tekshirib oling. Faylni ochib ko‘ring 👇",
      linkText: null,
      hiddenUrl: null,
      attachmentName: "Mukofot_Royxati_2026.apk",
      isPhishing: true,
      redFlagTarget: "attachment",
      redFlagsJson: JSON.stringify([
        "Hujjat o‘rniga Android ilova fayli (.apk) yuborilgan",
        "Telegram orqali noma’lum yangi akkauntdan kelgan",
        "Moliyaviy qiziqish (mukofot puli) orqali e’tiborni chalg‘itmoqda",
      ]),
      explanation:
        "O‘zbekistonda eng ko‘p tarqalgan Telegram hujumi: jadval/hujjat niqobi ostida zararli .apk dasturi yuboriladi. Hujjat hech qachon .apk bo‘lmaydi!",
    },
    {
      topicCode: "file_security",
      channel: Channel.EMAIL,
      difficulty: Difficulty.EASY,
      points: 1,
      title: "IT bo‘limining haftalik xavfsizlik byulleteni",
      senderName: "IT Xavfsizlik Bo‘limi",
      senderEmail: "security-bulletin@markaz.uz",
      replyTo: "security-bulletin@markaz.uz",
      subject: "Haftalik kiberxavfsizlik eslatmasi — №48",
      body: "Hamkasblar, joriy haftadagi parol gigiyenasi va ikki bosqichli autentifikatsiya bo‘yicha qisqa yo‘riqnoma ilovada yuborildi. Hech qanday shoshilinch amal talab etilmaydi.",
      linkText: null,
      hiddenUrl: null,
      attachmentName: "Xavfsizlik_Byulleteni_48.pdf",
      isPhishing: false,
      redFlagTarget: null,
      redFlagsJson: JSON.stringify([
        "Rasmiy korporativ manzil (@markaz.uz)",
        "Kutilgan haftalik xabarnoma va oddiy PDF hujjat",
        "Shubhali havola yoki parol kiritish talabi mavjud emas",
      ]),
      explanation:
        "Bu XAVFSIZ axborot xati: rasmiy ichki manzildan yuborilgan va odatiy PDF byulleten ilova qilingan.",
    },
    {
      topicCode: "social_engineering",
      channel: Channel.TELEGRAM,
      difficulty: Difficulty.HARD,
      points: 3,
      title: "Rahbar nomidan shoshilinch to‘lov so‘rovi (BEC)",
      senderName: "Direktor — B. Rustamov",
      senderEmail: "@b_rustamov_official99",
      replyTo: null,
      subject: "Zudlik bilan to‘lov qilish kerak",
      body: "Hozir yig‘ilishdaman, qo‘ng‘iroq qila olmayman. Hamkor kompaniyaga 14 500 000 so‘mni zudlik bilan shu karta/hisobga o‘tkazib yuboring, 15 daqiqada hisobot kerak. Hech kimga aytmang.",
      linkText: null,
      hiddenUrl: null,
      attachmentName: null,
      isPhishing: true,
      redFlagTarget: "urgency",
      redFlagsJson: JSON.stringify([
        "«Qo‘ng‘iroq qila olmayman» va «hech kimga aytmang» — klassik BEC belgisi",
        "Yangi/noma’lum Telegram username orqali rahbar rasmini qo‘yib yozilgan",
        "Moliyaviy amalni rasmiy hujjatsiz 15 daqiqada bajarishga bosim",
      ]),
      explanation:
        "Business Email/Telegram Compromise (BEC): firibgar rahbar nomidan kirib, tekshirishga imkon bermaslik uchun «yig‘ilishdaman, qo‘ng‘iroq qilmang» bahonasini ishlatadi.",
    },
    {
      topicCode: "social_engineering",
      channel: Channel.EMAIL,
      difficulty: Difficulty.EASY,
      points: 1,
      title: "Jamoa uchrashuvi vaqti 11:00 ga ko‘chirildi",
      senderName: "Loyiha ofisi (PMO)",
      senderEmail: "pm-office@markaz.uz",
      replyTo: "pm-office@markaz.uz",
      subject: "Sprint yig‘ilishi ertaga soat 11:00 da (304-xona)",
      body: "Salom hammaga! Ertangi haftalik rejalashtirish uchrashuvi soat 10:00 dan 11:00 ga ko‘chirildi. O‘zgartirish korporativ taqvimda ham yangilandi.",
      linkText: null,
      hiddenUrl: null,
      attachmentName: null,
      isPhishing: false,
      redFlagTarget: null,
      redFlagsJson: JSON.stringify([
        "Rasmiy ichki pochta (@markaz.uz)",
        "Hech qanday shubhali havola, fayl yoki maxfiy ma’lumot so‘rovi yo‘q",
        "Oddiy ishchi jarayon xabari",
      ]),
      explanation:
        "Bu XAVFSIZ ishchi xabar: har bir xatdan asossiz shubhalanmaslik va haqiqiy ichki muloqotni to‘g‘ri ajratish ham muhim.",
    },
  ];

  const createdScenarios = [];
  for (const s of scenarioDefs) {
    const sc = await prisma.scenario.create({
      data: {
        topicId: topics[s.topicCode],
        organizationId: org.id,
        channel: s.channel,
        difficulty: s.difficulty,
        points: s.points,
        title: s.title,
        senderName: s.senderName,
        senderEmail: s.senderEmail,
        replyTo: s.replyTo,
        subject: s.subject,
        body: s.body,
        linkText: s.linkText,
        hiddenUrl: s.hiddenUrl,
        attachmentName: s.attachmentName,
        isPhishing: s.isPhishing,
        redFlagTarget: s.redFlagTarget,
        redFlagsJson: s.redFlagsJson,
        explanation: s.explanation,
      },
    });
    createdScenarios.push({ ...sc, topicCode: s.topicCode });
  }

  // 6. Active Campaign
  const campaign = await prisma.campaign.create({
    data: {
      title: "Cybersecurity Awareness — 2026",
      description: "Yangi xodimlar uchun shubhali xabarlarni (Email, Telegram, SMS) aniqlash bo‘yicha amaliy kampaniya",
      organizationId: org.id,
      groupId: group.id,
      durationMinutes: 25,
      passingScore: 75,
      randomizeOrder: true,
      status: "ACTIVE",
      scenarios: {
        create: createdScenarios.map((sc, idx) => ({
          scenarioId: sc.id,
          orderIndex: idx,
        })),
      },
    },
  });

  // 7. Active Invite Link for Demo
  await prisma.inviteLink.upsert({
    where: { token: "yangi-xodimlar-2026" },
    update: {},
    create: {
      token: "yangi-xodimlar-2026",
      title: "Yangi xodimlar 2026 — Umumiy taklif havolasi",
      organizationId: org.id,
      groupId: group.id,
      campaignId: campaign.id,
      maxUses: 50,
      usedCount: 10,
      isActive: true,
      createdById: admin.id,
    },
  });

  // 8. 10 Demo Employees (8 completed with 'sender_address' as weakest ~44%, 2 unstarted for live demo!)
  const empHash = await bcrypt.hash(employeePassword, 10);
  const demoEmployees = [
    { email: "jasur@cyberlearn.uz", firstName: "Jasur", lastName: "Toshmatov", department: "Buxgalteriya", position: "Bosh hisobchi", region: "Toshkent shahri", district: "Chilonzor tumani", completed: true, senderOk: [false, false], linkOk: [true, true], fileOk: [true, true], socialOk: [true, true] },
    { email: "nilufar@cyberlearn.uz", firstName: "Nilufar", lastName: "Sodiqova", department: "Buxgalteriya", position: "Hisobchi", region: "Toshkent shahri", district: "Mirobod tumani", completed: true, senderOk: [true, false], linkOk: [false, true], fileOk: [true, true], socialOk: [true, true] },
    { email: "sardor.m@cyberlearn.uz", firstName: "Sardor", lastName: "Mirzayev", department: "Axborot texnologiyalari (IT)", position: "Tizim administratori", region: "Toshkent shahri", district: "Yunusobod tumani", completed: true, senderOk: [true, true], linkOk: [true, true], fileOk: [true, true], socialOk: [true, true] },
    { email: "madina@cyberlearn.uz", firstName: "Madina", lastName: "Alimova", department: "Kadrlar bo‘limi (HR)", position: "HR mutaxassisi", region: "Samarqand viloyati", district: "Samarqand shahri", completed: true, senderOk: [false, false], linkOk: [true, true], fileOk: [true, true], socialOk: [false, true] },
    { email: "bobur@cyberlearn.uz", firstName: "Bobur", lastName: "Rahimov", department: "Moliya va rejalashtirish", position: "Iqtisodchi", region: "Farg‘ona viloyati", district: "Farg‘ona shahri", completed: true, senderOk: [false, true], linkOk: [false, true], fileOk: [true, true], socialOk: [true, true] },
    { email: "sevara@cyberlearn.uz", firstName: "Sevara", lastName: "Xolmatova", department: "Devonxona va hujjat aylanishi", position: "Ish yurituvchi", region: "Toshkent viloyati", district: "Qibray tumani", completed: true, senderOk: [false, false], linkOk: [true, false], fileOk: [false, true], socialOk: [true, true] },
    { email: "otabek@cyberlearn.uz", firstName: "Otabek", lastName: "Nazarov", department: "Rahbariyat", position: "Bo‘lim boshlig‘i", region: "Buxoro viloyati", district: "Buxoro shahri", completed: true, senderOk: [true, false], linkOk: [true, true], fileOk: [true, true], socialOk: [true, true] },
    { email: "gulnora@cyberlearn.uz", firstName: "Gulnora", lastName: "Yusupova", department: "Kadrlar bo‘limi (HR)", position: "Yetakchi mutaxassis", region: "Andijon viloyati", district: "Andijon shahri", completed: true, senderOk: [true, false], linkOk: [true, true], fileOk: [true, false], socialOk: [true, true] },
    // 2 Unstarted Employees for LIVE P25 Demo
    { email: "dilshod@cyberlearn.uz", firstName: "Dilshod", lastName: "Qodirov", department: "Buxgalteriya", position: "Katta mutaxassis", region: "Toshkent shahri", district: "Shayxontohur tumani", completed: false, senderOk: [], linkOk: [], fileOk: [], socialOk: [] },
    { email: "malika@cyberlearn.uz", firstName: "Malika", lastName: "Ergasheva", department: "Moliya va rejalashtirish", position: "Mutaxassis", region: "Toshkent shahri", district: "Mirzo Ulug‘bek tumani", completed: false, senderOk: [], linkOk: [], fileOk: [], socialOk: [] },
  ];

  const maxPoints = createdScenarios.reduce((acc, s) => acc + s.points, 0);

  for (let i = 0; i < demoEmployees.length; i++) {
    const e = demoEmployees[i];
    const u = await prisma.user.upsert({
      where: { email: e.email },
      update: {},
      create: {
        email: e.email,
        passwordHash: empHash,
        firstName: e.firstName,
        lastName: e.lastName,
        birthDate: "1996-05-14",
        region: e.region,
        district: e.district,
        department: e.department,
        position: e.position,
        phone: `+998 90 200 10 0${i}`,
        role: Role.EMPLOYEE,
        emailVerifiedAt: new Date(),
        organizationId: org.id,
      },
    });

    await prisma.groupMember.upsert({
      where: { groupId_userId: { groupId: group.id, userId: u.id } },
      update: {},
      create: { groupId: group.id, userId: u.id },
    });

    if (e.completed) {
      const flags = [...e.senderOk, ...e.linkOk, ...e.fileOk, ...e.socialOk];
      let earned = 0;
      const answerCreates = createdScenarios.map((sc, idx) => {
        const ok = flags[idx];
        if (ok) earned += sc.points;
        return {
          scenarioId: sc.id,
          selectedIsPhishing: ok ? sc.isPhishing : !sc.isPhishing,
          isCorrect: ok,
          earnedPoints: ok ? sc.points : 0,
        };
      });
      const scorePercent = Math.round((earned / maxPoints) * 100);
      await prisma.attempt.create({
        data: {
          campaignId: campaign.id,
          userId: u.id,
          status: AttemptStatus.COMPLETED,
          remainingSeconds: 820 - i * 40,
          currentQuestionIdx: createdScenarios.length,
          scenarioOrderJson: JSON.stringify(createdScenarios.map((s) => s.id)),
          tabSwitchCount: i % 3 === 0 ? 1 : 0,
          scorePercent,
          earnedPoints: earned,
          maxPoints,
          deviceInfo: i % 2 === 0 ? "Windows 11 · Chrome 131" : "macOS · Safari 18",
          ipAddress: `195.158.12.${20 + i}`,
          certificateCode: scorePercent >= 75 ? `CERT-2026-${1000 + i}` : null,
          completedAt: new Date(Date.now() - (i + 1) * 3600 * 1000),
          answers: { create: answerCreates },
        },
      });
    }
  }

  console.log("Seed completed successfully!");
  console.log("Demo accounts seeded using SEED_ADMIN_PASSWORD / SEED_EMPLOYEE_PASSWORD env vars.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
