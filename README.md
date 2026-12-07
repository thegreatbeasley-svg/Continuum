# Continuum Lifestyle™ — concept teaser website

A cinematic, single-page teaser introducing Continuum Lifestyle™ — a concept in
development. Not a booking platform, healthcare portal or financial presentation.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · `motion` · fully static output, Vercel-ready.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production preview
npm run lint && npm run typecheck
```

## Where things live

| To change…                    | Edit                                              |
| ----------------------------- | ------------------------------------------------- |
| Any wording                   | `content/copy.ts`                                 |
| Photographs + alt text        | `content/images.ts` + `public/images/<group>/`    |
| Contact email / phone         | `.env.local` / Vercel env, or `site.config.ts`    |
| Site title, description, year | `site.config.ts`                                  |
| Colours, fonts, type          | `app/globals.css`, `app/layout.tsx`               |
| A section's layout/animation  | `components/sections/*`, `components/motion/*`    |
| The Continuum SVG             | `components/ContinuumVisual.tsx`                  |

Palette tokens: ivory `#F5F2E9` · forest `#263C32` · sage `#A9B9A5` · stone `#D8D2C6` · charcoal `#252825`.
Type: Cormorant Garamond (editorial serif) + Figtree (sans).

## Contact (inactive until configured)

The "Connect with us" CTA is a clearly **disabled** control until a valid destination exists —
no fake details, no non-functional form. To activate it, set in `.env.local` (or Vercel):

```
NEXT_PUBLIC_CONTACT_EMAIL=...
NEXT_PUBLIC_CONTACT_PHONE=...
```

Then rebuild/redeploy. Invalid values (malformed email, implausible phone) are ignored and the CTA stays inactive.
Once active, the CTA links to the email (or phone), both are listed beneath it, and a "Connect" link appears in the header.

## Replacing the photography

All images are **conceptual illustrations** (AI renders), not photographs of any existing property —
the footer says so. When final photography is supplied:

1. Add the new file to `public/images/**` under a **new** name (e.g. `-v2`), delete the old one and update its key in `content/images.ts`. Reusing a name lets image caches keep serving the old picture.
2. Run `npm run images:index` — refreshes dimensions and blur placeholders.
3. Update alt text in `content/images.ts` if the content changed.

Recommended: hero ≥ 2880×1620; intro / human experience ≥ 2400 wide; lifestyle panels ≥ 1600×1600; one consistent warm grade.
`npm run images:prepare` re-creates every web image from its source — approved photography in `New Photography/` (local only, git-ignored; exported untouched as WebP) and the remaining V1.0 renders in `../Pictures`. `npm run brand` rebuilds logo variants, icons and the social-sharing image from the current hero. Sources and crops are defined in `scripts/images.mjs`.

## Motion & accessibility

Slow CSS hero zoom, staggered headline reveals, scroll-linked sentence reveals, clip-path image unveils with light
parallax, and a progressively drawn SVG. No scroll-jacking, loading screen or cursor effects.
`prefers-reduced-motion` is honoured globally (`MotionConfig reducedMotion="user"` + CSS): movement, zoom, parallax,
clip reveals and the travelling marker are all disabled and content is simply shown.

## Deployment (not yet done — needs approval)

Nothing has been pushed or deployed. When approved: create/choose the GitHub repo under the owner's account,
import it in Vercel (framework auto-detected, no extra config), set the env vars above, then attach the domain.
