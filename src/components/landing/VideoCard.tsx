"use client";

import { useRef, useState } from "react";
import poster from "@/assets/images/video-poster.jpg";

type Props = { label: string; ariaLabel: string };

// Video chỉ tải khi người dùng bấm phát (preload="none") để không làm chậm trang.
export function VideoCard({ label, ariaLabel }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[3/4] bg-ink lg:aspect-auto lg:min-h-[360px]">
      <video
        ref={ref}
        src="/videos/tien-ich-ve-sinh.mp4"
        poster={poster.src}
        preload="none"
        playsInline
        muted
        controls={playing}
        onEnded={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!playing && (
        <button
          type="button"
          aria-label={ariaLabel}
          onClick={() => {
            setPlaying(true);
            void ref.current?.play();
          }}
          className="press-cell label absolute inset-x-0 bottom-0 flex items-center bg-ink px-4 py-3.5 text-left text-white hover:bg-brand"
        >
          <span className="press-label flex items-center gap-2.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 4v16l14-8z" />
            </svg>
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
