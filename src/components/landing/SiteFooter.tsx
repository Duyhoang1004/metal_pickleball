import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { fullAddress, site } from "@/lib/site";

type Props = { footer: Dictionary["footer"]; lang: "vi" | "en"; facebookLabel: string };

export function SiteFooter({ footer, lang, facebookLabel }: Props) {
  return (
    <footer className="overflow-hidden bg-ink pb-[76px] text-white lg:pb-0">
      <div className="container-page label flex flex-wrap gap-x-12 gap-y-3 pt-10 text-footer-text md:pt-12">
        <span>{fullAddress}</span>
        <a href={site.phoneHref} className="text-white hover:underline">
          {lang === "vi" ? site.phoneDisplay : site.phoneIntl}
        </a>
        <a href={`mailto:${site.email}`} className="normal-case text-white hover:underline">
          {site.email}
        </a>
        <a href={site.facebookHref} target="_blank" rel="noopener" className="text-white hover:underline">
          {facebookLabel}
        </a>
        <span className="lg:ml-auto">
          <Link href="/" hrefLang="vi" className={lang === "vi" ? "font-semibold text-white" : "hover:text-white"}>
            VI
          </Link>
          {" / "}
          <Link href="/en" hrefLang="en" className={lang === "en" ? "font-semibold text-white" : "hover:text-white"}>
            EN
          </Link>
        </span>
      </div>
      <p
        aria-hidden="true"
        data-reveal="mask"
        className="whitespace-nowrap px-3 pt-6 font-[family-name:var(--font-display)] text-[36vw] font-black leading-[0.9] tracking-[-0.02em] text-brand [font-stretch:75%] 2xl:text-[520px]"
      >
        METAL
      </p>
      <p className="container-page label pb-7 pt-4 text-footer-muted">{footer.rights}</p>
    </footer>
  );
}
