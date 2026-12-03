import "./style.css";
import { origin, release, repository } from "./site";
import { ArrowDownToLine } from "lucide-react";

export const metadata = {
  metadataBase: new URL(origin),
  title: { default: "VANTA — Local AI workspace for Windows", template: "%s | VANTA" },
  description: "Use Ollama on Windows for everyday chat, working with project files, and reviewing AI-proposed edits. Download VANTA for Windows.",
  applicationName: "VANTA",
  openGraph: { type: "website", siteName: "VANTA", images: [{ url: "/images/workspace.jpg", width: 1440, height: 920, alt: "VANTA Work mode with an example file change" }] },
  twitter: { card: "summary_large_image", images: ["/images/workspace.jpg"] },
  icons: { icon: "/vanta.svg" },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export function Mark() {
  return <a className="brand" href="/" aria-label="VANTA home"><img src="/vanta.svg" width="25" height="28" alt="" />VANTA</a>;
}

export function Download({ className = "" }) {
  return <a className={"button primary " + className} href={release.url}><ArrowDownToLine size={17} aria-hidden="true" /> Download for Windows</a>;
}

export default function Layout({ children }) {
  const beacon = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN;
  return <html lang="en"><body>
    <a className="skip" href="#content">Skip to content</a>
    <header className="header"><div className="shell nav">
      <Mark />
      <nav aria-label="Main"><a href="/#workspace">Workspace</a><a href="/ollama-windows/">Ollama setup</a></nav>
      <a className="button header-download" href="/#download">Download <ArrowDownToLine size={15} aria-hidden="true" /></a>
    </div></header>
    {children}
    <footer className="shell footer"><Mark /><span>Windows desktop app by II Games</span><nav aria-label="Footer"><a href="/privacy/">Privacy</a><a href={repository}>GitHub</a></nav></footer>
    {beacon && <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: beacon })} />}
  </body></html>;
}
