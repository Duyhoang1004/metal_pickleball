import Image from "next/image";
import buildingImg from "@/assets/images/building-exterior.jpg";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function About({ about }: { about: Dictionary["about"] }) {
  return (
    <section id="gioi-thieu" className="mx-auto grid max-w-[1440px] border-b border-ink lg:grid-cols-2">
      <div data-reveal="shutter" data-zoom className="overflow-hidden border-b border-ink lg:border-b-0 lg:border-r">
        <Image
          src={buildingImg}
          alt={about.imageAlt}
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[520px]"
        />
      </div>
      <div data-reveal-group className="px-4 py-10 md:px-12 md:py-[72px]">
        <h2 className="display mb-4 text-[40px] md:mb-6 md:text-[64px]">{about.title}</h2>
        <p className="mb-8 max-w-[54ch] leading-relaxed text-body">{about.body}</p>
        <h3 className="display mb-2 border-t border-ink pt-6 text-2xl md:text-[28px]">{about.newTitle}</h3>
        <p className="max-w-[54ch] leading-relaxed text-body">{about.newBody}</p>
      </div>
    </section>
  );
}
