import { ContinuumVisual } from "@/components/ContinuumVisual";
import { Lines } from "@/components/motion/Lines";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Continuum() {
  const c = copy.continuum;
  return (
    <section
      id="continuum"
      aria-labelledby="continuum-heading"
      className="bg-ivory px-6 py-28 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="eyebrow text-forest/85">{c.eyebrow}</p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <Lines
            as="h2"
            lines={["As life evolves,", <em key="s" className="font-light italic">so does your support.</em>]}
            className="display text-[clamp(2.7rem,6.6vw,6.4rem)] text-forest md:col-span-8"
          />
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end md:pb-3">
            <p className="text-[1.05rem] leading-relaxed text-charcoal/80">{c.body}</p>
          </Reveal>
        </div>

        <div className="mt-20 md:mt-32">
          <ContinuumVisual />
        </div>

        <div className="mt-28 md:mt-44">
          <Reveal>
            <h3 className="eyebrow text-forest/85">{c.servicesLabel}</h3>
          </Reveal>
          <ul className="mt-8 grid gap-x-20 md:mt-12 md:grid-cols-2">
            {c.services.map((s, i) => (
              <Reveal
                as="li"
                key={s}
                delay={(i % 2) * 0.12}
                y={18}
                className="flex items-baseline gap-5 border-t border-forest/15 py-6 md:py-7"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 -translate-y-[0.3em] rounded-full bg-sage"
                />
                <span className="font-serif text-[clamp(1.45rem,2.6vw,2.15rem)] leading-tight font-light text-forest">
                  {s}
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[68ch] border-t border-forest/15 pt-6 text-[0.86rem] leading-relaxed text-charcoal/75">
              {c.disclosure}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
