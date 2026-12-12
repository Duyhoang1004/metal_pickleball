import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Courts } from "@/components/landing/Courts";
import { Amenities } from "@/components/landing/Amenities";
import { Gallery, type GalleryImage } from "@/components/landing/Gallery";
import { Booking } from "@/components/landing/Booking";
import { Contact } from "@/components/landing/Contact";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { MobileContactBar } from "@/components/landing/MobileContactBar";
import { RevealOnScroll } from "@/components/landing/RevealOnScroll";
import { site } from "@/lib/site";

import metalCourt from "@/assets/images/metal-court.jpg";
import courtsOverview from "@/assets/images/courts-overview.jpg";
import kitchenZones from "@/assets/images/kitchen-zones.jpg";
import parking from "@/assets/images/parking.jpg";
import gardenPath from "@/assets/images/garden-path.jpg";
import building from "@/assets/images/building-exterior.jpg";
import netMetal from "@/assets/images/net-metal.jpg";
import court2 from "@/assets/images/court-2.jpg";
import seating from "@/assets/images/seating-area.jpg";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const g = dict.gallery.images;

  const galleryImages: GalleryImage[] = [
    { src: metalCourt, alt: g.metalCourt },
    { src: courtsOverview, alt: g.courtsOverview },
    { src: kitchenZones, alt: g.kitchen },
    { src: parking, alt: g.parking },
    { src: gardenPath, alt: g.garden },
    { src: building, alt: g.building },
    { src: netMetal, alt: g.net },
    { src: court2, alt: g.court2 },
    { src: seating, alt: g.seating },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: site.name,
    description: dict.meta.description,
    telephone: site.phoneIntl,
    email: site.email,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    sameAs: [site.facebookHref],
    hasMap: site.mapsHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.plusCode}, ${site.address.street}`,
      addressLocality: `${site.address.commune}, ${site.address.district}`,
      addressRegion: site.address.province,
      addressCountry: "VN",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-brand focus:px-4 focus:py-3 focus:text-white"
      >
        {dict.a11y.skip}
      </a>
      <SiteHeader lang={lang} nav={dict.nav} topbar={dict.topbar} a11y={dict.a11y} />
      <main id="main">
        <Hero hero={dict.hero} stats={dict.stats} />
        <About about={dict.about} />
        <Courts courts={dict.courts} diagramLabel={dict.a11y.courtDiagram} />
        <Amenities amenities={dict.amenities} playLabel={dict.a11y.playVideo} />
        <Gallery
          title={dict.gallery.title}
          hint={dict.gallery.hint}
          hintMobile={dict.gallery.hintMobile}
          images={galleryImages}
          labels={{
            close: dict.a11y.closeLightbox,
            prev: dict.a11y.prevImage,
            next: dict.a11y.nextImage,
            open: dict.a11y.openImage,
          }}
        />
        <Booking booking={dict.booking} lang={lang} />
        <Contact contact={dict.contact} lang={lang} />
      </main>
      <SiteFooter footer={dict.footer} lang={lang} facebookLabel={dict.contact.fanpage} />
      <MobileContactBar labels={dict.mobileBar} ariaLabel={dict.a11y.quickContact} />
      <RevealOnScroll />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
