import Link from "next/link";
import { ArrowRight, HelpCircle, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";

const questions = [
 ["CyberAware UZ nima?", "CyberAware UZ — kiberxavfsizlik savodxonligini darslar va xavfsiz simulyatsiyalar orqali rivojlantirishga mo‘ljallangan o‘quv platformasi."],
 ["Simulyatordagi xabarlar haqiqiymi?", "Yo‘q. Ochiq demo sahifasidagi xabarlar o‘quv maqsadida yaratilgan. Ular haqiqiy bank, pochta yoki boshqa xizmatlarga ulanmaydi."],
 ["Mashg‘ulotlarni boshlash uchun ro‘yxatdan o‘tish kerakmi?", "Ochiq demo va qo‘llanmalarni ko‘rish uchun ro‘yxatdan o‘tish shart emas. Tashkilot tomonidan tayinlangan kampaniyalar uchun shaxsiy hisob orqali kirish talab qilinadi."],
 ["Tashkilot xodimlari qanday kiradi?", "Agar tashkilotingiz sizga taklif havolasini bergan bo‘lsa, shu havoladan foydalaning. Mavjud hisobingiz bo‘lsa, Kabinetga kirish sahifasiga o‘ting."],
 ["Sertifikatni qanday tekshirish mumkin?", "Sertifikat berilganidan so‘ng undagi noyob kod orqali verifikatsiya sahifasida tekshirish mumkin."],
 ["Demo natijalari shaxsiy kabinetga saqlanadimi?", "Ochiq demo interaktiv namuna bo‘lib, javobni faqat sahifa ichida ko‘rsatadi. U backendga natija yubormaydi."],
 ["Phishing xabarni ko‘rsam nima qilishim kerak?", "Havolani bosmang va faylni ochmang. Xabarni tashkilotingizning IT yoki xavfsizlik mas’uliga xabar qiling. Agar ma’lumot kiritgan bo‘lsangiz, parolni ishonchli qurilmadan almashtiring va mas’ulga darhol bildiring."],
];

export default function FaqPage() {
 return <MarketingShell><PageIntro eyebrow="HELP CENTER / 06" title={<>Savollaringizga <span className="text-sky-700 dark:text-cyan-300">javob toping.</span></>} description="Platforma, mashg‘ulotlar, demo va xavfsizlik bo‘yicha tez-tez beriladigan savollar."/><section className="mx-auto max-w-4xl px-4 py-14 sm:px-6"><div className="mb-6 flex items-center gap-2 text-xs text-ink-muted dark:text-storm-500"><HelpCircle className="h-4 w-4 text-sky-700 dark:text-cyan-300"/> {questions.length} ta savol-javob</div><div className="space-y-3">{questions.map(([q,a],i)=><details key={q} className="group rounded-2xl border border-line dark:border-storm-700/70 bg-surface dark:bg-storm-900 p-5 open:border-sky-200 dark:border-cyan-400/30"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-ink dark:text-storm-100"><span>{q}</span><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface dark:bg-storm-900/80 text-sky-700 dark:text-cyan-200 transition group-open:rotate-45">+</span></summary><p className="mt-4 border-t border-line/70 dark:border-storm-700/50 pt-4 text-sm leading-7 text-ink-muted dark:text-storm-300">{a}</p></details>)}</div><div className="mt-8 rounded-2xl border border-cyan-300/15 bg-[#E3F2FD] text-[#0066E6] dark:bg-[#0B4394]/40 dark:text-cyan-300 p-6"><div className="flex gap-3"><ShieldCheck className="h-6 w-6 shrink-0 text-sky-700 dark:text-cyan-300"/><div><h3 className="font-bold text-ink dark:text-storm-100">Javob topilmadimi?</h3><p className="mt-1 text-xs text-ink-muted dark:text-storm-500">Savolingizni bizga yuboring.</p><Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-cyan-200">Aloqa sahifasi <ArrowRight className="h-4 w-4"/></Link></div></div></div></section></MarketingShell>;
}
