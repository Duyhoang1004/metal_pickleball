"use client";

import { useEffect } from "react";

/**
 * Cho các phần tử có [data-reveal] hiện dần khi cuộn tới, mỗi phần tử chạy một lần.
 * - Phần tử đã nằm trong màn hình lúc tải trang: giữ nguyên, không ẩn (không chớp).
 * - Con của [data-reveal-group] được gắn chỉ số --reveal-i để hiện lệch nhịp.
 * - Tắt hẳn khi người dùng bật "giảm chuyển động" hoặc trình duyệt thiếu IntersectionObserver.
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
      Array.from(group.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.setAttribute("data-reveal", "");
        el.style.setProperty("--reveal-i", String(Math.min(i, 8)));
      });
    });

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const fold = window.innerHeight;
    const pending = targets.filter((el) => el.getBoundingClientRect().top > fold * 0.92);
    pending.forEach((el) => el.classList.add("reveal-pending"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-pending");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    pending.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);

  return null;
}
