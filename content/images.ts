/**
 * Image registry — every photograph on the site is declared here.
 *
 * TO REPLACE A PHOTOGRAPH
 *   1. Add the new file to public/images/<group>/ under a NEW file name
 *      (e.g. add -v2), delete the old one, and update the key below. Reusing a
 *      file name lets browser/CDN image caches keep serving the old picture.
 *   2. Run `npm run images:index` to refresh dimensions and blur placeholders.
 *   3. Update the alt text here if the picture's content changed.
 *
 * Recommended sources: hero ≥ 2880×1620 · intro/belonging ≥ 2400 wide ·
 * lifestyle panels ≥ 1600×1600. Consistent warm, natural grading across all.
 *
 * All current images are CONCEPTUAL ILLUSTRATIONS (AI-generated renders), not
 * photographs of any existing Continuum Lifestyle™ property.
 */
import generated from "./images.generated.json";

type Key = keyof typeof generated;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
};

function asset(key: Key, alt: string): ImageAsset {
  const g = generated[key];
  return { src: g.src, width: g.width, height: g.height, blurDataURL: g.blurDataURL, alt };
}

export const images = {
  hero: asset(
    "hero/continuum-01-hero-v4",
    "Conceptual illustration of older residents sharing coffee at tables on the terrace of a timber community pavilion in warm morning light, with lavender in the foreground, a gravel garden path, small cottages beyond and sunlight breaking through the trees over the hills."
  ),
  intro: asset(
    "intro/continuum-02-community",
    "Conceptual illustration of a human-scale village in warm evening light: a woman reads on the porch of a timber cottage, a couple walks a gravel path beside a pond, and a shared pavilion with outdoor tables, cottages and a motorhome sit among gardens and trees."
  ),
  bringYourHome: asset(
    "lifestyle/continuum-03-motorhome",
    "Conceptual illustration of three motorhomes parked along a landscaped gravel path at sunset, the nearest with its awning lit by string lights above two outdoor chairs, as a couple walks toward a glowing community lodge beneath the mountains."
  ),
  findYourHome: asset(
    "lifestyle/continuum-04-find-your-home",
    "Conceptual illustration of a woman with silver hair reading in a wicker chair on the patio of a single-storey home, with a winding garden path, neighbouring homes and red-rock mountains beyond."
  ),
  findYourPeople: asset(
    "lifestyle/continuum-05-find-your-people",
    "Conceptual illustration of older neighbours laughing and talking over dinner and wine at a long candlelit table outdoors, with someone cooking at an outdoor kitchen and homes and hills at dusk beyond."
  ),
  findYourBalance: asset(
    "lifestyle/find-your-balance",
    "Conceptual illustration of a smiling active older man walking along a garden path in warm evening light, with a shared pavilion behind him."
  ),
  belonging: asset(
    "human/belonging",
    "Conceptual illustration of a group of older adults chatting together on benches along a sunlit path beside vineyards and open countryside."
  ),
} as const;
