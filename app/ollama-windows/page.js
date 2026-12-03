import { Download } from "../layout";

export const metadata = {
  title: "How to use Ollama on Windows with VANTA",
  description: "Connect a local Ollama model to VANTA, open a project folder, and review AI-proposed file changes on Windows.",
  alternates: { canonical: "/ollama-windows/" },
};

export default function Guide() {
  return <main id="content" className="shell article">
    <a className="text-link" href="/">Back to VANTA</a>
    <h1>Use Ollama on Windows with VANTA</h1>
    <p className="intro">Connect a model you already run on your PC, or set up Ollama from the Windows app.</p>
    <ol className="steps">
      <li><h2>Install VANTA</h2><p>Download and run the Windows x64 installer. VANTA checks for Ollama when it opens.</p></li>
      <li><h2>Start Ollama</h2><p>If Ollama is installed and stopped, choose <strong>Start Ollama</strong>. If you need to install it, follow the VANTA setup prompt or the <a href="https://docs.ollama.com/windows">official Ollama Windows guide</a>.</p></li>
      <li><h2>Choose a local model</h2><p>Download a model through Ollama and select it in VANTA. Pick a tool-capable model for Work tasks that need file access or edits.</p></li>
      <li><h2>Open a project</h2><p>Switch to Work and select a folder. Ask for a specific change, then review the proposed diff before applying it.</p></li>
    </ol>
    <Download />
  </main>;
}
