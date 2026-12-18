import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink transition-colors duration-200">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
