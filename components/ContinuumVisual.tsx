"use client";

import { motion, type TargetAndTransition, type Transition } from "motion/react";
import { useRef } from "react";
import { copy } from "@/content/copy";
import { EASE } from "@/lib/motion";
import { useEntrance } from "@/lib/use-entrance";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The Continuum of Living — four interwoven rings that overlap rather than
 * stack, so levels read as fluid neighbours, not rungs on a ladder. A single
 * marker drifts along the thread in both directions, pausing at each level and
 * sometimes skipping one: movement is a choice, never an inevitable descent.
 *
 * Phones get a separate, completely still 2×2 grid (MobileGrid).
 *
 * The animated version is visible as served; hiding and drawing it in is an
 * extra added by JavaScript, triggered by the graphic as a whole. Never put
 * whileInView on shapes inside the SVG: Safari 18 and earlier misplace them.
 */

type Layout = {
  id: string;
  viewBox: [number, number];
  r: number;
  centers: [number, number][];
  /** path the marker follows (passes under each ring's label) */
  path: string;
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

function Visual({ layout }: { layout: Layout }) {
  const reduce = usePrefersReducedMotion();
  const levels = copy.continuum.levels;
  const [w, h] = layout.viewBox;
  const pathId = `thread-${layout.id}`;
  const graphic = useRef<HTMLDivElement>(null);
  const entrance = useEntrance(graphic, !reduce);

  /** Props for a shape that is hidden only while waiting, then animates in. */
  const enter = (from: TargetAndTransition, to: TargetAndTransition, transition: Transition) => ({
    initial: false as const,
    animate: entrance === "waiting" ? from : to,
    transition: entrance === "entering" ? transition : { duration: 0 },
  });

  return (
    <div ref={graphic} className={layout.className}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-labelledby={`continuum-title-${layout.id}`}
        className="mx-auto h-auto w-full max-w-[1220px] overflow-visible"
      >
        <title id={`continuum-title-${layout.id}`}>
          The continuum of living: four overlapping levels of support — Live (independent living),
          Thrive (lifestyle assistance), Support (supported independence) and Care (coordinated
          personal care) — connected by a single flowing line that can be followed in any direction.
        </title>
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
              {...enter(
                { opacity: 0 },
                { opacity: 0.2 },
                { duration: 2, ease: EASE, delay: 0.5 + i * 0.35 },
              )}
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
              {...enter(
                { pathLength: 0, opacity: 0.2 },
                { pathLength: 1, opacity: 1 },
                { duration: 2.6, ease: EASE, delay: i * 0.35 },
              )}
            />
            <motion.g
              {...enter(
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0 },
                { duration: 1.4, ease: EASE, delay: 1 + i * 0.35 },
              )}
            >
              <text
                x={cx}
                y={cy + layout.labelOffset}
                textAnchor="middle"
                className="fill-forest font-serif"
                style={{ fontSize: 50, fontWeight: 300 }}
              >
                {levels[i].name}
              </text>
              <text
                x={cx}
                y={cy + layout.labelOffset + 32}
                textAnchor="middle"
                className="fill-charcoal/80 font-sans"
                style={{ fontSize: 15, letterSpacing: "0.04em" }}
              >
                {levels[i].descriptor}
              </text>
            </motion.g>
          </g>
        ))}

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
          {...enter(
            { pathLength: 0 },
            { pathLength: 1 },
            { duration: 3.2, ease: EASE, delay: 0.8 },
          )}
        />

        {/* the marker — "you", moving as life does */}
        {!reduce && (
          // CSS as well, for reduced motion without JavaScript
          <g className="motion-reduce:hidden">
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
      </svg>
    </div>
  );
}

/** Centres of the four circles in the phone grid (viewBox 360 × 360, radius 85). */
const GRID: [number, number][] = [
  [90, 90],
  [270, 90],
  [90, 270],
  [270, 270],
];

const GOLD = "#b08d4f";

/** Short links that sit only in the gaps: Live–Thrive, Thrive–Support, Support–Care. */
const LINKS = "M175 90H185 M209.9 150.1L150.1 209.9 M175 270H185";

/**
 * The dot's route: it rests at each circle's inner corner, rides the outline to
 * the next gap and crosses it, so it never passes over any text.
 */
const ROUTE =
  "M150.1 150.1 A85 85 0 0 0 175 90 H185 A85 85 0 0 0 209.9 150.1 L150.1 209.9 " +
  "A85 85 0 0 1 175 270 H185 A85 85 0 0 1 209.9 209.9";
/** Where each level rests, as a fraction of the route's length. */
const RESTS = [0, 0.386, 0.614, 1];

