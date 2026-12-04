"use client";

import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowDown, ArrowRight, FileImage, FileSpreadsheet, FileText,
  Files, FileUp, Menu, Presentation, ShieldCheck, X
} from "lucide-react";

const tools = [
  { title: "PDF to Word", detail: "Make PDFs editable", icon: FileText, href: "/tools/pdf-to-word" },
  { title: "Word to PDF", detail: "Share documents easily", icon: Files, href: "/tools/word-to-pdf" },
  { title: "JPG to PDF", detail: "Turn images into PDFs", icon: FileImage, href: "/tools/jpg-to-pdf" },
  { title: "Excel to PDF", detail: "Export spreadsheets", icon: FileSpreadsheet, href: "/tools/excel-to-pdf" },
  { title: "PowerPoint to PDF", detail: "Make slides portable", icon: Presentation, href: "/tools/ppt-to-pdf" },
  { title: "Merge PDF", detail: "Combine multiple files", icon: Files, href: "/tools/merge-pdf" },
  { title: "Compress PDF", detail: "Reduce file size", icon: FileText, href: "/tools/compress-pdf" },
  { title: "Split PDF", detail: "Separate PDF pages", icon: FileUp, href: "/tools/split-pdf" },
];

const formats = ["PDF", "DOCX", "JPG", "PNG", "XLSX", "PPTX"];

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function HomePage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState("PDF");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  function acceptFile(candidate?: File) {
    if (!candidate) return;
    setError("");
    if (candidate.size > 25 * 1024 * 1024) {
      setFile(null);
      setError("This starter currently accepts files up to 25 MB.");
      return;
    }
    setFile(candidate);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  }

  function startConversion() {
    if (!file) return;
    // Conversion is intentionally not faked. The next build step wires this action
    // to a real browser-side converter or a protected server conversion API.
    setError("The upload interface is ready. Next, we’ll connect the real conversion engine for this file type.");
  }

  return (
    <main className="site-shell">
      <header className="container nav">
        <a className="brand" href="/" aria-label="Forma home">
          <span className="brand-mark"><Files size={18} strokeWidth={2.2} /></span>
          forma
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#tools">All tools</a>
          <a href="#how-it-works">How it works</a>
          <a href="#privacy">Privacy</a>
        </nav>
        <a className="nav-cta" href="#upload">Convert a file <ArrowRight size={14} /></a>
        <a className="mobile-menu" href="#tools" aria-label="Browse tools"><Menu size={21}/></a>
      </header>

      <section className="container hero">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
          <div className="eyebrow"><span className="eyebrow-dot" /> A CALMER WAY TO WORK WITH FILES</div>
          <h1>Your files, <span>in the right format.</span></h1>
          <p className="hero-copy">
            Convert documents, images and more without the complicated steps.
            One simple place for all your everyday file tasks.
          </p>
        </motion.div>

        <motion.div
          id="upload"
          className="upload-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6, delay: .12 }}
        >
          <div
            className={`dropzone ${dragging ? "dragging" : ""}`}
            onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <div className="upload-icon"><FileUp size={25} /></div>
            <h2>Drop your file here</h2>
            <p>or choose a file from your device</p>
            <button className="primary-btn" onClick={() => inputRef.current?.click()}>
              Choose file <ArrowDown size={14} />
            </button>
            <span className="file-note">Up to 25 MB · PDF, DOCX, XLSX, PPTX, JPG, PNG</span>
            <input
              ref={inputRef}
              className="hidden-input"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
              onChange={(event) => acceptFile(event.target.files?.[0])}
            />
          </div>

          {file && (
            <div className="file-row">
              <div className="file-symbol"><FileText size={19}/></div>
              <div className="file-meta">
                <strong>{file.name}</strong>
                <small>{formatSize(file.size)} · Ready to configure</small>
              </div>
              <button className="remove-file" onClick={() => { setFile(null); setError(""); }} aria-label="Remove file"><X size={17}/></button>
            </div>
          )}

          <div className="format-row">
            <label htmlFor="format">Convert to</label>
            <select id="format" className="format-select" value={format} onChange={(event) => setFormat(event.target.value)}>
              {formats.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          {error && <p className="upload-error" role="status">{error}</p>}
          <button className="primary-btn upload-submit" disabled={!file} onClick={startConversion}>
            Continue <ArrowRight size={14}/>
          </button>
        </motion.div>
      </section>

      <section className="container popular" id="tools">
        <div className="section-kicker">THE EVERYDAY ESSENTIALS</div>
        <h2 className="section-title">What would you like to do?</h2>
        <p className="section-subtitle">A few useful tools to get you started. More ways to work with files are on the way.</p>
        <div className="tool-grid">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.a
                key={tool.title}
                href={tool.href}
                className="tool-card"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .35, delay: index * .035 }}
              >
                <span className="tool-icon"><Icon size={18}/></span>
                <span><strong>{tool.title}</strong><small>{tool.detail}</small></span>
                <ArrowRight className="arrow" size={14}/>
              </motion.a>
            );
          })}
        </div>
      </section>

      <section className="how" id="how-it-works">
        <div className="container">
          <div className="center">
            <div className="section-kicker">NO LEARNING CURVE</div>
            <h2 className="section-title">Three steps. That’s it.</h2>
            <p className="section-subtitle">A straightforward workflow from start to finish.</p>
          </div>
          <div className="steps">
            <article className="step">
              <span className="step-number">01</span>
              <h3>Choose your file</h3>
              <p>Drop a file into the upload area or browse your device. You stay in control of what you select.</p>
            </article>
            <article className="step">
              <span className="step-number">02</span>
              <h3>Choose a format</h3>
              <p>Select the output you need. We’ll make the conversion process clear and easy to follow.</p>
            </article>
            <article className="step">
              <span className="step-number">03</span>
              <h3>Download and go</h3>
              <p>Get your converted file and get back to what you were doing. No unnecessary steps.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="container privacy" id="privacy">
        <div className="privacy-panel">
          <div>
            <div className="section-kicker">YOUR FILES MATTER</div>
            <h2>Thoughtful tools. A more thoughtful approach to privacy.</h2>
            <p>We’re building Forma with file safety in mind: clear limits, secure processing and automatic cleanup for files handled by our conversion servers. The exact handling details will be published before launch.</p>
          </div>
          <div className="privacy-icon"><ShieldCheck size={34}/></div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="/"><span className="brand-mark"><Files size={17}/></span>forma</a>
          <small>© {new Date().getFullYear()} Forma. Made to make file work simpler.</small>
          <div className="footer-links">
            <a href="#tools">Tools</a><a href="#privacy">Privacy</a><a href="mailto:hello@example.com">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
