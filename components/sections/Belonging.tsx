import { Lines } from "@/components/motion/Lines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";
import { images } from "@/content/images";

export function Belonging() {
  const c = copy.belonging;
  return (
    <section
      aria-label="The human experience"
      className="relative overflow-hidden bg-forest-deep text-ivory md:flex md:min-h-[100svh] md:items-center"
    >
      {/* Photograph: full-width block on mobile, full-bleed backdrop on desktop */}
      <div className="relative h-[70svh] min-h-[380px] md:absolute md:inset-0 md:h-auto">
        <ParallaxImage
          image={images.belonging}
          sizes="100vw"
          objectPosition="76% 55%"
          travel={8}
          className="h-full w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent md:bg-gradient-to-r md:from-forest-deep/85 md:via-forest-deep/40 md:to-transparent"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12 md:py-40">
        <Lines
          as="h2"
          lines={[
            c.headline[0],
            <em key="b" className="font-light italic">
              {c.headline[1]}
            </em>,
          ]}
          className="display max-w-[14ch] text-[clamp(2.7rem,7vw,7rem)] text-ivory"
          stagger={0.2}
        />
        <Reveal delay={0.35} className="mt-8 md:mt-10">
          <p className="max-w-[34ch] font-serif text-[1.45rem] leading-snug font-light text-ivory/90 md:text-[1.7rem]">
            {c.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
