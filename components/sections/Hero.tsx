"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Lines } from "@/components/motion/Lines";
import { copy } from "@/content/copy";
import { images } from "@/content/images";
import { EASE } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-forest-deep text-ivory"
    >
      {/* Photograph — slow cinematic zoom (CSS, compositor-only) */}
      <div className="hero-zoom absolute inset-0">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          preload
          sizes="100vw"
          quality={85}
          placeholder="blur"
          blurDataURL={images.hero.blurDataURL}
          className="object-cover object-[24%_55%] md:object-[60%_55%]"
        />
      </div>

      {/* Legibility grading */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-transparent to-transparent"
        style={{ height: "38%" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/50 to-transparent"
        style={{ top: "22%" }}
      />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-6 pb-24 md:px-12 md:pb-28"
      >
        <Lines
          as="h1"
          lines={[
            copy.hero.headline[0],
            <em key="l2" className="font-light italic">
              {copy.hero.headline[1]}
            </em>,
          ]}
          className="display text-[clamp(2.6rem,8.6vw,8.5rem)] text-ivory"
          delay={0.55}
          stagger={0.22}
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 1.7 }}
          className="mt-8 flex items-center gap-5 md:mt-10"
        >
          <span aria-hidden="true" className="h-px w-12 bg-ivory/70 md:w-20" />
          <p className="eyebrow text-ivory/90">{copy.hero.tagline}</p>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#rethinking"
        aria-label="Scroll to the next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 2.6 }}
        className="absolute right-6 bottom-8 hidden text-ivory/80 md:right-12 md:block"
      >
        <motion.span
          style={reduce ? undefined : { opacity: fade }}
          className="flex flex-col items-center gap-3"
        >
          <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
          <span aria-hidden="true" className="relative block h-14 w-px overflow-hidden bg-ivory/25">
            <span className="scroll-cue-line absolute inset-0 block bg-ivory" />
          </span>
        </motion.span>
      </motion.a>
    </section>
  );
}
