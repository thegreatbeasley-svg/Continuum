"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>{" "}
    </>
  );
}

type Props = {
  text: string;
  className?: string;
  /** scroll window over which the text resolves */
  offset?: [string, string];
};

/**
 * Words resolve from faint to full as the visitor scrolls — progressive
 * reading, with no scroll-jacking (the page scrolls normally).
 */
export function ScrollText({
  text,
  className,
  offset = ["start 82%", "end 52%"],
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    offset: offset as any,
  });
  const words = text.split(" ");

  if (reduce) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {/* real text for assistive tech; the animated copy is hidden from it */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = (i / words.length) * 0.82;
          return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 0.18]} />;
        })}
      </span>
    </span>
  );
}
