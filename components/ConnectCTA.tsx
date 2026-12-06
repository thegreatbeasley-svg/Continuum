import { copy } from "@/content/copy";
import { contact } from "@/site.config";

/**
 * Primary call to action. Until a valid email or phone is configured in
 * site.config.ts (or the NEXT_PUBLIC_CONTACT_* env vars) it renders as a clearly
 * inactive control — never a fake link or a non-functional form.
 */
export function ConnectCTA() {
  const label = copy.invitation.cta;

  if (contact.enabled && contact.primaryHref) {
    return (
      <div className="flex flex-col items-center gap-8">
        <a
          href={contact.primaryHref}
          className="group inline-flex items-center gap-4 rounded-full bg-ivory px-9 py-4 text-forest transition-[background-color,transform] duration-500 hover:bg-white focus-visible:outline-ivory"
        >
          <span className="eyebrow">{label}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-500 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
        {(contact.email || contact.phone) && (
          <ul className="flex flex-col items-center gap-2 text-[0.98rem] text-ivory/80 sm:flex-row sm:gap-8">
            {contact.email && (
              <li>
                <a className="underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory" href={contact.email.href}>
                  {contact.email.address}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a className="underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory" href={contact.phone.href}>
                  {contact.phone.display}
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-describedby="connect-note"
        className="inline-flex cursor-not-allowed items-center gap-4 rounded-full border border-ivory/25 px-9 py-4 text-ivory/45"
      >
        <span className="eyebrow">{label}</span>
      </button>
      <p id="connect-note" className="text-[0.9rem] text-ivory/60">
        {copy.invitation.ctaInactive}
      </p>
    </div>
  );
}
