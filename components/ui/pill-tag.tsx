import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type PillTone = "red" | "yellow" | "glass" | "black";

const toneClass: Record<PillTone, string> = {
  red: "bg-brand-red text-white",
  yellow: "bg-[rgba(255,241,97,0.78)] text-brand-black",
  glass: "bg-white/20 text-white backdrop-blur-sm",
  black: "bg-brand-black text-white",
};

type PillTagProps = ComponentPropsWithoutRef<"span"> & {
  tone?: PillTone;
};

export function PillTag({ className, tone = "red", ...props }: PillTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em]",
        toneClass[tone],
        className,
      )}
      {...props}
    />
  );
}
