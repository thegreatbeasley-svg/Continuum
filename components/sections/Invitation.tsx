import Image from "next/image";
import { ConnectCTA } from "@/components/ConnectCTA";
import { Lines } from "@/components/motion/Lines";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Invitation() {
  const c = copy.invitation;
  return (
    <section
      id="connect"
      aria-label="The invitation"
      className="relative overflow-hidden bg-forest px-6 py-36 text-ivory md:px-12 md:py-56"
    >
      {/* quiet brand watermark */}
      <Image
        src="/brand/mark-ivory.png"
        alt=""
        width={640}
        height={640}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[min(120vw,1100px)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
      />

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <Reveal>
          <p className="eyebrow text-sage">{c.eyebrow}</p>
        </Reveal>

        <Lines
          as="h2"
          lines={[
            "Let's build a better way",
            <em key="g" className="font-light italic">
              to grow older.
            </em>,
          ]}
          lineClassName="text-balance"
          className="display mt-10 text-[clamp(2.8rem,7vw,6.6rem)] text-ivory md:mt-14"
          stagger={0.2}
        />

        <Reveal delay={0.3} className="mt-10 md:mt-14">
          <p className="mx-auto max-w-[52ch] font-serif text-[1.4rem] leading-snug font-light text-ivory/90 md:text-[1.65rem]">
            {c.body}
          </p>
        </Reveal>

        <Reveal delay={0.45} className="mt-14 md:mt-20">
          <ConnectCTA />
        </Reveal>
      </div>
    </section>
  );
}
