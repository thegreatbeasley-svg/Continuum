"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

type Props = {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  /** Seconds before the first line starts. */
  delay?: number;
  stagger?: number;
};

/**
 * Staggered headline reveal: each line rises out of its own mask.
 *
 * The in-view trigger lives on the heading itself (not on the masked line,
 * which starts clipped out of sight and would never report as visible); the
 * lines pick up the state through variants.
 *
 * Text stays real, selectable DOM text (no per-letter splitting) so screen
 * readers and search engines read it normally.
 */
export function Lines({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.16,
}: Props) {
  const Tag = motion[as] as typeof motion.h2;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {lines.map((line, i) => (
        <span key={i} className="-my-[0.06em] block overflow-hidden py-[0.06em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{
              hidden: { y: "108%" },
              shown: {
                y: "0%",
                transition: { duration: 1.4, ease: EASE, delay: delay + i * stagger },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
