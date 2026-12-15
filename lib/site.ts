/**
 * Canonical site origin, used for metadataBase, canonical URLs, Open Graph
 * images, sitemap.xml and robots.txt.
 *
 * Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages to the final published URL
 * (custom domain once attached). Until then it defaults to the expected
 * Cloudflare Pages subdomain so social previews never point at localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://dazzlit.pages.dev"
).replace(/\/$/, "");
