import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.scss";
import { MotionProvider } from "@/components/motion/motion";
import { SiteHeader } from "@/components/site-header/site-header";
import { SiteFooter } from "@/components/site-footer/site-footer";
import { Snow } from "@/components/snow/snow";
import { shareImage, site } from "@/lib/site";

// Poppins, self-hosted by next/font. globals.scss names "Poppins" as the only
// font; --font-poppins isn't used because Turbopack adds an Arial fallback
// to it.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [shareImage],
  },
  // Not in search, on purpose: people type the URL (crew's seo skill).
  robots: { index: false, follow: false, nocache: true },
};

// viewport-fit=cover: the page reaches under an iPhone's notch and home bar,
// and env(safe-area-inset-*) keeps content clear of them (globals.scss).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" }, // check-repo: allow -- themeColor meta needs literal colours
    { media: "(prefers-color-scheme: dark)", color: "#0b131c" }, // check-repo: allow -- themeColor meta needs literal colours
  ],
};

// Runs in <head> before first paint: light or dark from the system setting,
// and follows it when it changes.
const themeInitScript = `(function(){try{var q=matchMedia("(prefers-color-scheme: dark)");var s=function(){document.documentElement.setAttribute("data-bs-theme",q.matches?"dark":"light")};s();q.addEventListener("change",s)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-bs-theme="light"
      className={poppins.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="d-flex flex-column min-vh-100">
        <MotionProvider>
          <a
            href="#content"
            className="visually-hidden-focusable skip-link btn btn-primary"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="content" className="flex-grow-1">
            {children}
          </main>
          <SiteFooter />
          <Snow groundId="site-footer" />
        </MotionProvider>
      </body>
    </html>
  );
}
