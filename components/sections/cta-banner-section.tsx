import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { PillTag } from "@/components/ui/pill-tag";
import { Body } from "@/components/ui/typography";
import { ctaBanner } from "@/lib/landing-content";

export function CtaBannerSection() {
  return (
    <section id="contact" className="bg-brand-red py-20 text-white md:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-4xl text-center">
          <PillTag tone="glass" className="mx-auto border border-white/25 bg-white/15">
            {ctaBanner.eyebrow}
          </PillTag>
          <h2 className="mt-8 text-3xl font-semibold leading-tight md:text-4xl lg:text-[50px] lg:leading-tight">
            {ctaBanner.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <Body className="mx-auto mt-6 max-w-3xl text-lg text-white/90 md:text-2xl">{ctaBanner.subtitle}</Body>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="mailto:hello@closedloop.co">{ctaBanner.primaryCta}</Button>
            <Button variant="dark" href="#work">
              {ctaBanner.secondaryCta}
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
