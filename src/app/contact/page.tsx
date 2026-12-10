import { MarketingShell } from "@/components/MarketingShell";
import { PageIntro } from "@/components/PageIntro";
import { AnimatedContactSection } from "@/components/AnimatedContactSection";

export default function ContactPage() {
  return (
    <MarketingShell>
      <PageIntro
        eyebrow="CONTACT / ALOQA"
        title={
          <>
            Keling, <span className="text-cyan-300">bog‘lanamiz.</span>
          </>
        }
        description="Platforma, hamkorlik yoki kiberxavfsizlik bo‘yicha savollaringiz bo‘lsa, Sardorxon Rustamovga bevosita xabar yuboring."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <AnimatedContactSection />
      </section>
    </MarketingShell>
  );
}
