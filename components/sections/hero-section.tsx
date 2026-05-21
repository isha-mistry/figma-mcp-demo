import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { PillTag } from "@/components/ui/pill-tag";
import { Body } from "@/components/ui/typography";
import { figmaAssets } from "@/lib/figma-assets";
import { hero } from "@/lib/landing-content";

export function HeroSection() {
  return (
    <section className="px-4 pb-6 pt-4 md:px-6 md:pb-10 md:pt-6">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] md:rounded-[48px] lg:rounded-[60px]">
        <div className="relative min-h-[520px] md:min-h-[640px] lg:min-h-[720px]">
          <Image
            src={figmaAssets.heroBackground}
            alt=""
            fill
            priority
            className="object-cover object-[center_20%]"
            sizes="(max-width: 1320px) 100vw, 1320px"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-black/85 via-brand-red/75 to-brand-red/90" />
          <Container className="relative z-10 flex min-h-[520px] flex-col justify-center py-16 md:min-h-[640px] md:py-24 lg:min-h-[720px]">
            <FadeIn className="flex max-w-4xl flex-col items-start gap-6 text-left lg:max-w-5xl">
              <PillTag tone="glass" className="tracking-[0.12em] md:text-xs">
                {hero.eyebrow}
              </PillTag>
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-[72px] lg:leading-[1.05]">
                {hero.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <Body className="max-w-3xl text-[18px] leading-relaxed text-white/95 md:text-xl">
                {hero.description}
              </Body>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="#contact">{hero.primaryCta}</Button>
                <Button variant="light" href="#services">
                  {hero.secondaryCta}
                </Button>
              </div>
            </FadeIn>
          </Container>
        </div>
      </div>
    </section>
  );
}
