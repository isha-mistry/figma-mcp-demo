"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUpProps } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FadeIn({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div {...fadeUpProps} className={cn(className)}>
      {children}
    </motion.div>
  );
}
