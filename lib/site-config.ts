// Everything that builds absolute URLs (metadata, sitemap, RSS, OG images)
// uses the public custom domain unless an environment explicitly overrides it.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.brijeshrkrishnan.com").replace(
  /\/$/,
  "",
);

export const author = "Brijesh Ramakrishnan";

export const siteName = "Brijesh Ramakrishnan";

export const siteDescription =
  "Essays and experiments about life sciences, technology, AI, and complex systems by Brijesh Ramakrishnan.";

export const linkedinUrl = "https://www.linkedin.com/in/brijesh-ramakrishnan-36756564/";

export const emailAddress = "brijesh.ramakrishnan@gmail.com";

export const calendlyUrl = (
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/brijesh-ramakrishnan/30min"
).trim();

export const youtubeUrl = (
  process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://www.youtube.com/watch?v=jrFZoEQb5MA"
).trim();

export const rssPath = "/feed.xml";
