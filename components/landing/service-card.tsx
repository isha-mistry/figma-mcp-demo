import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { figmaAssets } from "@/lib/figma-assets";

type ServiceCardProps = ComponentPropsWithoutRef<"article"> & {
  step: string;
  title: string;
  description: string;
  bullets: readonly string[];
  cta: string;
  variant: "dark" | "light";
};

export function ServiceCard({
  step,
  title,
  description,
  bullets,
  cta,
  variant,
  className,
  ...props
}: ServiceCardProps) {
  const isDark = variant === "dark";

  return (
    <article
      className={cn(
        "flex min-h-[531px] flex-col overflow-hidden rounded-2xl border border-black/10",
        isDark ? "bg-brand-black text-white" : "bg-[#dddddf] text-brand-black",
        className,
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col px-8 pb-6 pt-8">
        <p className="text-2xl font-semibold text-brand-red">{step}</p>
        <h3 className="mt-6 text-[28px] font-semibold leading-snug md:text-[30px]">{title}</h3>
        <p className={cn("mt-5 text-[17px] leading-relaxed", isDark ? "text-white/90" : "text-brand-black/90")}>
          {description}
        </p>
        <div className="my-8 border-t border-black/10" />
        <ul className="space-y-3 text-[17px]">
          {bullets.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-brand-red">•</span>
              <span className={isDark ? "text-white/90" : "text-brand-black"}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div
        className={cn(
          "flex h-[61px] items-center justify-between px-8 text-[22px] font-semibold",
          isDark ? "bg-brand-red text-white" : "bg-brand-black text-white",
        )}
      >
        <span>{cta}</span>
        <span className="relative block size-[35px] shrink-0">
          <Image
            src={figmaAssets.evaDiagonalArrow}
            alt=""
            fill
            className="object-contain"
            sizes="35px"
          />
        </span>
      </div>
    </article>
  );
}
