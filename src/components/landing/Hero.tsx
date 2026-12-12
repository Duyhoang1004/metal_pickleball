import Image from "next/image";
import heroImg from "@/assets/images/hero-courts-players.jpg";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type Props = { hero: Dictionary["hero"]; stats: Dictionary["stats"] };

export function Hero({ hero, stats }: Props) {
  return (
    <section id="top" className="border-b border-ink">
      <div className="container-page pb-6 pt-8 md:pb-10 md:pt-16">
        <h1 className="display text-[56px] sm:text-[80px] lg:text-[120px] xl:text-[132px]">
          {hero.title}
        </h1>
      </div>

      <div className="mx-auto grid max-w-[1440px] border-t border-ink lg:grid-cols-[4fr_8fr]">
        <Image
          src={heroImg}
          alt={hero.imageAlt}
          placeholder="blur"
          preload
          fetchPriority="high"
          loading="eager"
          quality={85}
          sizes="(min-width: 1024px) 67vw, 100vw"
          className="aspect-[4/3] h-full w-full border-b border-ink object-cover lg:order-2 lg:aspect-[16/9] lg:border-b-0"
        />
        <div className="flex flex-col justify-between gap-8 px-4 py-6 md:px-8 md:py-10 lg:order-1 lg:border-r lg:border-ink">
          <p className="max-w-[34ch] text-lg leading-relaxed md:text-xl">{hero.lead}</p>
          <div className="flex flex-col gap-2.5">
            <a href="#lien-he" className="btn btn-primary">
              {hero.primary}
              <span aria-hidden="true">→</span>
            </a>
            <a href="#san" className="btn btn-outline">
              {hero.secondary}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px border-t border-ink bg-ink lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white px-4 py-4 md:px-8 md:py-6">
            <dt className="label text-muted">{s.label}</dt>
            <dd className="display mt-1 text-3xl md:text-[44px]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
