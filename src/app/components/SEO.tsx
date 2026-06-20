import { Helmet } from "react-helmet-async";

const SITE_NAME = "IPPOO Fashion";
const SITE_URL = "https://ippoo-fashion.com";
const DEFAULT_DESC =
  "IPPOO Fashion - Marketplace de mode africaine. Vêtements, accessoires, beauté, friperie et créateurs.";
const DEFAULT_IMAGE = `${SITE_URL}/og-default.jpg`;

type SEOProps = {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function SEO({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  url,
  type = "website",
  noindex = false,
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} - ${SITE_NAME}` : `${SITE_NAME} - Mode africaine`;
  const canonical = url
    ? url.startsWith("http")
      ? url
      : `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`
    : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD structured data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd])}
        </script>
      )}
    </Helmet>
  );
}

// Helpers for common JSON-LD payloads
export function productJsonLd(p: {
  name: string;
  description?: string;
  image: string;
  price: number;
  currency?: string;
  brand?: string;
  rating?: number;
  reviews?: number;
  availability?: "InStock" | "OutOfStock";
}) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.image,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
    aggregateRating:
      p.rating && p.reviews
        ? {
            "@type": "AggregateRating",
            ratingValue: p.rating,
            reviewCount: p.reviews,
          }
        : undefined,
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: p.currency || "XOF",
      availability: `https://schema.org/${p.availability || "InStock"}`,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org/",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      "https://instagram.com/ippoofashion",
      "https://facebook.com/ippoofashion",
    ],
  };
}
