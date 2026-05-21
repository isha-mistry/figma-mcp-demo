import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { aiExecution } from "@/lib/landing-content";
import { figmaAssets } from "@/lib/figma-assets";
export function AiExecutionSection() {
  return (
    <section className="bg-brand-red py-16 text-white md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <FadeIn className="space-y-6">
            <PillTag tone="glass" className="border border-white/30 bg-white/10">
              {aiExecution.eyebrow}
            </PillTag>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-[40px] lg:leading-[1.2]">
              {aiExecution.title}
            </h2>
            {aiExecution.paragraphs.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-white/90 md:text-xl">
                {p}
              </p>
            ))}
          </FadeIn>
          <FadeIn className="relative aspect-[460/380] w-full overflow-hidden rounded-2xl lg:mt-4">
            <Image
              src={figmaAssets.aiIllustration}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 460px"
            />
          </FadeIn>
        </div>

        <FadeIn className="mt-14 rounded-2xl border border-white/25 bg-white p-8 md:p-10 lg:mt-16">
          <div className="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
            {aiExecution.grid.map((item, index) => (
              <div key={item} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white ring-2 ring-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-lg font-medium leading-snug text-brand-black md:text-2xl">{item}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="mt-10 text-center">
          <p className="text-lg text-white/90 md:text-2xl">{aiExecution.outcome}</p>
        </FadeIn>
      </Container>
    </section>
  );
}
