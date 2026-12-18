import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { SeasonalEffect } from "@/components/SeasonalEffect";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "CyberAware UZ — Kiberxavfsizlik Ta’lim va Simulyatsiya Platformasi",
  description:
    "Kiberxavfsizlikni amaliy mashqlar, phishing simulyatsiyasi va o‘quv qo‘llanmalari orqali o‘rganing.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('cyberlearn-theme');
    var isDark = saved ? saved === 'dark' : true;
    var root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={inter.className}>
        <SeasonalEffect />
        {children}
        <AiAssistantWidget />
      </body>
    </html>
  );
}
