import type { Dictionary } from "@/app/[lang]/dictionaries";
import { fullAddress, site } from "@/lib/site";

export function Contact({ contact, lang }: { contact: Dictionary["contact"]; lang: "vi" | "en" }) {
  const phone = lang === "vi" ? site.phoneDisplay : site.phoneIntl;
  const rows = [
    { k: contact.address, v: <>{fullAddress}{lang === "en" ? ", Vietnam" : ""}</> },
    { k: contact.hours, v: site.openingHours ?? <span className="text-muted">{contact.hoursPending}</span> },
    {
      k: contact.zalo,
      v: (
        <a href={site.zaloHref} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-brand">
          {contact.zaloLink}
        </a>
      ),
    },
    {
      k: contact.email,
      v: (
        <a href={`mailto:${site.email}`} className="break-all underline underline-offset-4 hover:text-brand">
          {site.email}
        </a>
      ),
    },
    { k: contact.parking, v: contact.parkingValue },
  ];
  const actions = [
    { href: site.phoneHref, label: contact.call, primary: true },
    { href: site.zaloHref, label: contact.messageZalo, external: true },
    { href: site.facebookHref, label: contact.fanpage, external: true },
    { href: site.mapsHref, label: contact.directions, external: true },
  ];

  return (
    <section id="lien-he" className="mx-auto grid max-w-[1440px] border-b border-ink lg:grid-cols-[7fr_5fr]">
      <div data-reveal-group className="px-4 pb-8 pt-10 md:px-8 md:pb-[72px] md:pt-24 lg:border-r lg:border-ink">
        <h2 className="display text-[40px] md:text-[64px]">{contact.title}</h2>
        <a
          href={site.phoneHref}
          className="display mb-8 mt-1 block text-[48px] text-brand hover:text-brand-dark sm:text-[64px] md:text-[96px]"
        >
          {phone}
        </a>

        <dl className="mb-8 border-t border-ink">
          {rows.map((r) => (
            <div key={r.k} className="grid border-b border-ink py-3 sm:grid-cols-[160px_1fr] sm:items-baseline">
              <dt className="label text-muted">{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-2 gap-px border border-ink bg-ink sm:grid-cols-4">
          {actions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              {...(a.external ? { target: "_blank", rel: "noopener" } : {})}
              className={`press-cell flex min-h-[60px] items-center justify-center px-3 text-center font-semibold ${
                a.primary ? "bg-brand text-white hover:bg-brand-dark" : "bg-white hover:bg-concrete"
              }`}
            >
              <span className="press-label">{a.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div data-reveal="shutter" className="relative min-h-[360px] bg-concrete lg:min-h-[520px]">
        <iframe
          title={contact.mapTitle}
          src={site.mapsEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
        />
      </div>
    </section>
  );
}
