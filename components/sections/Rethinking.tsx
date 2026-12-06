import { Reveal } from "@/components/motion/Reveal";
import { ScrollText } from "@/components/motion/ScrollText";
import { copy } from "@/content/copy";

export function Rethinking() {
  const c = copy.rethinking;
  return (
    <section
      id="rethinking"
      aria-labelledby="rethinking-heading"
      className="relative bg-ivory px-6 py-32 md:px-12 md:py-52"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="eyebrow text-forest/85">{c.eyebrow}</p>
        </Reveal>

        <h2
          id="rethinking-heading"
          className="display mt-10 max-w-[19ch] text-[clamp(2.5rem,6.4vw,6rem)] text-forest md:mt-14"
        >
          <ScrollText text={c.headline} />
        </h2>

        <div className="mt-28 grid gap-10 md:mt-48 md:grid-cols-12">
          <ul className="md:col-span-8 md:col-start-5">
            {c.statements.map((s) => (
              <li key={s} className="border-t border-forest/15 py-6 md:py-8">
                <ScrollText
                  text={s}
                  offset={["start 92%", "end 68%"]}
                  className="font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] leading-tight font-light text-forest"
                />
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-24 max-w-4xl text-balance md:mt-40">
          <ScrollText
            text={c.closing}
            offset={["start 92%", "end 62%"]}
            className="display text-[clamp(2.2rem,5vw,4.5rem)] text-forest italic"
          />
        </p>
      </div>
    </section>
  );
}
