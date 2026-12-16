import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export to ./out for Cloudflare Pages.
  output: "export",
  images: {
    unoptimized: true,
  },
  // Bootstrap 5.3's Sass uses @import and older color functions, which
  // Dart Sass flags as deprecated. They still work; hide the noise.
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: [
      "import",
      "global-builtin",
      "color-functions",
      "if-function",
    ],
  },
};

export default nextConfig;
