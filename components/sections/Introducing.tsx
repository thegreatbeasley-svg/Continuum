import { Lines } from "@/components/motion/Lines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";
import { images } from "@/content/images";

export function Introducing() {
  const c = copy.introducing;
  return (
    <section aria-labelledby="introducing-heading" className="bg-ivory pt-8 pb-0 md:pt-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow text-forest/85">{c.eyebrow}</p>
        </Reveal>

        <div className="mt-10 grid gap-14 md:mt-14 md:grid-cols-12 md:gap-8">
          <Lines
            as="h2"
            lines={[
              c.headline[0],
              <em key="b" className="font-light italic">
                {c.headline[1]}
              </em>,
            ]}
            className="display text-[clamp(3rem,8.2vw,8rem)] text-forest md:col-span-7"
            stagger={0.18}
          />
          <div className="space-y-6 md:col-span-4 md:col-start-9 md:self-end md:pb-3">
            <Reveal delay={0.15}>
              <p className="font-serif text-[1.55rem] leading-snug font-light text-forest md:text-[1.75rem]">
                {c.paragraphs[0]}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-[1.02rem] leading-relaxed text-charcoal/80">{c.paragraphs[1]}</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative mt-20 md:mt-32">
        <ParallaxImage
          image={images.intro}
          sizes="100vw"
          objectPosition="50% 38%"
          travel={9}
          className="h-[78svh] min-h-[460px] w-full"
        />
        <span className="eyebrow pointer-events-none absolute right-6 bottom-5 text-ivory/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] md:right-12 md:bottom-7">
          {c.caption}
        </span>
      </div>
    </section>
  );
}
