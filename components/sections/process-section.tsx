import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { figmaAssets } from "@/lib/figma-assets";
import { processIntro, processSteps } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  return (
    <section id="process" className="bg-soft py-16 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <FadeIn className="relative aspect-[460/330] w-full overflow-hidden rounded-3xl">
            <Image
              src={figmaAssets.situationIllustration}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </FadeIn>
          <FadeIn className="space-y-5">
            <PillTag tone="yellow">{processIntro.eyebrow}</PillTag>
            <h2 className="text-3xl font-semibold leading-tight text-brand-black md:text-4xl lg:text-[40px] lg:leading-[1.25]">
              {processIntro.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-lg leading-relaxed text-muted md:text-xl">{processIntro.subtitle}</p>
          </FadeIn>
        </div>

        <div className="relative mt-14 grid gap-0 border-t border-black/10 pt-14 md:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:pt-20">
          {processSteps.map((step, index) => (
            <FadeIn
              key={step.id}
              className={cn(
                "border-b border-black/10 px-4 py-8 last:border-b-0 md:border-b lg:border-b-0",
                "lg:border-r lg:border-black/10 lg:last:border-r-0",
              )}
            >
              <p className="text-2xl font-semibold text-[#e0b124]">{step.id}</p>
              <h3 className="mt-3 text-2xl font-semibold text-brand-black md:text-3xl">{step.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{step.description}</p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
