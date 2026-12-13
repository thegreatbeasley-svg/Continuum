"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Brand } from "@/components/Brand";
import { EASE } from "@/lib/motion";

/**
 * Minimal navigation: the brand, discreetly. Transparent over the hero, then
 * a soft ivory bar once the visitor moves into the page.
 */
export function Header({ contactEnabled }: { contactEnabled: boolean }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > window.innerHeight * 0.82;
    setSolid((prev) => (prev === next ? prev : next));
  });

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter,box-shadow] duration-700 ${
        solid
          ? "bg-ivory/95 text-forest shadow-[0_1px_0_rgba(38,60,50,0.08)] backdrop-blur-md"
          : "bg-transparent text-ivory"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between px-6 md:h-20 md:px-12">
        <a href="#top" aria-label="Continuum Lifestyle™ — back to top" className="-m-2 p-2">
          <Brand tone={solid ? "dark" : "light"} size={37} wordmarkSize="1.485rem" />
        </a>
        {contactEnabled ? (
          <a
            href="#connect"
            className="eyebrow border-b border-current/40 pb-1 transition-opacity hover:opacity-70"
          >
            Connect
          </a>
        ) : (
          <span className="eyebrow hidden opacity-75 sm:inline">Concept in development</span>
        )}
      </div>
    </motion.header>
  );
}
