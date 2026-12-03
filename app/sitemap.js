import { origin } from "./site";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", "/ollama-windows/", "/privacy/"].map(path => ({ url: origin + path }));
}
