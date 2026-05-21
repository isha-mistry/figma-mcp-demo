import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { situation } from "@/lib/landing-content";
import { figmaAssets } from "@/lib/figma-assets";

export function SituationSection() {
  return (
    <section id="situation" className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="space-y-6">
            <PillTag tone="yellow">{situation.eyebrow}</PillTag>
            <p className="text-3xl font-semibold leading-snug text-brand-black md:text-[40px] md:leading-tight">
              {situation.lead}
            </p>
            {situation.paragraphs.map((p) => (
              <p key={p} className="text-lg font-semibold leading-relaxed text-brand-black md:text-xl">
                {p}
              </p>
            ))}
            <p className="text-lg font-semibold leading-relaxed text-brand-red md:text-xl">{situation.highlight}</p>
          </FadeIn>
          <FadeIn className="relative aspect-[532/426] w-full overflow-hidden rounded-3xl bg-soft lg:mt-8">
            <Image
              src={figmaAssets.situationImageAlt}
              alt="Collaboration illustration"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
