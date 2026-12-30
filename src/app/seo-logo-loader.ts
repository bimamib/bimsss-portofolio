import fs from "node:fs"
import path from "node:path"

const logo = fs.readFileSync(
  path.join(process.cwd(), "public/icons/bimss-seo.png")
)
const profile = fs.readFileSync(
  path.join(process.cwd(), "public/image/bimss-og.png")
)

export const SEO_LOGO_DATA_URI = `data:image/png;base64,${logo.toString("base64")}`
export const PROFILE_IMAGE_DATA_URI = `data:image/png;base64,${profile.toString("base64")}`
