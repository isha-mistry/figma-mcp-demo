import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { audienceIntro, audienceItems } from "@/lib/landing-content";
import { figmaAssets } from "@/lib/figma-assets";

const audienceImages = [
  figmaAssets.audienceB2b,
  figmaAssets.audienceFounders,
  figmaAssets.audienceMarketing,
] as const;

export function AudienceSection() {
  return (
    <section className="border-y border-black/10 bg-white py-16 md:py-24">
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
          <PillTag tone="red" className="mx-auto bg-[#ff5858]">
            {audienceIntro.eyebrow}
          </PillTag>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-brand-black md:text-4xl lg:text-[50px] lg:leading-tight">
            {audienceIntro.title}
          </h2>
        </FadeIn>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {audienceItems.map((item, index) => (
            <FadeIn key={item.title}>
              <div className="relative mb-6 aspect-square w-full max-w-[180px] overflow-hidden rounded-2xl bg-soft">
                <Image
                  src={audienceImages[index]}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
              <h3 className="text-2xl font-semibold text-brand-black">{item.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
