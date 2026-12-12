import type { Dictionary } from "@/app/[lang]/dictionaries";
import { site } from "@/lib/site";

type Props = { labels: Dictionary["mobileBar"]; ariaLabel: string };

// Thanh liên hệ cố định ở đáy màn hình, chỉ hiện trên điện thoại và máy tính bảng.
export function MobileContactBar({ labels, ariaLabel }: Props) {
  return (
    <nav
      aria-label={ariaLabel}
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-px border-t border-ink bg-ink pb-[env(safe-area-inset-bottom)] font-semibold lg:hidden"
    >
      <a href={site.phoneHref} className="press-cell flex h-[60px] items-center justify-center bg-brand text-white">
        <span className="press-label">{labels.call}</span>
      </a>
      <a href={site.zaloHref} target="_blank" rel="noopener" className="press-cell flex h-[60px] items-center justify-center bg-white">
        <span className="press-label">{labels.zalo}</span>
      </a>
      <a href={site.mapsHref} target="_blank" rel="noopener" className="press-cell flex h-[60px] items-center justify-center bg-white">
        <span className="press-label">{labels.directions}</span>
      </a>
    </nav>
  );
}
