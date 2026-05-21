import { FadeIn } from "@/components/motion/fade-in";
import { metrics } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

export function StatsMetricsSection() {
  return (
    <section className="border-t border-white/10 bg-brand-black pb-0 pt-0 md:pb-0">
      <div className="mx-auto max-w-[1920px]">
        <div className="grid border-t border-[#444] md:grid-cols-3">
          {metrics.map((m) => (
            <FadeIn
              key={m.value}
              className={cn(
                "border-b border-[#444] px-8 py-12 md:border-b-0 md:border-r md:last:border-r-0",
                m.bg === "white" ? "bg-white text-brand-black" : "bg-brand-black text-white",
              )}
            >
              <p
                className={cn(
                  "text-5xl font-bold md:text-6xl lg:text-[64px]",
                  m.emphasis === "yellow" ? "text-brand-yellow" : "text-brand-red",
                )}
              >
                {m.value}
              </p>
              <p
                className={cn(
                  "mt-4 max-w-xs text-lg font-semibold leading-snug md:text-xl",
                  m.bg === "white" ? "text-brand-black" : "text-white/90",
                )}
              >
                {m.label}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
