"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { PillTag } from "@/components/ui/pill-tag";
import { faqIntro, faqItems } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <FadeIn className="mb-12 max-w-xl">
          <PillTag tone="red">{faqIntro.eyebrow}</PillTag>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-brand-black md:text-4xl lg:text-[50px] lg:leading-tight">
            {faqIntro.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </FadeIn>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {faqItems.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className={cn(
                    "flex w-full items-start justify-between gap-6 px-5 py-6 text-left md:px-8 md:py-8",
                    open ? "bg-brand-yellow/90" : "bg-white hover:bg-soft/80",
                  )}
                >
                  <span className="flex-1 text-xl font-semibold text-brand-black md:text-2xl">{item.question}</span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-black/20 text-3xl font-light leading-none text-brand-red md:size-12 md:text-4xl">
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <div className="border-t border-black/10 bg-brand-yellow/90 px-5 pb-8 pt-0 md:px-8 md:pb-10">
                    <p className="max-w-3xl text-lg leading-relaxed text-brand-black/85">{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
