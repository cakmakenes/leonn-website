const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://leonn.de").replace(/\/$/, "");

/**
 * Every request a crawler makes counts toward Vercel's CDN request quota, and
 * crawlers caused the Hobby plan limit to be exceeded. SEO tools gain nothing
 * from this site, so they are turned away; search engines may crawl the public
 * pages only.
 */
const BLOCKED_BOTS = [
  "SemrushBot",
  "AhrefsBot",
  "MJ12bot",
  "DotBot",
  "PetalBot",
  "BLEXBot",
  "DataForSeoBot",
  "SeekportBot",
];

export default function robots() {
  return {
    rules: [
      ...BLOCKED_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
      {
        userAgent: "*",
        allow: ["/", "/api/menu/image/"],
        disallow: ["/admin", "/api/", "/gutschein/success", "/gutschein/cancel"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
