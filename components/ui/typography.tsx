import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cn(
        "inline-flex rounded-full bg-brand-red px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white",
        className,
      )}
      {...props}
    />
  );
}

export function Heading({ className, ...props }: ComponentPropsWithoutRef<"h2">) {
  return <h2 className={cn("text-4xl font-semibold leading-tight md:text-5xl", className)} {...props} />;
}

export function Body({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-base leading-8 text-slate-600 md:text-lg", className)} {...props} />;
}
