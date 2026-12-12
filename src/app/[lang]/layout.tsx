import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro, JetBrains_Mono, Saira } from "next/font/google";
import "../globals.css";
import { getDictionary, hasLocale, homePath, locales } from "./dictionaries";
import ogImage from "@/assets/images/metal-court.jpg";

const saira = Saira({
  subsets: ["latin", "vietnamese"],
  axes: ["wdth"],
  variable: "--font-saira",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: homePath(lang),
      languages: { vi: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: "Metal Pickleball",
      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${saira.variable} ${beVietnam.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
