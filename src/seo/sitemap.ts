// Static-routes sitemap generator. Run with:
//   npx tsx src/seo/sitemap.ts > public/sitemap.xml
// (Once a public/ folder exists alongside the prod entrypoint.)

const SITE_URL = "https://ippoo-fashion.com";

// Curated list of public, indexable, static routes.
// Dynamic routes (/produit/:id, /boutique/:id, /catalogue/:slug) should be
// appended at build time by querying the data store.
export const STATIC_ROUTES: { path: string; priority: number; changefreq: string }[] = [
  { path: "/", priority: 1.0, changefreq: "daily" },
  { path: "/catalogue", priority: 0.9, changefreq: "daily" },
  { path: "/boutiques", priority: 0.9, changefreq: "daily" },
  { path: "/friperie", priority: 0.8, changefreq: "daily" },
  { path: "/marketplace", priority: 0.8, changefreq: "daily" },
  { path: "/blog", priority: 0.7, changefreq: "weekly" },
  { path: "/accessoires", priority: 0.7, changefreq: "weekly" },
  { path: "/beaute", priority: 0.7, changefreq: "weekly" },
  { path: "/chaussures", priority: 0.7, changefreq: "weekly" },
  { path: "/bijoux", priority: 0.7, changefreq: "weekly" },
  { path: "/cosmetique", priority: 0.7, changefreq: "weekly" },
  { path: "/lunettes", priority: 0.7, changefreq: "weekly" },
  { path: "/coiffure", priority: 0.6, changefreq: "weekly" },
  { path: "/decoration", priority: 0.6, changefreq: "weekly" },
  { path: "/club-ippoo", priority: 0.6, changefreq: "weekly" },
  { path: "/evenements", priority: 0.6, changefreq: "weekly" },
  { path: "/cahier-tendances", priority: 0.6, changefreq: "weekly" },
  { path: "/horoscope", priority: 0.5, changefreq: "monthly" },
  { path: "/cartes-cadeaux", priority: 0.5, changefreq: "monthly" },
  { path: "/a-propos", priority: 0.4, changefreq: "monthly" },
  { path: "/aide", priority: 0.4, changefreq: "monthly" },
  { path: "/conseil-personnalise", priority: 0.5, changefreq: "monthly" },
];

export function buildSitemap(extra: { path: string; priority?: number; changefreq?: string }[] = []): string {
  const today = new Date().toISOString().slice(0, 10);
  const all = [...STATIC_ROUTES, ...extra];
  const urls = all
    .map(
      (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq || "weekly"}</changefreq>
    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function buildRobots(): string {
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /checkout
Disallow: /login
Disallow: /profile
Disallow: /mes-commandes

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

// CLI: print sitemap to stdout when run directly.
if (typeof process !== "undefined" && process.argv[1]?.endsWith("sitemap.ts")) {
  const arg = process.argv[2];
  if (arg === "robots") {
    process.stdout.write(buildRobots());
  } else {
    process.stdout.write(buildSitemap());
  }
}
