/**
 * Canonical production URL used for metadata, sitemap and robots.
 *
 * NEXT_PUBLIC_SITE_URL wins so a future custom domain can be configured in
 * Vercel without a code change. The supplied production Vercel URL is the
 * default, which keeps sitemap.xml and robots.txt useful with no setup.
 */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (configuredUrl || "https://timunsfax.vercel.app").replace(
  /\/$/,
  "",
);
