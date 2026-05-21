"use client";

import { motion } from "framer-motion";
import { tickerItems } from "@/lib/landing-content";

export function TickerStrip() {
  const phrase = tickerItems.join("   •   ");
  const duplicated = `${phrase}   •   ${phrase}`;

  return (
    <div className="border-y border-brand-accent-red bg-brand-accent-red py-5 text-white">
      <div className="relative overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap text-[15px] font-medium uppercase tracking-wide md:text-[17px] lg:text-[19px]"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <span className="pr-16">{duplicated}</span>
          <span className="pr-16">{duplicated}</span>
        </motion.div>
      </div>
    </div>
  );
}
