"use client";

import { useState } from "react";
import Link from "next/link";

type Category = "frontend" | "fullstack" | "systems";
type Filter = "all" | Category;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "frontend", label: "Front-End" },
  { id: "fullstack", label: "Full Stack" },
  { id: "systems", label: "UI/UX & Systems" },
];

const projects: {
  number: string;
  title: string;
  categories: Category[];
  categoryLabels: string[];
  description?: string;
  tags: string[];
  metric?: string;
  preview: "lumina" | "aetheria" | "scribe" | "kroma" | "pulse" | "atelier";
  primaryAction: string;
  secondaryAction?: string;
}[] = [
  {
    number: "01",
    title: "Lumina Design System & Analytics",
    categories: ["systems", "frontend"],
    categoryLabels: ["UI/UX & Systems", "Front-End"],
    tags: ["React", "TypeScript", "Tailwind CSS", "Web Telemetry"],
    metric: "Tokens: 1,420 dynamic nodes",
    preview: "lumina",
    primaryAction: "Live Case Study",
    secondaryAction: "GitHub",
  },
  {
    number: "02",
    title: "Aetheria Commerce Engine",
    categories: ["fullstack"],
    categoryLabels: ["Full Stack"],
    tags: ["Next.js", "GraphQL", "Stripe API", "Cloudflare Edge"],
    preview: "aetheria",
    primaryAction: "Live Demo",
  },
  {
    number: "03",
    title: "Scribe: Real-Time Collaborative Canvas & Editor",
    categories: ["frontend", "systems"],
    categoryLabels: ["Front-End", "UI/UX & Systems"],
    description:
      "Offline-first multiplayer rich-text and diagramming canvas leveraging CRDTs and WebSockets with zero-latency optimistic updates.",
    tags: ["TypeScript", "WebSockets", "CRDT", "Canvas API", "Tailwind CSS"],
    metric: "Adopted by 50k+ daily writers · 99.99% sync consistency",
    preview: "scribe",
    primaryAction: "Live Demo",
    secondaryAction: "GitHub",
  },
  {
    number: "04",
    title: "Kroma: Generative Brand Token Engine & CLI",
    categories: ["fullstack"],
    categoryLabels: ["Full Stack"],
    description:
      "Automated design token translation engine converting Figma variables into platform-native iOS, Android, and Web tokens with automated pull requests.",
    tags: ["Node.js", "Rust (Wasm)", "Figma REST API", "GitHub Actions"],
    metric: "−70% Token Hand-off Friction · 18 Design Teams",
    preview: "kroma",
    primaryAction: "Live Demo",
    secondaryAction: "GitHub",
  },
  {
    number: "05",
    title: "Pulse: High-Frequency Web Vitals Observability Suite",
    categories: ["frontend"],
    categoryLabels: ["Front-End"],
    description:
      "Lightweight, privacy-first client telemetry SDK visualizing real-user Core Web Vitals with anomaly detection and automated performance budgets.",
    tags: ["Next.js", "Web Vitals", "ClickHouse", "Apache ECharts"],
    metric: "+42% LCP Improvement · Real-time anomaly alerts",
    preview: "pulse",
    primaryAction: "Live Case Study",
    secondaryAction: "GitHub",
  },
  {
    number: "06",
    title: "Atelier: Minimalist Editorial Publishing Platform",
    categories: ["systems"],
    categoryLabels: ["UI/UX & Systems"],
    description:
      "Substack-meets-Medium headless editorial system built for architectural publications, featuring modular typography scaling and serene reading modes.",
    tags: ["React", "MDX", "Edge Middleware", "Cloudflare Workers"],
    metric: "3.2× Average Reading Duration · WCAG AAA accessible",
    preview: "atelier",
    primaryAction: "Live Demo",
    secondaryAction: "GitHub",
  },
];

