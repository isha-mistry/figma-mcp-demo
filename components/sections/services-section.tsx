import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/landing/service-card";
import { Heading } from "@/components/ui/typography";
import { PillTag } from "@/components/ui/pill-tag";
import { serviceCards, servicesIntro } from "@/lib/landing-content";

export function ServicesSection() {
  return (
    <section id="services" className="bg-soft py-16 md:py-24">
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
          <PillTag tone="red" className="mx-auto">
            {servicesIntro.eyebrow}
          </PillTag>
          <Heading className="mt-6 text-balance">{servicesIntro.title}</Heading>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-brand-black/85 md:text-xl">
            {servicesIntro.subtitle}
          </p>
        </FadeIn>
        <div className="grid gap-6 lg:grid-cols-3">
          {serviceCards.map((card) => (
            <FadeIn key={card.id}>
              <ServiceCard
                step={card.id}
                title={card.title}
                description={card.description}
                bullets={card.bullets}
                cta={card.cta}
                variant={card.variant}
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
