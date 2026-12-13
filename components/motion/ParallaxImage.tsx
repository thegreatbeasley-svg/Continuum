"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ImageAsset } from "@/content/images";
import { EASE } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Props = {
  image: ImageAsset;
  sizes: string;
  className?: string;
  /** CSS object-position for the crop focus, e.g. "70% 50%" */
  objectPosition?: string;
  /** Extra image height used for parallax travel, in % of the frame (0 disables). */
  travel?: number;
  /** Clip-path "unveil" as the frame enters the viewport. */
  reveal?: boolean;
  preload?: boolean;
  quality?: 75 | 85;
};

/**
 * Photograph with subtle scroll parallax and an optional clip-path unveil.
 * Both effects are skipped under prefers-reduced-motion.
 */
export function ParallaxImage({
  image,
  sizes,
  className = "",
  objectPosition = "50% 50%",
  travel = 7,
  reveal = true,
  preload = false,
  quality = 85,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // The inner layer is (1 + 2m) × frame height, so ±m·H of travel never exposes an edge.
  const m = reduce ? 0 : travel / 100;
  const pct = (m / (1 + 2 * m)) * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`${-pct}%`, `${pct}%`]);

  const animateReveal = reveal && !reduce;

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={animateReveal ? { clipPath: "inset(9% 7% 9% 7%)" } : false}
      // Reduced motion: drop the starting clip at once, wherever the frame is.
      animate={reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      whileInView={animateReveal ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 1.8, ease: EASE }}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{
          top: `${-m * 100}%`,
          bottom: `${-m * 100}%`,
          y: reduce ? 0 : y,
          willChange: reduce ? undefined : "transform",
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={quality}
          preload={preload}
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          className="object-cover"
          style={{ objectPosition }}
        />
      </motion.div>
    </motion.div>
  );
}
