export const metadata = { title: "Privacy and data in VANTA", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return <main id="content" className="shell article">
    <a className="text-link" href="/">Back to VANTA</a>
    <h1>How VANTA handles data</h1>
    <h2>Desktop app</h2><p>VANTA keeps chats, settings, and projects in its local workspace. When you select a local Ollama model, model requests go to that Ollama connection. If you choose a cloud model or an external integration, the service can receive the content you send to it.</p>
    <h2>Website</h2><p>Cloudflare hosts this website. Where enabled, Cloudflare Web Analytics measures visits and page performance. The website has no sign-in or form for collecting chat content. Installer downloads are hosted on GitHub.</p>
  </main>;
}
