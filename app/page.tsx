import { AiExecutionSection } from "@/components/sections/ai-execution-section";
import { AudienceSection } from "@/components/sections/audience-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProofQuoteSection } from "@/components/sections/proof-quote-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { SituationSection } from "@/components/sections/situation-section";
import { StatsMetricsSection } from "@/components/sections/stats-metrics-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TickerStrip } from "@/components/sections/ticker-strip";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-brand-black">
      <SiteHeader />
      <HeroSection />
      <TickerStrip />
      <SituationSection />
      <ProofQuoteSection />
      <StatsMetricsSection />
      <ServicesSection />
      <AiExecutionSection />
      <ProcessSection />
      <AudienceSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBannerSection />
      <SiteFooter />
    </main>
  );
}
