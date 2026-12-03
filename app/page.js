import { ArrowDown, ArrowUpRight, FolderOpen, GitPullRequest, MessagesSquare } from "lucide-react";
import { Download } from "./layout";
import { origin, release, repository } from "./site";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const features = [
  { title: "Work in a project folder", text: "Choose the files and context a task needs. Keep related chats, files, and instructions together.", Icon: FolderOpen },
  { title: "Review what changes", text: "Inspect proposed edits as a diff. Review commands and browser access when a task needs them.", Icon: GitPullRequest },
  { title: "Go from chat to work", text: "Start with a question or draft in Chat. Use Work when you need files, code, or a plan.", Icon: MessagesSquare },
];

const questions = [
  ["Can I use VANTA offline?", "Yes. Once Ollama and your model are installed locally, you can chat with that model without an internet connection. Cloud providers, web search, and browsing public sites need a connection."],
  ["Do I need an API key?", "Local Ollama models do not require a separate API key in VANTA. If you connect a compatible cloud provider, you may need that provider’s API key and billing setup."],
  ["Does VANTA edit files automatically?", "In Work, VANTA can propose edits within your selected project. You can review changes and permission requests in the app."],
  ["Which Windows build should I download?", "The current installer is for 64-bit Windows. Local model speed and memory use depend on the model and your hardware."],
];

export default function Home() {
  const schema = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: "VANTA", url: origin, operatingSystem: "Windows",
    applicationCategory: "DeveloperApplication", softwareVersion: release.version,
    description: "Desktop workspace for local Ollama chat, project files and reviewed changes on Windows.",
    downloadUrl: release.url,
  };
  return <main id="content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="shell hero" aria-labelledby="headline">
      <div className="hero-main"><h1 id="headline">Your models.<br />Your work.</h1>
      <p>VANTA is a Windows workspace for local AI. Chat with Ollama, work with project files, and review changes before they land.</p>
      <div className="hero-actions"><Download /><a className="text-link" href="#workspace">See the workspace <ArrowDown size={16} aria-hidden="true" /></a></div>
      <span className="release">Windows x64 <span aria-hidden="true">/</span> v{release.version}</span></div>
      <div className="hero-accent" aria-hidden="true"><img src="/vanta.svg" width="230" height="250" alt="" /></div>
    </section>
    <section className="shell" id="workspace" aria-label="VANTA workspace preview">
      <figure className="showcase">
        <div className="device"><div className="device-bar"><span className="device-dots" aria-hidden="true"><i /><i /><i /></span><span>VANTA for Windows</span><span>Work</span></div>
          <video className="product-image" width="1280" height="720" controls playsInline preload="none" poster="/images/workspace.jpg" aria-label="VANTA showcase, 19 seconds">
            <source src="/videos/vanta-showcase.mp4" type="video/mp4" />
            <track kind="captions" src="/videos/vanta-showcase.vtt" srcLang="en" label="English" />
            <a href="/videos/vanta-showcase.mp4">Download the showcase video</a>
          </video>
        </div>
        <figcaption>See Chat, Work, and file review in VANTA. The video has no audio.</figcaption>
      </figure>
    </section>
    <section className="shell split features" aria-labelledby="work-heading">
      <div><h2 id="work-heading">Put your local model to work.</h2><p className="intro">Run a model through Ollama on your machine, or connect a compatible API when you choose. Your workspace stays familiar as you switch models.</p></div>
      <div className="feature-list">{features.map(({ title, text, Icon }) => <article key={title}><span className="feature-icon"><Icon size={22} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </section>
    <section className="setup shell"><div className="setup-content">
      <h2>Already running Ollama?</h2><p>Connect your existing installation, choose a model, and open a project or start a chat. VANTA can help you install or start Ollama on Windows.</p>
      <a className="text-link" href="/ollama-windows/">Read the Windows setup guide <ArrowUpRight size={17} aria-hidden="true" /></a>
    </div></section>
    <section className="shell split faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Before you install</h2>
      <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="shell download-shell" id="download"><div className="download-panel">
      <div><h2>Get VANTA for Windows.</h2><p>Version {release.version} <span aria-hidden="true">/</span> Windows x64 <span aria-hidden="true">/</span> {release.size}</p></div><Download />
      <a className="release-link" href={repository + "/releases/tag/v" + release.version}>Release notes and checksum <ArrowUpRight size={15} aria-hidden="true" /></a>
    </div></section>
  </main>;
}
