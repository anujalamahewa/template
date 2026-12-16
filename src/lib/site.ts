// The site's name, address and pages, in one place: the header, footer, page
// metadata and link-preview image all read from here. Placeholders: a new
// project replaces them first.

export const site = {
  name: "Template",
  description: "A starting point for a new website.",
  url: "https://example.com",
  nav: [{ href: "/", label: "Home" }],
} as const;

/** The link-preview image (WhatsApp, iMessage, Slack), made by src/app/og.jpg. */
export const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: site.name,
} as const;
