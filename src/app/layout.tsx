import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "CyberLearn — Tashkilotlar uchun kiberxavfsizlik o‘quv portali",
  description: "Raqamli xavfsizlik bilimdan boshlanadi. Phishing va ijtimoiy muhandislikka qarshi amaliy trenajyor.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <AiAssistantWidget />
      </body>
    </html>
  );
}