/** Forward and back again — a continuum, not a ladder. */
function buildJourney() {
  const visits = [0, 1, 2, 3, 2, 1, 0];
  const rest = 1.8; // seconds at a level
  const glide = 1.4; // seconds between levels
  const total = (visits.length - 1) * (rest + glide);
  const stops: number[] = []; // level at each key time
  const times: number[] = [];
  const splines: string[] = [];
  visits.slice(0, -1).forEach((level, i) => {
    const start = i * (rest + glide);
    stops.push(level, level);
    times.push(start, start + rest);
    splines.push("0 0 1 1", "0.55 0 0.35 1"); // rest, then glide
  });
  stops.push(visits[visits.length - 1]);
  times.push(total);

  return {
    dur: `${total.toFixed(1)}s`,
    keyTimes: times.map((t) => (t / total).toFixed(4)).join(";"),
    keySplines: splines.join(";"),
    keyPoints: stops.map((level) => RESTS[level]).join(";"),
    /** Opacity track for one level's gold outline: lit while the dot is there. */
    lit: (level: number) => stops.map((at) => (at === level ? 0.9 : 0)).join(";"),
  };
}
const JOURNEY = buildJourney();

/**
 * Phones: plain SVG, fully visible in the server HTML. No motion components,
 * scroll triggers or transforms — on purpose. Safari 18 and earlier misplace
 * transformed SVG shapes in IntersectionObserver, so anything waiting to be
 * "scrolled into view" stayed invisible for good.
 *
 * The gold accent is decoration layered on top, using the SVG's own timeline:
 * nothing essential depends on it, and reduced motion hides it with CSS.
 */
function MobileGrid() {
  const levels = copy.continuum.levels;

  return (
    <div className="mx-auto block max-w-[420px] md:hidden">
      <svg
        viewBox="0 0 360 360"
        role="img"
        aria-labelledby="continuum-title-m"
        className="mx-auto h-auto w-full"
      >
        <title id="continuum-title-m">
          The continuum of living: four levels of support — Live (independent living), Thrive
          (lifestyle assistance), Support (supported independence) and Care (coordinated personal
          care).
        </title>
        <defs>
          <linearGradient id="ring-m" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#a9b9a5" />
            <stop offset="1" stopColor="#263c32" />
          </linearGradient>
        </defs>

        {GRID.map(([cx, cy], i) => {
          // two lines, so every descriptor fits inside its circle
          const [first, ...rest] = levels[i].descriptor.split(" ");
          return (
            <g key={levels[i].name}>
              <circle
                cx={cx}
                cy={cy}
                r={85}
                fill="#a9b9a5"
                fillOpacity={0.2}
                stroke="url(#ring-m)"
                strokeWidth={1.6}
              />
              <text
                x={cx}
                y={cy - 13}
                textAnchor="middle"
                className="fill-forest font-serif"
                style={{ fontSize: 34, fontWeight: 300 }}
              >
                {levels[i].name}
              </text>
              <text
                textAnchor="middle"
                className="fill-charcoal/80 font-sans"
                style={{ fontSize: 15, letterSpacing: "0.04em" }}
              >
                <tspan x={cx} y={cy + 11}>
                  {first}
                </tspan>
                <tspan x={cx} y={cy + 30}>
                  {rest.join(" ")}
                </tspan>
              </text>
            </g>
          );
        })}

        <path d={LINKS} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.4} />

        <g aria-hidden="true" className="motion-reduce:hidden">
          {GRID.map(([cx, cy], level) => (
            <circle
              key={level}
              cx={cx}
              cy={cy}
              r={85}
              fill="none"
              stroke={GOLD}
              strokeWidth={2.2}
              opacity={0}
            >
              <animate
                attributeName="opacity"
                values={JOURNEY.lit(level)}
                keyTimes={JOURNEY.keyTimes}
                dur={JOURNEY.dur}
                repeatCount="indefinite"
              />
            </circle>
          ))}
          {/* hidden until the timeline runs, so it can never be stranded in a corner */}
          <g opacity={0}>
            <set attributeName="opacity" to="1" begin="0s" />
            <circle r={10} fill={GOLD} fillOpacity={0.18} />
            <circle r={4} fill={GOLD} />
            <animateMotion
              path={ROUTE}
              dur={JOURNEY.dur}
              repeatCount="indefinite"
              calcMode="spline"
              keyPoints={JOURNEY.keyPoints}
              keyTimes={JOURNEY.keyTimes}
              keySplines={JOURNEY.keySplines}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function ContinuumVisual() {
  return (
    <figure>
      <Visual layout={DESKTOP} />
      <MobileGrid />
      <figcaption className="eyebrow mt-10 text-center text-forest/85 md:mt-12">
        {copy.continuum.visualNote}
      </figcaption>
    </figure>
  );
}
