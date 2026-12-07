import Image from "next/image";

type Props = {
  /** "light" = ivory mark for dark/photographic backgrounds, "dark" = colour mark for light ones */
  tone?: "light" | "dark";
  className?: string;
  size?: number;
  showWordmark?: boolean;
  /** Wordmark font size (CSS length). */
  wordmarkSize?: string;
};

/** Logo mark + live-type wordmark. */
export function Brand({
  tone = "light",
  className = "",
  size = 36,
  showWordmark = true,
  wordmarkSize = "1.35rem",
}: Props) {
  const mark = tone === "light" ? "/brand/mark-ivory.png" : "/brand/mark-color.png";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src={mark}
        alt=""
        width={size}
        height={size}
        quality={85}
        className="shrink-0"
        style={{ width: size, height: size }}
      />
      {showWordmark && (
        <span
          className="font-serif leading-none font-medium tracking-[0.01em]"
          style={{ fontSize: wordmarkSize }}
        >
          Continuum Lifestyle<sup className="ml-0.5 text-[0.55em] align-super font-normal">™</sup>
        </span>
      )}
    </span>
  );
}
