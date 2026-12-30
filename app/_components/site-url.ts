// The address this build is served from, used by the sitemap, robots.txt, canonical links and
// sharing previews. Netlify sets these variables on every build. URL is the site's main address, so
// when the custom domain becomes the primary domain, the next deploy picks it up with no code change.
// Deploy previews use their own address, so a preview link shows its own sharing image.
const deployed =
  process.env.CONTEXT && process.env.CONTEXT !== "production"
    ? process.env.DEPLOY_PRIME_URL
    : process.env.URL;

export const SITE_URL = (deployed || "https://catch-us-main-street.netlify.app")
  .replace(/^http:/, "https:")
  .replace(/\/$/, "");
