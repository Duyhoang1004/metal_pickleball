import Image from "next/image";
import seatingImg from "@/assets/images/seating-area.jpg";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { VideoCard } from "./VideoCard";

type Props = { amenities: Dictionary["amenities"]; playLabel: string };

export function Amenities({ amenities, playLabel }: Props) {
  return (
    <section id="tien-ich" className="border-b border-ink">
      <div className="container-page pb-5 pt-10 md:pb-12 md:pt-24">
        <h2 data-reveal="mask" className="display text-[40px] md:text-[64px]">{amenities.title}</h2>
      </div>
      <div className="mx-auto grid max-w-[1440px] border-t border-ink lg:grid-cols-[8fr_4fr]">
        <ul data-reveal-group="inner" className="grid grid-cols-2 gap-px border-b border-ink bg-ink lg:border-b-0 lg:border-r">
          {amenities.items.map((item) => (
            <li key={item.name} className="bg-white px-4 py-4 md:px-8 md:py-6">
              <div>
                <p className="display text-xl md:text-[28px]">{item.name}</p>
                <p className="mt-0.5 hidden text-[15px] text-muted sm:block">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <div data-reveal-group="shutter" className="grid grid-cols-2 gap-px bg-ink">
          <VideoCard label={amenities.videoLabel} ariaLabel={playLabel} />
          <div data-zoom className="overflow-hidden">
            <Image
              src={seatingImg}
              alt={amenities.seatingAlt}
              placeholder="blur"
              sizes="(min-width: 1024px) 17vw, 50vw"
              className="aspect-[3/4] h-full w-full object-cover lg:aspect-auto lg:min-h-[360px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
