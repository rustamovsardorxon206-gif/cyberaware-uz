import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { SeasonalEffect } from "@/components/SeasonalEffect";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="uz"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans">
        <SeasonalEffect />
        {children}
        <AiAssistantWidget />
      </body>
    </html>
  );
}
