import Image from "next/image";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { testimonials, testimonialsIntro } from "@/lib/landing-content";
import { figmaAssets } from "@/lib/figma-assets";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  return (
    <section id="work" className="relative overflow-hidden bg-soft py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src={figmaAssets.testimonialsBackdrop}
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/60" />
      </div>
      <Container className="relative z-10">
        <FadeIn className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <PillTag tone="black" className="mx-auto">
            {testimonialsIntro.eyebrow}
          </PillTag>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-brand-black md:text-4xl lg:text-[50px]">
            {testimonialsIntro.title}
          </h2>
        </FadeIn>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <FadeIn key={t.author}>
              <figure
                className={cn(
                  "flex h-full min-h-[280px] flex-col justify-between rounded-3xl p-8 shadow-sm md:p-10",
                  t.tone === "dark" ? "bg-brand-black text-white" : "bg-white text-brand-black",
                )}
              >
                <blockquote className="text-lg font-semibold leading-relaxed md:text-xl">{t.quote}</blockquote>
                <figcaption
                  className={cn(
                    "mt-8 text-[17px] font-medium",
                    t.tone === "dark" ? "text-white/80" : "text-muted",
                  )}
                >
                  {t.author}
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
