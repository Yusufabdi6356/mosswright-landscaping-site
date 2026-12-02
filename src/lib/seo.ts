import type { Metadata } from "next";
import { business, services, SITE_URL } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

// Next.js replaces (not merges) a parent's openGraph object when a page sets its
// own, so every page builds the full set here.
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  const url = path === "/" ? "/" : path;
  const ogTitle = path === "/" ? business.name : `${title} | ${business.name}`;
  return {
    title: path === "/" ? { absolute: `${business.name} | ${business.tagline}` } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: business.name,
      title: ogTitle,
      description,
      url,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${business.name}: a scaled planting plan for a sample garden` }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

export function localBusinessJsonLd() {
  const openingHours = business.hours
    .filter((h) => h.schema)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema!.map((d) => ({ Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday" })[d]),
      opens: h.opens,
      closes: h.closes,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    description: business.description,
    url: SITE_URL,
    telephone: "+1-541-555-0142",
    email: business.email,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/icon.svg`,
    priceRange: "$$",
    foundingDate: business.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.town,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    areaServed: business.serviceArea.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: openingHours,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landscaping services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: `${SITE_URL}/services#${s.slug}` },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: s.fromPrice,
          priceCurrency: "USD",
          ...(s.unit ? { unitText: s.unit } : {}),
        },
      })),
    },
  };
}
