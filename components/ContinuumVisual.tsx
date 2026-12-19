"use client";

import { motion } from "motion/react";
import { copy } from "@/content/copy";
import { EASE } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The Continuum of Living — four interwoven rings that overlap rather than
 * stack, so levels read as fluid neighbours, not rungs on a ladder. A single
 * marker drifts along the thread in both directions, pausing at each level and
 * sometimes skipping one: movement is a choice, never an inevitable descent.
 *
 * On phones the levels sit in a compact 2×2 grid, without overlap or thread.
 */

type Layout = {
  id: string;
  viewBox: [number, number];
  r: number;
  centers: [number, number][];
  /** path the marker follows (passes under each ring's label); omit for no thread */
  path?: string;
  labelOffset: number;
  className: string;
};

const DESKTOP: Layout = {
  id: "d",
  viewBox: [1220, 460],
  r: 165,
  centers: [
    [192, 230],
    [477, 230],
    [762, 230],
    [1047, 230],
  ],
  path: "M192 330 C 277 390, 392 390, 477 330 S 678 270, 762 330 S 962 390, 1047 330",
  labelOffset: -8,
  className: "hidden md:block",
};

const MOBILE: Layout = {
  id: "m",
  viewBox: [360, 360],
  r: 85,
  centers: [
    [90, 90],
    [270, 90],
    [90, 270],
    [270, 270],
  ],
  labelOffset: -10,
  className: "mx-auto block max-w-[420px] md:hidden",
};

/** Where the marker rests, as fractions along the path (levels sit at 0, ⅓, ⅔, 1). */
const STOPS = [0, 1 / 3, 2 / 3, 1 / 3, 1, 2 / 3, 0];
const DWELL = 0.9;

function buildMotion() {
  const points: number[] = [];
  const weights: number[] = [];
  const splines: string[] = [];
  STOPS.forEach((stop, i) => {
    points.push(stop);
    if (i < STOPS.length - 1) {
      weights.push(DWELL);
      splines.push("0 0 1 1"); // rest
      points.push(stop);
      weights.push(Math.abs(STOPS[i + 1] - stop) * 3.2);
      splines.push("0.55 0 0.35 1"); // glide
    }
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  const times = [0, ...weights.map((w) => (acc += w) / total)];
  times[times.length - 1] = 1;
  return {
    keyPoints: points.join(";"),
    keyTimes: times.map((t) => t.toFixed(4)).join(";"),
    keySplines: splines.join(";"),
  };
}
const MARKER = buildMotion();

/** "Coordinated personal care" → ["Coordinated", "personal care"] */
function twoLines(text: string) {
  const [first, ...rest] = text.split(" ");
  return [first, rest.join(" ")];
}

function description(layout: Layout) {
  const levels =
    "The continuum of living: four overlapping levels of support — Live (independent living), Thrive (lifestyle assistance), Support (supported independence) and Care (coordinated personal care)";
  return layout.path
    ? `${levels} — connected by a single flowing line that can be followed in any direction.`
    : `${levels.replace("four overlapping levels", "four levels")}.`;
}

function Visual({ layout }: { layout: Layout }) {
  const reduce = usePrefersReducedMotion();
  const levels = copy.continuum.levels;
  const [w, h] = layout.viewBox;
  const pathId = `thread-${layout.id}`;
  const mobile = layout.id === "m";

  return (
    <div className={layout.className}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-labelledby={`continuum-title-${layout.id}`}
        className="mx-auto h-auto w-full max-w-[1220px] overflow-visible"
      >
        {/* React needs <title> content to be a single string */}
        <title id={`continuum-title-${layout.id}`}>{description(layout)}</title>
        <defs>
          <linearGradient id={`ring-${layout.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9b9a5" />
            <stop offset="1" stopColor="#263c32" />
          </linearGradient>
          <radialGradient id={`halo-${layout.id}`}>
            <stop offset="0" stopColor="#263c32" stopOpacity="0.28" />
            <stop offset="1" stopColor="#263c32" stopOpacity="0" />
          </radialGradient>
        </defs>

        {layout.centers.map(([cx, cy], i) => (
          <g key={levels[i].name}>
            {/* soft fill — overlaps deepen naturally where levels meet */}
            <motion.circle
              cx={cx}
              cy={cy}
              r={layout.r}
              fill="#a9b9a5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.2 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 2, ease: EASE, delay: 0.5 + i * 0.35 }}
            />
            {/* ring that draws itself */}
            <motion.circle
              cx={cx}
              cy={cy}
              r={layout.r}
              fill="none"
              stroke={`url(#ring-${layout.id})`}
              strokeWidth={1.6}
              strokeLinecap="round"
              transform={`rotate(-90 ${cx} ${cy})`}
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={reduce ? { pathLength: 1, opacity: 1 } : undefined}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 2.6, ease: EASE, delay: i * 0.35 }}
            />
            <motion.g
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.4, ease: EASE, delay: 1 + i * 0.35 }}
            >
              <text
                x={cx}
                y={cy + layout.labelOffset}
                textAnchor="middle"
                className="fill-forest font-serif"
                style={{ fontSize: mobile ? 34 : 50, fontWeight: 300 }}
              >
                {levels[i].name}
              </text>
              <text
                x={cx}
                y={cy + layout.labelOffset + (mobile ? 24 : 32)}
                textAnchor="middle"
                className="fill-charcoal/80 font-sans"
                style={{ fontSize: mobile ? 15 : 15, letterSpacing: "0.04em" }}
              >
                {mobile ? (
                  // two lines, so every descriptor fits inside its circle
                  twoLines(levels[i].descriptor).map((line, n) => (
                    <tspan key={line} x={cx} dy={n ? 19 : 0}>
                      {line}
                    </tspan>
                  ))
                ) : (
                  levels[i].descriptor
                )}
              </text>
            </motion.g>
          </g>
        ))}

        {layout.path && (
          <>
            {/* the thread */}
            <motion.path
              id={pathId}
              d={layout.path}
              fill="none"
              stroke="#263c32"
              strokeOpacity={0.55}
              strokeWidth={1.4}
              strokeDasharray="1 7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={reduce ? { pathLength: 1 } : undefined}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={reduce ? { duration: 0 } : { duration: 3.2, ease: EASE, delay: 0.8 }}
            />

            {/* the marker — "you", moving as life does */}
            {!reduce && (
              <g>
                <circle r="20" fill={`url(#halo-${layout.id})`} />
                <circle r="5.5" fill="#263c32" />
                <animateMotion
                  dur="34s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyPoints={MARKER.keyPoints}
                  keyTimes={MARKER.keyTimes}
                  keySplines={MARKER.keySplines}
                  begin="2.5s"
                >
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </g>
            )}
          </>
        )}
      </svg>
    </div>
  );
}

export function ContinuumVisual() {
  return (
    <figure>
      <Visual layout={DESKTOP} />
      <Visual layout={MOBILE} />
      <figcaption className="eyebrow mt-8 text-center text-forest/85 md:mt-12">
        {copy.continuum.visualNote}
      </figcaption>
    </figure>
  );
}
