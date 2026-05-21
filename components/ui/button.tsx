"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "dark" | "light";

type ButtonProps = {
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  children?: ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const variantClassMap: Record<ButtonVariant, string> = {
  primary: "bg-brand-yellow text-brand-black shadow-[0_4px_0_0_var(--color-brand-gold)]",
  dark: "bg-brand-black text-brand-yellow shadow-[0_4px_0_0_var(--color-brand-gold)]",
  light: "bg-white text-brand-black shadow-[0_4px_0_0_var(--color-brand-gold)]",
};

const interactiveClasses =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red";

export function Button({
  className,
  variant = "primary",
  href,
  children,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const styled = cn(interactiveClasses, variantClassMap[variant], className);

  if (href) {
    return (
      <Link href={href} className={styled}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={styled}
    >
      {children}
    </motion.button>
  );
}
