import Image from "next/image";
import heroImg from "@/assets/images/hero-courts-players.jpg";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { delay } from "@/lib/motion";

type Props = { hero: Dictionary["hero"]; stats: Dictionary["stats"] };

export function Hero({ hero, stats }: Props) {
  return (
    <section id="top" className="border-b border-ink">
      <div className="container-page pb-6 pt-8 md:pb-10 md:pt-16">
        <h1 className="display intro-mask text-[56px] sm:text-[80px] lg:text-[120px] xl:text-[132px]" style={delay(80)}>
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
          className="intro-shutter aspect-[4/3] h-full w-full border-b border-ink object-cover lg:order-2 lg:aspect-[16/9] lg:border-b-0"
          style={delay(250)}
        />
        <div className="flex flex-col justify-between gap-8 px-4 py-6 md:px-8 md:py-10 lg:order-1 lg:border-r lg:border-ink">
          <p className="intro-up max-w-[34ch] text-lg leading-relaxed md:text-xl" style={delay(450)}>
            {hero.lead}
          </p>
          <div className="intro-up flex flex-col gap-2.5" style={delay(560)}>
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
        {stats.map((s, i) => (
          <div key={s.label} className="bg-white px-4 py-4 md:px-8 md:py-6">
            <dt className="intro-up label text-muted" style={delay(650 + i * 90)}>
              {s.label}
            </dt>
            <dd className="intro-up display mt-1 text-3xl md:text-[44px]" style={delay(700 + i * 90)}>
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
