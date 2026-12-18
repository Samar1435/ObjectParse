/** Canonical origin, no trailing slash. Used for the sitemap, robots.txt and canonical URLs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.objectparse.com").replace(/\/+$/, "");

export const SITE_NAME = "Objectparse";

export const SITE_DESCRIPTION =
  "Free online JSON formatter, JWT decoder, and Base64 encoder/decoder for developers. Everything runs entirely in your browser — nothing you paste is ever uploaded to a server.";

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "WW8Cf_6SlCYb7dnTtQXHwdiGTZju56tfjawVk14Q9Rs";

/** Public contact address shown on /contact and in the Privacy Policy. */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || `contact@${new URL(SITE_URL).hostname}`;
