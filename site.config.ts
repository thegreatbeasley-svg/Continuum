/**
 * Site-level configuration — the one file to edit for contact details.
 *
 * CONTACT
 * -------
 * The "Connect with us" call to action stays visibly inactive until a valid
 * email address and/or phone number is configured. Nothing is invented or
 * displayed before then.
 *
 * Two ways to configure (environment variables win if both are set):
 *   1. Environment (recommended for Vercel):
 *        NEXT_PUBLIC_CONTACT_EMAIL=hello@example.org
 *        NEXT_PUBLIC_CONTACT_PHONE=+1 555 010 0100
 *      then redeploy (NEXT_PUBLIC_* values are inlined at build time).
 *   2. Edit CONTACT_FALLBACK below.
 */
const CONTACT_FALLBACK = {
  email: "",
  phone: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanEmail(value: string | undefined): string | null {
  const v = value?.trim() ?? "";
  return EMAIL_PATTERN.test(v) ? v : null;
}

function cleanPhone(value: string | undefined): { display: string; href: string } | null {
  const display = value?.trim() ?? "";
  const digits = display.replace(/[^\d]/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  const href = `tel:${display.startsWith("+") ? "+" : ""}${digits}`;
  return { display, href };
}

const email = cleanEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL || CONTACT_FALLBACK.email);
const phone = cleanPhone(process.env.NEXT_PUBLIC_CONTACT_PHONE || CONTACT_FALLBACK.phone);

export const contact = {
  email: email ? { address: email, href: `mailto:${email}` } : null,
  phone,
  /** True once at least one valid destination is configured. */
  enabled: Boolean(email || phone),
  /** The primary destination the CTA links to (email preferred). */
  primaryHref: email ? `mailto:${email}` : (phone?.href ?? null),
} as const;

/**
 * Public origin used for canonical URLs, Open Graph and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL once the production domain is decided. On Vercel the
 * production URL is picked up automatically as a fallback.
 */
function resolveSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    try {
      return new URL(explicit);
    } catch {
      /* fall through */
    }
  }
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "Continuum Lifestyle™",
  shortName: "Continuum Lifestyle",
  tagline: "A better way to grow older.",
  title: "Continuum Lifestyle™ — A better way to grow older",
  description:
    "Continuum Lifestyle is an emerging model of community living designed to empower people to age with dignity, independence, wellness, purpose and belonging. A concept in development.",
  /** Static copyright year (update annually; server components cannot read the clock). */
  copyrightYear: 2026,
} as const;
