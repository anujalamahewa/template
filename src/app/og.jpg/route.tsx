// GET /og.jpg: the link-preview image (1200×630) every page names in its
// metadata (src/lib/metadata.ts). Drawn once at build time into out/og.jpg,
// so it's a plain static file, like the pages. The JPEG is much smaller than
// ImageResponse's PNG, which matters for WhatsApp previews. Colours are the
// theme's (navy, $primary); this can't read CSS variables.
// check-repo: raw font sizes allowed

import { ImageResponse } from "next/og";
import sharp from "sharp";
import { shareImage, site } from "@/lib/site";

export const dynamic = "force-static";

// check-repo: raw-hex allowed
// check-repo: literal-style allowed
// Why: the OG image is drawn by satori, which cannot read CSS variables or classes.
const NAVY = "#0a1d33";
const BLUE = "#0b6db7";
const MUTED = "#c7d8e6";

export async function GET() {
  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 72px",
        background: NAVY,
        color: "white",
        borderBottom: `14px solid ${BLUE}`,
      }}
    >
      <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
        {site.name}
      </div>
      <div style={{ marginTop: 22, fontSize: 34, color: MUTED }}>
        {site.description}
      </div>
    </div>,
    { width: shareImage.width, height: shareImage.height },
  );

  const png = Buffer.from(await image.arrayBuffer());
  const jpeg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg" },
  });
}
