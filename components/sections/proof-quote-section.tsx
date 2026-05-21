import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { proofQuote } from "@/lib/landing-content";

export function ProofQuoteSection() {
  return (
    <section className="bg-brand-black py-16 md:py-20">
      <Container>
        <FadeIn>
          <blockquote className="text-center text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-[50px] lg:leading-tight">
            {proofQuote}
          </blockquote>
        </FadeIn>
      </Container>
    </section>
  );
}
