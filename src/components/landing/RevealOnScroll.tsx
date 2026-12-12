"use client";

import { useEffect } from "react";

/**
 * Chuyển cảnh khi cuộn qua từng section.
 *
 * - [data-reveal="…"]: kiểu xuất hiện ("" trôi lên, "mask", "shutter", "court"; xem globals.css).
 * - [data-reveal-group="…"]: các con hiện lệch nhịp 90ms.
 *     ""        → mỗi con trôi lên
 *     "shutter" → mỗi con mở như cửa cuốn
 *     "inner"   → chỉ phần tử con đầu tiên bên trong mỗi ô hiện ra (nền ô đứng yên,
 *                 dùng cho lưới có đường kẻ đen để không lộ mảng đen).
 * - Phần tử đã nằm trong màn hình lúc tải trang: giữ nguyên, không ẩn (không chớp).
 * - Lưới an toàn: khi cuộn dừng, phần tử nào đã vào màn hình mà vẫn chờ thì hiện luôn
 *   (trường hợp bấm menu nhảy xa hoặc cuộn rất nhanh).
 * - Tắt hẳn khi bật "giảm chuyển động" hoặc trình duyệt thiếu IntersectionObserver.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      const mode = group.getAttribute("data-reveal-group") ?? "";
      Array.from(group.children).forEach((child, i) => {
        const target = (mode === "inner" ? child.firstElementChild : child) as HTMLElement | null;
        if (!target) return;
        target.setAttribute("data-reveal", mode === "inner" ? "" : mode);
        target.style.setProperty("--reveal-i", String(Math.min(i, 8)));
      });
    });

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const fold = window.innerHeight;
    const pending = targets.filter((el) => el.getBoundingClientRect().top > fold * 0.92);
    // Gắn trạng thái chờ khi transition đang tắt, để phần tử ẩn ngay lập tức
    // (không chạy hiệu ứng "đóng" lúc tải trang), rồi bật transition lại ở khung hình sau.
    const root = document.documentElement;
    root.classList.add("reveal-init");
    pending.forEach((el) => el.classList.add("reveal-pending"));
    void root.offsetHeight;
    const raf = requestAnimationFrame(() => root.classList.remove("reveal-init"));

    // Chrome tính cả clip-path của chính phần tử khi xét giao cắt: phần tử đang bị che kín
    // (kiểu "mask", "shutter") luôn có độ giao 0. Vì vậy với các kiểu này ta theo dõi
    // phần tử cha (không bị che) rồi mở các con của nó.
    const clipped = new Set(["mask", "shutter"]);
    const watchers = new Map<Element, HTMLElement[]>();
    pending.forEach((el) => {
      const watch = clipped.has(el.dataset.reveal ?? "") && el.parentElement ? el.parentElement : el;
      watchers.set(watch, [...(watchers.get(watch) ?? []), el]);
    });

    const show = (el: Element) => el.classList.remove("reveal-pending");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (watchers.get(entry.target) ?? []).forEach(show);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    watchers.forEach((_, watch) => io.observe(watch));

    let timer = 0;
    const sweep = () => {
      timer = 0;
      const limit = window.innerHeight * 0.95;
      for (const el of pending) {
        if (!el.classList.contains("reveal-pending")) continue;
        const r = el.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) show(el);
      }
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(sweep, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("reveal-init");
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (timer) window.clearTimeout(timer);
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);

  return null;
}
