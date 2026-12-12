"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { src: StaticImageData; alt: string };

type Props = {
  title: string;
  hint: string;
  hintMobile: string;
  images: GalleryImage[];
  labels: { close: string; prev: string; next: string; open: string };
};

export function Gallery({ title, hint, hintMobile, images, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : images[index];

  return (
    <section id="hinh-anh" className="border-b border-ink">
      <div className="container-page flex items-end justify-between gap-6 pb-5 pt-10 md:pb-12 md:pt-24">
        <h2 data-reveal="mask" className="display text-[40px] md:text-[64px]">{title}</h2>
        <span className="label hidden text-muted md:inline">{hint}</span>
        <span className="label text-muted md:hidden">{hintMobile} →</span>
      </div>

      <ul data-reveal-group="shutter" className="flex snap-x snap-mandatory gap-px overflow-x-auto border-t border-ink bg-ink md:grid md:auto-rows-[260px] md:grid-cols-4 md:overflow-visible">
        {images.map((img, i) => (
          <li
            key={img.alt}
            className={`w-[300px] flex-none snap-start md:w-auto ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
          >
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${labels.open}: ${img.alt}`}
              className="group relative block h-[360px] w-full overflow-hidden md:h-full"
            >
              <Image
                src={img.src}
                alt={img.alt}
                placeholder="blur"
                sizes={i === 0 ? "(min-width: 768px) 50vw, 300px" : "(min-width: 768px) 25vw, 300px"}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="label flex items-center justify-between gap-4 border-b border-white/20 px-4 py-3">
              <span className="truncate">{current.alt}</span>
              <button type="button" onClick={close} className="px-3 py-2 hover:text-brand-line" aria-label={labels.close}>
                ✕
              </button>
            </div>
            <div className="relative flex-1">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="grid grid-cols-2 border-t border-white/20">
              <button type="button" onClick={() => step(-1)} className="label py-4 hover:bg-white/10" aria-label={labels.prev}>
                ←
              </button>
              <button type="button" onClick={() => step(1)} className="label border-l border-white/20 py-4 hover:bg-white/10" aria-label={labels.next}>
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
