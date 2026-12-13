"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Lines } from "@/components/motion/Lines";
import { copy } from "@/content/copy";
import { images } from "@/content/images";
import { EASE } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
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
          // 16:9 photo cover-cropped into the viewport: on screens taller than 16:9 it renders
          // ~178vh wide, so request enough pixels for phones/tablets.
          sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
          quality={85}
          placeholder="blur"
          blurDataURL={images.hero.blurDataURL}
          className="object-cover object-[77%_50%] md:object-[80%_50%] lg:object-[20%_50%]"
        />
      </div>

      {/* Legibility grading — shaped to the photograph: shade only where text sits
          (header corners, headline column) and keep the warm light elsewhere.
          Colour = forest-deep rgb(27,42,35). Tuned by measuring contrast of the
          ivory type against the brightest 10% of pixels behind it, 390–1920px. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[240px]"
        style={{
          background: [
            // logo (top-left)
            "radial-gradient(ellipse 520px 200px at 0 0, rgba(27,42,35,0.6), rgba(27,42,35,0.34) 50%, rgba(27,42,35,0) 100%)",
            // "Concept in development" label (top-right)
            "radial-gradient(ellipse 520px 190px at 100% 0, rgba(27,42,35,0.66), rgba(27,42,35,0.38) 50%, rgba(27,42,35,0) 100%)",
            // soft top band
            "linear-gradient(to bottom, rgba(27,42,35,0.22), rgba(27,42,35,0) 70%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-85 md:opacity-90 lg:opacity-100"
        style={{
          background: [
            // headline column (lower-left), concentrated behind the type
            "radial-gradient(ellipse 64% 50% at 10% 67%, rgba(27,42,35,0.74), rgba(27,42,35,0.44) 55%, rgba(27,42,35,0) 100%)",
            // ground the base of the frame
            "linear-gradient(to top, rgba(27,42,35,0.6) 0%, rgba(27,42,35,0.28) 22%, rgba(27,42,35,0) 45%)",
          ].join(", "),
        }}
      />

      <motion.div
        style={reduce ? { y: 0, opacity: 1 } : { y: textY, opacity: fade }}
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
          className="display text-[clamp(2.6rem,8.6vw,8.5rem)] text-ivory lg:text-[clamp(2.6rem,7.55vw,7.5rem)]"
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
          style={reduce ? { opacity: 1 } : { opacity: fade }}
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
