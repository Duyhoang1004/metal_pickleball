"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "@/assets/images/logo.png";
import { site } from "@/lib/site";

type Props = {
  lang: "vi" | "en";
  nav: {
    about: string;
    courts: string;
    amenities: string;
    gallery: string;
    contact: string;
    cta: string;
  };
  topbar: { location: string; zalo: string; fanpage: string };
  a11y: { mainNav: string; openMenu: string; closeMenu: string; language: string };
};

export function SiteHeader({ lang, nav, topbar, a11y }: Props) {
  const [open, setOpen] = useState(false);
  const home = lang === "vi" ? "/" : "/en";
  const links = [
    { href: "#gioi-thieu", label: nav.about },
    { href: "#san", label: nav.courts },
    { href: "#tien-ich", label: nav.amenities },
    { href: "#hinh-anh", label: nav.gallery },
    { href: "#lien-he", label: nav.contact },
  ];

  // Đánh dấu mục menu ứng với section đang xem (đường mốc ở khoảng 40% chiều cao màn hình).
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = ["gioi-thieu", "san", "tien-ich", "hinh-anh", "lien-he"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const langSwitch = (
    <span className="flex items-center gap-1" aria-label={a11y.language}>
      <Link
        href="/"
        hrefLang="vi"
        aria-current={lang === "vi" ? "page" : undefined}
        className={lang === "vi" ? "font-semibold" : "opacity-60 hover:opacity-100"}
      >
        VI
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        href="/en"
        hrefLang="en"
        aria-current={lang === "en" ? "page" : undefined}
        className={lang === "en" ? "font-semibold" : "opacity-60 hover:opacity-100"}
      >
        EN
      </Link>
    </span>
  );

  return (
    <>
      <div className="bg-ink text-white">
        <div className="container-page label flex h-9 items-center gap-6 md:gap-8">
          <span className="truncate">{topbar.location}</span>
          <a href={site.phoneHref} className="hidden hover:underline sm:inline">
            {site.phoneDisplay}
          </a>
          <a href={site.zaloHref} target="_blank" rel="noopener" className="hidden hover:underline md:inline">
            {topbar.zalo}
          </a>
          <a href={site.facebookHref} target="_blank" rel="noopener" className="hidden hover:underline md:inline">
            {topbar.fanpage}
          </a>
          <span className="ml-auto">{langSwitch}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-ink bg-white">
        <nav aria-label={a11y.mainNav} className="mx-auto flex h-16 max-w-[1440px] items-stretch pl-4 md:h-[76px] md:pl-8">
          <Link href={home} className="mr-auto flex items-center">
            <Image src={logo} alt="Metal Pickleball" sizes="80px" className="h-12 w-auto md:h-14" preload />
          </Link>

          <div className="label hidden items-stretch font-semibold lg:flex">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`press-cell relative flex items-center border-l border-ink px-5 text-[13px] hover:bg-concrete ${
                    isActive ? "bg-concrete after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-brand" : ""
                  }`}
                >
                  <span className="press-label">{l.label}</span>
                </a>
              );
            })}
            <a
              href="#lien-he"
              className="press-cell flex items-center bg-brand px-8 text-[13px] text-white hover:bg-brand-dark"
            >
              <span className="press-label">{nav.cta}</span>
            </a>
          </div>

          <button
            type="button"
            className="press-cell flex w-16 items-center justify-center border-l border-ink lg:hidden md:w-[76px]"
            aria-label={open ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </nav>
        <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-[3px] bg-brand" />

        {open && (
          <div id="mobile-menu" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-64px)] overflow-y-auto border-t border-ink bg-white md:h-[calc(100dvh-76px)] lg:hidden">
            <ul className="border-b border-ink">
              {links.map((l) => (
                <li key={l.href} className="border-b border-ink last:border-b-0">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="press-cell display flex min-h-16 items-center px-4 text-3xl active:bg-concrete"
                  >
                    <span className="press-label">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 p-4">
              <a href={site.phoneHref} className="btn btn-primary">
                {nav.cta}
                <span aria-hidden="true">{site.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
