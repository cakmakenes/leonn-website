const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://leonn.de").replace(/\/$/, "");

/** The public pages, so crawlers stop guessing URLs that do not exist. */
const PAGES = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/menu", changeFrequency: "weekly", priority: 0.9 },
  { path: "/reservation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gutschein", changeFrequency: "monthly", priority: 0.7 },
  { path: "/vip-room", changeFrequency: "monthly", priority: 0.6 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/impressum", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap() {
  return PAGES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
