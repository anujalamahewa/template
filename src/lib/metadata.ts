// Titles, descriptions and link previews (WhatsApp, iMessage, Slack read the
// Open Graph tags). Every page builds its metadata with pageMetadata(), so its
// preview matches its tab title. The preview image is /og.jpg
// (src/app/og.jpg/route.tsx), made at build time.

import type { Metadata } from "next";
import { shareImage, site } from "@/lib/site";

export function pageMetadata({
  title,
  description,
  shareDescription = description,
  path,
}: {
  /** The page's full title, e.g. "About | Template". */
  title: string;
  /** The page's description meta tag. */
  description: string;
  /** For link previews; defaults to the description. */
  shareDescription?: string;
  /** The page's path, for its link preview: "/about". */
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      title,
      description: shareDescription,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: [shareImage],
    },
  };
}
