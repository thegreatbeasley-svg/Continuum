import { Brand } from "@/components/Brand";
import { copy } from "@/content/copy";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="bg-forest-deep px-6 py-16 text-ivory/80 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="text-ivory">
            <Brand tone="light" size={44} />
            <p className="eyebrow mt-5 text-ivory/70">{copy.footer.tagline}</p>
          </div>
          <p className="max-w-[62ch] text-[0.8rem] leading-relaxed text-ivory/72 md:text-right">
            {copy.footer.disclosure}
          </p>
        </div>
        <p className="mt-14 border-t border-ivory/10 pt-6 text-[0.78rem] text-ivory/68">
          © {site.copyrightYear} Continuum Lifestyle™. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