function ProjectPreview({ kind }: { kind: (typeof projects)[number]["preview"] }) {
  if (kind === "kroma") {
    return (
      <div className="preview preview-terminal" aria-label="Kroma token generation terminal preview">
        <div className="terminal-window">
          <div className="terminal-topline"><span>kroma-engine v2.4.1 (wasm)</span><b>✓ transformed 342 vars</b></div>
          <div className="terminal-lines">
            <span>➜ target ios: <i>Color+Theme.swift [generated]</i></span>
            <span>➜ target android: <i>ThemeColors.kt [generated]</i></span>
            <span>➜ target web: <i>tokens.tailwind.js [generated]</i></span>
          </div>
          <div className="terminal-success">● PR #142 opened via GitHub Bot</div>
        </div>
        <span className="preview-badge dark-badge">◷ Build time: 1.4s</span>
      </div>
    );
  }

  if (kind === "pulse") {
    return (
      <div className="preview preview-pulse" aria-label="Core Web Vitals dashboard preview">
        <div className="pulse-dashboard">
          <div className="pulse-heading"><strong>75th Percentile Core Web Vitals</strong><span>Sampling: 100% RUM</span></div>
          <div className="vital-grid">
            <div><small>LCP</small><strong>1.12s</strong></div>
            <div><small>INP</small><strong>38ms</strong></div>
            <div><small>CLS</small><strong>0.004</strong></div>
          </div>
          <div className="pulse-foot"><span>Anomaly Detection: Passive</span><strong>Budget Pass 100%</strong></div>
        </div>
        <span className="preview-badge">◈ Bundle size: 1.8KB gzipped</span>
      </div>
    );
  }

  if (kind === "atelier") {
    return (
      <div className="preview preview-atelier" aria-label="Atelier editorial page preview">
        <div className="atelier-page">
          <div className="atelier-heading"><strong>Tectonic Forms &amp; Light</strong><span>ESSAYS</span></div>
          <div className="atelier-lines"><i /><i /><i /></div>
          <div className="atelier-foot"><span>▤ 6 min read</span><strong>Adaptive Line-Height</strong></div>
        </div>
        <span className="preview-badge dark-badge">ϟ 0.4s First Contentful Paint</span>
      </div>
    );
  }

  const placeholderCopy = {
    lumina: "LUMINA / SYSTEM OVERVIEW",
    aetheria: "AETHERIA / COMMERCE",
    scribe: "SCRIBE / LIVE CANVAS",
  }[kind];
  const badge = {
    lumina: "◉ Tokens: 1,420 dynamic nodes",
    aetheria: "◷ 0.8s TTI",
    scribe: "↻ Latency: <12ms sync",
  }[kind];

  return (
    <div className={`preview preview-placeholder preview-${kind}`} aria-label={`${placeholderCopy} project preview`}>
      <span className="preview-title">{placeholderCopy}</span>
      <span className={`preview-badge ${kind !== "lumina" ? "dark-badge" : ""}`}>{badge}</span>
    </div>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const selectedCategory = activeFilter === "all" ? null : activeFilter;
  const visibleProjects = selectedCategory
    ? projects.filter((project) => project.categories.includes(selectedCategory))
    : projects;

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">Wang Jun Yong<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link className="active" href="/projects" aria-current="page">All Projects</Link>
        </nav>
        <a className="contact-button" href="mailto:wangjunyong@example.com">Contact <span aria-hidden="true">↗</span></a>
      </header>

      <main className="projects-main" id="projects">
        <div className="page-intro">
          <Link className="back-link" href="/">← <span>Return to Home &amp; Resume</span></Link>
          <div className="eyebrow"><span />Project Index / 2021 – 2025</div>
          <h1>Selected Works &amp; Case Studies</h1>
        </div>

        <div className="filter-row">
          <div className="filter-list" role="group" aria-label="Filter projects by discipline">
            {filters.map((filter) => {
              const category = filter.id === "all" ? null : filter.id;
              const count = category === null
                ? projects.length
                : projects.filter((project) => project.categories.includes(category)).length;
              return (
                <button
                  className={`filter-button ${activeFilter === filter.id ? "selected" : ""}`}
                  key={filter.id}
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}<span>{count}</span>
                </button>
              );
            })}
          </div>
          <div className="production-status"><span />All 6 architectures verified in production</div>
        </div>

        <section className="project-grid" aria-label="Selected projects">
          {visibleProjects.map((project) => (
            <article
              className={`project-card project-${project.number}`}
              id={`project-${project.number}`}
              key={project.number}
            >
              <div className="project-content">
                <div className="project-topline">
                  <span className="project-number">PROJECT // {project.number}</span>
                  <div className="project-categories">
                    {project.categoryLabels.map((label) => <span key={label}>{label}</span>)}
                  </div>
                </div>
                <h2>{project.title}</h2>
                {project.description && <p className="project-description">{project.description}</p>}
                <ProjectPreview kind={project.preview} />
                {project.metric && <div className="project-metric"><span aria-hidden="true">↗</span>{project.metric}</div>}
              </div>
              <div className="project-bottom">
                <div className="tech-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-actions">
                  {project.number === "01" ? (
                    <Link href="/projects/lumina">{project.primaryAction} <span aria-hidden="true">↗</span></Link>
                  ) : (
                    <a href={`#project-${project.number}`}>{project.primaryAction} <span aria-hidden="true">↗</span></a>
                  )}
                  {project.secondaryAction && <><span className="action-divider">/</span><a className="secondary-action" href="https://github.com" target="_blank" rel="noreferrer">{project.secondaryAction} <span aria-hidden="true">⌘</span></a></>}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="footer-inner">
          <div><Link className="footer-wordmark" href="/">Wang Jun Yong<span>.</span></Link><p>© 2025 Wang Jun Yong. Built with humanistic precision &amp; care.</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/">Resume</Link>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="footer-email" href="mailto:wangjunyong@example.com">Email Me <span aria-hidden="true">✉</span></a>
          </nav>
        </div>
      </footer>
    </div>
  );
}