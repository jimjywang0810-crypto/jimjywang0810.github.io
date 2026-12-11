import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lumina Design System Case Study — Alex Chen",
  description:
    "How a shared token engine and accessible component system unified four FinTech product suites.",
};

const meta = [
  { label: "Role", value: "Lead Front-End Architect & UI Designer" },
  { label: "Timeline", value: "6 Months · Q1–Q2 2024" },
  { label: "Client / Org", value: "Veloce Studio · FinTech Division" },
  { label: "Deliverables", value: "Token Engine, Component Library, Figma Bridge" },
];

const problems = [
  {
    title: "45-Day Delivery Lag",
    description:
      "Average time between finalized UI approval in Figma and QA sign-off, largely due to manual CSS translation.",
  },
  {
    title: "14 Fragmented Button Implementations",
    description:
      "Four repositories had competing button variations with inconsistent touch targets, states, and accessibility roles.",
  },
  {
    title: "Substantial Cognitive Overhead",
    description:
      "Engineers spent roughly 24% of sprint hours writing redundant bespoke CSS instead of shipping product work.",
  },
];

const architecture = [
  {
    index: "01 / Pipeline",
    title: "Multi-Tier Token Engine",
    description:
      "An automated sync pipeline binds Figma variables to validated code artifacts. Token changes open pull requests for Tailwind, SCSS, and native platform assets.",
    tools: "Figma REST API → Style Dictionary → NPM",
  },
  {
    index: "02 / Primitives",
    title: "Zero-Runtime Component Library",
    description:
      "Accessible headless primitives are wrapped in shared design tokens. Compound variants keep the API typed while avoiding unnecessary runtime styling.",
    tools: "Radix Primitives + Class Variance Authority",
  },
  {
    index: "03 / Governance",
    title: "Telemetry & Drift CI",
    description:
      "Automated checks scan pull requests for hard-coded colors, arbitrary spacing, and untracked elements before they can drift into production.",
    tools: "AST Linters + Automated Drift Reporting",
  },
];

const impact = [
  {
    value: "+38%",
    title: "Team Feature Velocity",
    description:
      "Measured across 12 sprints after adoption as teams spent less time rebuilding common views.",
  },
  {
    value: "−42%",
    title: "Front-End Bundle Size",
    description:
      "Removing duplicate CSS and using zero-runtime token classes reduced critical asset payload.",
  },
  {
    value: "100%",
    title: "WCAG 2.1 AA Certified",
    description:
      "Token pairs and shared primitives met contrast requirements and keyboard focus standards.",
  },
  {
    value: "95%",
    title: "Adoption in 90 Days",
    description:
      "All four core product repositories migrated ahead of the two-quarter target.",
  },
];

