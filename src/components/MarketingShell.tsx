import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function MarketingShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen overflow-hidden bg-[#050B18] text-slate-100"><SiteHeader /><main>{children}</main><SiteFooter /></div>;
}
