// Absolute base URL of the site, used for canonical links, Open Graph tags, the sitemap and robots.txt.
// NEXT_PUBLIC_SITE_URL overrides it, e.g. to test a preview deployment.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tkasy.my.id").replace(/\/$/, "");
