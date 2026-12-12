import Image from "next/image";
import netImg from "@/assets/images/net-metal.jpg";
import court2Img from "@/assets/images/court-2.jpg";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { delay } from "@/lib/motion";

// Vạch sân pickleball: vùng bếp (kitchen) nằm ở 34.1% và 65.9% chiều dài sân.
const KITCHEN = "34.1%";
const KITCHEN_END = "65.9%";

/*
 * Khi cuộn tới, các vạch tự vẽ theo thứ tự: khung sân → lưới → vạch bếp → vạch giữa,
 * rồi chữ METAL hiện ra (xem [data-reveal="court"] trong globals.css).
 * .court-line-x vẽ theo chiều ngang, .court-line-y vẽ theo chiều dọc.
 */
function CourtDiagram({ label }: { label: string }) {
  return (
    <>
      {/* Ngang (desktop) */}
      <div role="img" aria-label={label} className="court-frame relative hidden aspect-[44/20] border-[3px] border-white md:block">
        <div className="court-line-y absolute -bottom-3 -top-3 left-1/2 w-[3px] -translate-x-1/2 bg-white" style={delay(150)} />
        <div className="court-line-y absolute inset-y-0 w-0.5 bg-white" style={{ left: KITCHEN, ...delay(350) }} />
        <div className="court-line-y absolute inset-y-0 w-0.5 bg-white" style={{ left: KITCHEN_END, ...delay(450) }} />
        <div className="court-line-x absolute left-0 top-1/2 h-0.5 bg-white" style={{ width: KITCHEN, ...delay(600) }} />
        <div className="court-line-x absolute right-0 top-1/2 h-0.5 bg-white" style={{ left: KITCHEN_END, ...delay(700) }} />
        <span aria-hidden="true" className="court-word display absolute left-[42%] top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[clamp(20px,2.8vw,40px)] tracking-[0.06em]">
          METAL
        </span>
        <span aria-hidden="true" className="court-word display absolute left-[58%] top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 text-[clamp(20px,2.8vw,40px)] tracking-[0.06em]">
          METAL
        </span>
      </div>
      {/* Dọc (mobile) */}
      <div role="img" aria-label={label} className="court-frame relative mx-auto aspect-[20/44] w-[62%] max-w-[260px] border-[3px] border-white md:hidden">
        <div className="court-line-x absolute -left-2.5 -right-2.5 top-1/2 h-[3px] -translate-y-1/2 bg-white" style={delay(150)} />
        <div className="court-line-x absolute inset-x-0 h-0.5 bg-white" style={{ top: KITCHEN, ...delay(350) }} />
        <div className="court-line-x absolute inset-x-0 h-0.5 bg-white" style={{ top: KITCHEN_END, ...delay(450) }} />
        <div className="court-line-y absolute left-1/2 top-0 w-0.5 bg-white" style={{ height: KITCHEN, ...delay(600) }} />
        <div className="court-line-y absolute bottom-0 left-1/2 w-0.5 bg-white" style={{ top: KITCHEN_END, ...delay(700) }} />
        <span aria-hidden="true" className="court-word display absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 rotate-180 text-2xl tracking-[0.06em]">
          METAL
        </span>
        <span aria-hidden="true" className="court-word display absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 text-2xl tracking-[0.06em]">
          METAL
        </span>
      </div>
    </>
  );
}

export function Courts({ courts, diagramLabel }: { courts: Dictionary["courts"]; diagramLabel: string }) {
  return (
    <section id="san" className="border-b border-ink bg-brand text-white">
      <div className="container-page grid items-center gap-8 py-10 md:gap-16 md:py-24 lg:grid-cols-[7fr_5fr]">
        <div data-reveal="court">
          <CourtDiagram label={diagramLabel} />
        </div>
        <div data-reveal-group>
          <h2 className="display mb-3 text-[44px] md:mb-5 md:text-[80px]">{courts.title}</h2>
          <p className="max-w-[40ch] leading-relaxed text-on-brand">{courts.body}</p>
        </div>
      </div>
      <div data-reveal-group="shutter" className="grid grid-cols-2 gap-px border-t border-white bg-white lg:grid-cols-[8fr_4fr]">
        <div data-zoom className="overflow-hidden">
          <Image
            src={netImg}
            alt={courts.imageAlt1}
            placeholder="blur"
            sizes="(min-width: 1024px) 67vw, 50vw"
            className="aspect-square h-full w-full object-cover lg:aspect-auto lg:h-[460px]"
          />
        </div>
        <div data-zoom className="overflow-hidden">
          <Image
            src={court2Img}
            alt={courts.imageAlt2}
            placeholder="blur"
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="aspect-square h-full w-full object-cover lg:aspect-auto lg:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}
