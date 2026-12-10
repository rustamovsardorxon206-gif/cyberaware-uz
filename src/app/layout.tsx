import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "CyberAware UZ — Cybersecurity Awareness Platform",
  description: "Kiberxavfsizlikni amaliy mashqlar, phishing simulyatsiyasi va o‘quv qo‘llanmalari orqali o‘rganing.",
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
