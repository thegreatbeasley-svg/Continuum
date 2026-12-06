/**
 * Image registry — every photograph on the site is declared here.
 *
 * TO REPLACE A PHOTOGRAPH
 *   1. Drop the new file over the existing one in public/images/<group>/
 *      (keep the same file name, or add a new one and update the key below).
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
    "hero/community-golden-hour",
    "Conceptual illustration of a landscaped community of contemporary small homes and motorhomes along a winding path at golden hour, with neighbours walking and sitting outdoors."
  ),
  intro: asset(
    "intro/village-gardens",
    "Conceptual illustration of a human-scale village: gravel paths winding through flowering gardens past timber cottages and motorhomes, with residents strolling and relaxing on the lawn."
  ),
  bringYourHome: asset(
    "lifestyle/bring-your-home",
    "Conceptual illustration of a motorhome parked beside a garden path with potted flowers, a warm timber community lodge glowing in the distance at sunset."
  ),
  findYourHome: asset(
    "lifestyle/find-your-home",
    "Conceptual illustration of a person stepping through the glazed timber door of a small private cottage, with landscaped gardens and neighbouring cottages beyond."
  ),
  findYourPeople: asset(
    "lifestyle/find-your-people",
    "Conceptual illustration of neighbours meeting under a timber pergola on a stone terrace — one reading on a bench, another walking by with a bag."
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
