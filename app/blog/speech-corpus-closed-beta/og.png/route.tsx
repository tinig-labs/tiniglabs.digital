import { ogImage } from "../../../_components/og";
import { formatDate, getPost } from "../../posts";

// A route handler, not opengraph-image.tsx, so the static export writes a file ending in .png.
// Azure Static Web Apps takes the Content-Type from the extension and ignores header rules for it.
// Required by output: "export" to write this file at build time
export const dynamic = "force-static";

const post = getPost("speech-corpus-closed-beta");

export function GET() {
  return ogImage({ eyebrow: "talâ, the tinig labs blog", title: post.title, footer: formatDate(post.date), product: "corpus" });
}
