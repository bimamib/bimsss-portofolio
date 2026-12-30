import fs from "node:fs"
import path from "node:path"

/**
 * Loads the SEO/logo and profile images from public/, converts them to PNG
 * buffers in-memory at module-load time, and exposes base64 data URIs.
 *
 * Why in-memory PNG conversion instead of shipping a PNG file:
 *   - next/og's ImageResponse uses Satori under the hood, which only accepts
 *     PNG/JPEG inputs (NOT WebP) for `<img src>` data URIs.
 *   - WebP assets are kept as the canonical files in /public.
 *   - Sharp converts the assets to PNG buffers once, when this module is first
 *     evaluated. The consumer routes are statically prerendered, so this runs
 *     once per build, never per request.
 *
 * Used by:
 *   - src/app/icon.tsx        (favicon 64x64)
 *   - src/app/apple-icon.tsx  (apple touch icon 180x180)
 *   - src/app/opengraph-image.tsx (profile image inside OG share image 1200x630)
 *
 * Top-level await is required here for the sharp conversion. Next.js 16 +
 * Turbopack support TLA in ESM modules.
 */
const logo = fs.readFileSync(
  path.join(process.cwd(), "public/icons/bimss-seo.png")
)

const profile = fs.readFileSync(
  path.join(process.cwd(), "public/image/bimss-og.png")
)

export const SEO_LOGO_DATA_URI = `data:image/png;base64,${logo.toString("base64")}`
export const PROFILE_IMAGE_DATA_URI = `data:image/png;base64,${profile.toString("base64")}`
