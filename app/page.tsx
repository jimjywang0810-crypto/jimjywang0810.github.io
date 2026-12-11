import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Alex Chen — Senior Design Engineer & Frontend Architect",
  description:
    "Alex Chen is a senior design engineer bridging design systems, creative engineering, and high-performance interactive interfaces.",
};

const featuredProjects = [
  {
    number: "01",
    title: "Lumina: Multi-brand Design System & Real-Time Token Analytics",
    description:
      "Unifying four fragmented product suites with a tokenized architecture and real-time telemetry bridge.",
    tags: ["React 19", "Figma Sync", "WCAG AA"],
    href: "/projects/lumina",
    className: "home-featured-project",
  },
  {
    number: "02",
    title: "Aetheria: Modern Editorial Commerce",
    description:
      "A considered commerce experience for a contemporary ceramic atelier.",
    tags: ["Next.js", "Editorial UI", "Commerce"],
    href: "/projects#aetheria",
    className: "home-project-card",
  },
  {
    number: "03",
    title: "Scribe: Collaborative Canvas & Editor",
    description:
      "A local-first workspace for teams writing and thinking together.",
    tags: ["TypeScript", "CRDTs", "WebSockets"],
    href: "/projects#scribe",
    className: "home-project-card",
  },
];

const experience = [
  {
    dates: "2022 — Present",
    role: "Senior Design Engineer",
    company: "Veloce Studio · FinTech",
    summary:
      "Leading shared design infrastructure and building accessible product experiences across four product teams.",
  },
  {
    dates: "2019 — 2022",
    role: "Frontend Engineer",
    company: "Northstar Products",
    summary:
      "Shipped responsive interfaces and partnered with design to bring a growing product suite into a coherent system.",
  },
  {
    dates: "2017 — 2019",
    role: "Product Designer & Developer",
    company: "Independent Practice",
    summary:
      "Worked end to end on digital products, from early research and prototyping through production implementation.",
  },
];

const principles = [
  {
    number: "01",
    title: "Systems should make craft easier.",
    description:
      "Good infrastructure gives teams room to make thoughtful decisions without repeating the same work.",
  },
  {
    number: "02",
    title: "Accessibility is a design input.",
    description:
      "Inclusive interaction belongs in the earliest component and workflow decisions, not a final audit.",
  },
  {
    number: "03",
    title: "Details earn trust.",
    description:
      "Clear feedback, steady performance, and careful typography make complex tools feel human.",
  },
];

export default function Home() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Alex Chen home">
          Alex Chen<span>.</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link className="active" href="/" aria-current="page">Home</Link>
          <Link href="/projects">All Projects</Link>
        </nav>
        <a className="contact-button" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </header>

      <main className="home-main">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="availability"><span aria-hidden="true" />Available for select engagements</div>
          <p className="home-kicker">Senior Design Engineer · Frontend Architect</p>
          <h1 id="home-title">Crafting digital instruments with humanistic precision.</h1>
          <p className="home-intro">
            I bridge design systems, creative engineering, and high-performance interfaces to make complex products feel clear, capable, and human.
          </p>
          <div className="home-actions">
            <a className="primary-link" href="#projects">View selected works <span aria-hidden="true">↓</span></a>
            <a className="quiet-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
          <div className="home-hero-note"><span>Based in San Francisco</span><span>Working worldwide</span></div>
        </section>

        <section className="home-section home-work" id="projects" aria-labelledby="work-title">
          <div className="home-section-heading">
            <div>
              <p className="section-label">Selected Work · 2021 — 2025</p>
              <h2 id="work-title">Featured architecture &amp; interfaces</h2>
            </div>
            <Link className="text-link" href="/projects">Explore all projects <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-project-grid">
            {featuredProjects.map((project) => (
              <article className={project.className} key={project.number}>
                <Link className="home-project-art" href={project.href} aria-label={`Open ${project.title}`}>
                  <span className="art-index">PROJECT / {project.number}</span>
                  {project.number === "01" ? (
                    <div className="lumina-art" aria-hidden="true">
                      <div className="lumina-sidebar"><i /><i /><i /><i /></div>
                      <div className="lumina-screen">
                        <div className="lumina-screen-top"><b>Token Inspector</b><span>Synced · 2 min ago</span></div>
                        <div className="lumina-colors"><i /><i /><i /><i /><i /><i /></div>
                        <div className="lumina-data"><span><b>1,420</b>Tokens</span><span><b>0.0%</b>Drift</span><span><b>99.8%</b>Accessibility</span></div>
                      </div>
                    </div>
                  ) : (
                    <div className={`abstract-art abstract-art-${project.number}`} aria-hidden="true">
                      <span>{project.number === "02" ? "A" : "S"}</span>
                      <i />
                    </div>
                  )}
                  <span className="art-open" aria-hidden="true">↗</span>
                </Link>
                <div className="home-project-copy">
                  <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <h3><Link href={project.href}>{project.title}</Link></h3>
                  <p>{project.description}</p>
                  <Link className="text-link" href={project.href}>Explore case study <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section home-about" aria-labelledby="about-title">
          <div className="home-section-heading">
            <div>
              <p className="section-label">How I Work</p>
              <h2 id="about-title">Thoughtful by nature. Practical by design.</h2>
            </div>
            <p className="section-aside">I work across the boundaries of product design and engineering, helping teams build shared foundations without losing sight of the people using them.</p>
          </div>
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-item" key={principle.number}>
                <span className="editorial-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section home-experience" aria-labelledby="experience-title">
          <div className="home-section-heading">
            <div>
              <p className="section-label">Experience</p>
              <h2 id="experience-title">A little about the path here.</h2>
            </div>
            <a className="text-link" href="mailto:alex@chen.design?subject=Alex%20Chen%20Resume">Request full resume <span aria-hidden="true">↗</span></a>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-row" key={item.role}>
                <span className="experience-dates">{item.dates}</span>
                <div><h3>{item.role}</h3><p className="experience-company">{item.company}</p></div>
                <p className="experience-summary">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-contact" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="section-label">Initiate Collaboration</p>
            <h2 id="contact-title">Let’s build something meaningful together.</h2>
            <p>Currently available for select design systems consulting and senior design engineering roles.</p>
          </div>
          <a className="contact-email" href="mailto:alex@chen.design">alex@chen.design <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div><Link className="footer-wordmark" href="/">Alex Chen<span>.</span></Link><p>© 2025 Alex Chen. Built with humanistic precision &amp; care.</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/">Resume</Link><Link href="/projects">Projects</Link>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="footer-email" href="mailto:alex@chen.design">Email Me <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </footer>
    </div>
  );
}