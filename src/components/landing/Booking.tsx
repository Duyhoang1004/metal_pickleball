import type { Dictionary } from "@/app/[lang]/dictionaries";
import { site } from "@/lib/site";

export function Booking({ booking, lang }: { booking: Dictionary["booking"]; lang: "vi" | "en" }) {
  const phone = lang === "vi" ? site.phoneDisplay : site.phoneIntl;
  return (
    <section className="border-b border-ink bg-concrete">
      <div className="container-page pb-5 pt-10 md:pb-12 md:pt-24">
        <h2 data-reveal="mask" className="display text-[40px] md:text-[64px]">{booking.title}</h2>
      </div>

      <ol data-reveal-group="inner" className="grid gap-px border-y border-ink bg-ink md:grid-cols-3">
        {booking.steps.map((step, i) => (
          <li key={step.title} className="bg-concrete px-4 py-5 md:p-8">
            <div>
              <p className="display text-[26px] md:text-4xl">{step.title}</p>
              {i === 0 && (
                <a href={site.phoneHref} className="mt-2 inline-block text-xl font-bold text-brand underline underline-offset-4 md:text-[22px]">
                  {phone}
                </a>
              )}
              <p className="mt-1 text-[15px] text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="container-page grid gap-6 pb-10 pt-8 md:gap-12 md:pb-24 md:pt-16 lg:grid-cols-[4fr_8fr]">
        <h3 data-reveal="mask" className="display self-start text-[28px] md:text-4xl">{booking.faqTitle}</h3>
        <div data-reveal-group className="border-t border-ink">
          {booking.faq.map((item) => (
            <details key={item.q} className="border-b border-ink">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-4 font-semibold transition-colors hover:text-brand">
                {item.q}
                <span aria-hidden="true" className="faq-icon text-xl transition-transform">+</span>
              </summary>
              <p className="pb-5 text-body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
