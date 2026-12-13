import { Lines } from "@/components/motion/Lines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";
import { images, type ImageAsset } from "@/content/images";

const focus: Record<string, string> = {
  bringYourHome: "12% 60%",
  findYourHome: "36% 100%",
  findYourPeople: "var(--focus-x) 50%",
  findYourBalance: "50% 35%",
};

/**
 * A landscape photograph in these narrower frames is cover-cropped, so it needs
 * its own focal point per breakpoint, and a larger `sizes` than the frame width
 * because the picture renders wider than the frame.
 */
const landscape: Record<string, { focus: string; sizes: string }> = {
  findYourPeople: {
    focus: "[--focus-x:40%] md:[--focus-x:65%]",
    sizes: "(min-width: 1280px) 1030px, (min-width: 768px) 83vw, 215vw",
  },
};

export function Lifestyle() {
  const c = copy.lifestyle;
  return (
    <section
      aria-labelledby="lifestyle-heading"
      className="bg-stone/45 px-6 py-28 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="eyebrow text-forest/85">{c.eyebrow}</p>
        </Reveal>
        <Lines
          as="h2"
          lines={[c.headline]}
          className="display mt-10 max-w-[14ch] text-[clamp(2.8rem,7.4vw,7rem)] text-forest md:mt-14"
        />

        <div className="mt-20 space-y-24 md:mt-36 md:space-y-44">
          {c.panels.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={p.key}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
              >
                <ParallaxImage
                  image={images[p.key as keyof typeof images] as ImageAsset}
                  sizes={
                    landscape[p.key]?.sizes ??
                    "(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
                  }
                  objectPosition={focus[p.key]}
                  travel={7}
                  className={`aspect-[4/5] w-full md:col-span-7 md:aspect-[6/5] ${
                    flip ? "md:order-2 md:col-start-6" : ""
                  } ${landscape[p.key]?.focus ?? ""}`}
                />
                <div
                  className={`md:col-span-4 ${
                    flip ? "md:order-1 md:col-start-1" : "md:col-start-9"
                  }`}
                >
                  <Reveal>
                    <span aria-hidden="true" className="mb-7 block h-px w-14 bg-forest/40" />
                  </Reveal>
                  <Lines
                    as="h3"
                    lines={[p.title]}
                    className="display text-[clamp(2.3rem,4.4vw,4rem)] text-forest"
                  />
                  <Reveal delay={0.25} className="mt-6">
                    <p className="max-w-[34ch] text-[1.05rem] leading-relaxed text-charcoal/80">
                      {p.body}
                    </p>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