export default function LuminaCaseStudy() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Alex Chen home">Alex Chen<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link className="active" href="/projects" aria-current="page">All Projects</Link>
        </nav>
        <a className="contact-button" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </header>

      <main className="detail-main">
        <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/projects">← Back to All Projects</Link>
          <div><Link href="/">Home</Link><span> / </span><Link href="/projects">All Projects</Link><span> / Lumina</span></div>
        </nav>

        <section className="detail-hero" aria-labelledby="case-title">
          <div className="detail-categories">
            <span>UI/UX &amp; Design Systems</span>
            <span>Enterprise Front-End</span>
            <span className="deployed"><i aria-hidden="true" />Production Deployed</span>
          </div>
          <h1 id="case-title">Lumina: Multi-brand Design System &amp; Real-Time Token Analytics</h1>
          <p className="detail-lede">
            Unifying four fragmented product suites into a single tokenized architecture, accelerating cross-functional feature velocity by 38% while guaranteeing strict WCAG AA parity.
          </p>
          <div className="detail-meta">
            {meta.map((item) => <div key={item.label}><span>{item.label}</span><p>{item.value}</p></div>)}
          </div>
          <div className="detail-actions">
            <a href="#demo">Live System Demo <span aria-hidden="true">↗</span></a>
            <a href="#source">View Source Code <span aria-hidden="true">⌘</span></a>
          </div>
        </section>

        <section className="detail-showcase" id="demo" aria-label="Lumina token inspector preview">
          <div className="showcase-window">
            <aside className="showcase-sidebar">
              <p className="showcase-brand">Lumina<span>.</span></p>
              <i /><i /><i /><i />
            </aside>
            <div className="showcase-content">
              <header><b>Token Inspector</b><span>Synced · 2 min ago</span></header>
              <div className="showcase-swatches"><i /><i /><i /><i /><i /><i /></div>
              <div className="showcase-metrics">
                <div><b>1,420</b>Design Tokens</div>
                <div><b>0.0%</b>Drift Variance</div>
                <div><b>99.8%</b>Accessibility</div>
              </div>
            </div>
          </div>
          <div className="showcase-caption"><span>Figure 1.0: Atomic color scales synced across Web, iOS, and Figma.</span><span>Interactive Component Sandbox</span></div>
        </section>

        <section className="detail-section challenge-grid" aria-labelledby="challenge-title">
          <div className="challenge-copy">
            <p className="section-label">Context &amp; Background</p>
            <h2 id="challenge-title">The friction of hyper-growth: four autonomous teams building four disconnected design languages.</h2>
            <p>
              By early 2024, Veloce Studio had expanded its FinTech umbrella into four separate product suites: Merchant Billing, Capital Lending, Consumer Checkout, and Risk Analytics. Each product was maintained by isolated teams with disconnected implementations.
            </p>
            <p>
              Designers iterated in unlinked Figma libraries while engineers created local component overrides. Form controls drifted, accessibility audits routinely failed, and a global theme change took weeks of manual coordination.
            </p>
          </div>
          <div className="problem-list">
            {problems.map((problem) => <article className="problem-item" key={problem.title}><h3>{problem.title}</h3><p>{problem.description}</p></article>)}
          </div>
        </section>

        <section className="detail-section" aria-labelledby="architecture-title">
          <div className="detail-section-heading architecture-intro">
            <p className="section-label">System Architecture</p>
            <h2 id="architecture-title">Three pillars of an uncompromising design infrastructure.</h2>
            <p>Engineered to eliminate drift at the root by binding design variables directly to validated code artifacts.</p>
          </div>
          <div className="architecture-grid">
            {architecture.map((item) => <article className="architecture-card" key={item.index}>
              <div><span className="architecture-index">{item.index}</span><h3>{item.title}</h3><p>{item.description}</p></div>
              <footer>{item.tools}</footer>
            </article>)}
          </div>
          <div className="token-code" id="source" aria-label="Example design token schema">
            <pre><code>{'{\n'}  <span className="code-key">&quot;color&quot;</span>{': {\n'}    <span className="code-key">&quot;brand&quot;</span>{': {\n'}      <span className="code-key">&quot;terracotta&quot;</span>{': {\n'}        <span className="code-key">&quot;value&quot;</span>{': '}<span className="code-value">&quot;#C86D51&quot;</span>{',\n'}        <span className="code-key">&quot;type&quot;</span>{': '}<span className="code-value">&quot;color&quot;</span>{',\n'}        <span className="code-key">&quot;description&quot;</span>{': '}<span className="code-value">&quot;Humanistic anchor for interactive elements&quot;</span>{'\n      }\n    }\n  }\n}'}</code></pre>
          </div>
        </section>

        <section className="detail-section" aria-labelledby="impact-title">
          <div className="detail-section-heading">
            <p className="section-label">Measurable Impact</p>
            <h2 id="impact-title">Substantiated metrics over aesthetic intuition.</h2>
          </div>
          <div className="impact-grid">
            {impact.map((item) => <article className="impact-card" key={item.title}><strong>{item.value}</strong><h3>{item.title}</h3><p>{item.description}</p></article>)}
          </div>
        </section>

        <section className="detail-section" aria-label="Client testimonial">
          <figure className="testimonial">
            <blockquote>“Alex didn’t just hand us a stylish component library. He designed an engineering ecosystem that bridges the language gap between visual designers and distributed platform teams. Lumina is the most stable infrastructure project we delivered this fiscal year.”</blockquote>
            <figcaption><strong>Marcus Vance</strong>VP of Engineering, Veloce Studio</figcaption>
          </figure>
        </section>

        <section className="detail-section" aria-label="Next project">
          <Link className="detail-next" href="/projects">
            <div><span>Next Case Study</span><strong>Aetheria Commerce Engine</strong></div>
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="home-contact" id="contact" aria-labelledby="contact-title">
          <div><p className="section-label">Initiate Collaboration</p><h2 id="contact-title">Let’s build something meaningful together.</h2><p>Currently available for select design systems consulting and senior design engineering roles.</p></div>
          <a className="contact-email" href="mailto:alex@chenstudio.design">alex@chenstudio.design <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div><Link className="footer-wordmark" href="/">Alex Chen<span>.</span></Link><p>© 2025 Alex Chen. Built with humanistic precision &amp; care.</p></div>
          <nav aria-label="Footer navigation"><Link href="/">Resume</Link><Link href="/projects">All Projects</Link><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a><a className="footer-email" href="mailto:alex@chenstudio.design">Email Me <span aria-hidden="true">↗</span></a></nav>
        </div>
      </footer>
    </div>
  );
}