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
          Jim Wang<span>.</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link className="active" href="/" aria-current="page">首頁</Link>
          <Link href="/projects">所有專案</Link>
        </nav>
        <a className="contact-button" href="#contact">聯繫我們 <span aria-hidden="true">↗</span></a>
      </header>

      <main className="home-main">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="availability"><span aria-hidden="true" />接受特定邀約</div>
          <p className="home-kicker">資深設計工程師 · 前端架構師</p>
          <h1 id="home-title">以人文精神的精準度，打造數位樂器。</h1>
          <p className="home-intro">
            我結合設計系統、創意工程與高效能介面，讓複雜的產品變得清晰易懂、功能強大且充滿人性。
          </p>
          <div className="home-actions">
            <a className="primary-link" href="#projects">查看精選作品 <span aria-hidden="true">↓</span></a>
            <a className="quiet-link" href="#contact">聯絡我們 <span aria-hidden="true">↗</span></a>
          </div>
          <div className="home-hero-note"><span>位於中華民國</span><span>在全球各地工作</span></div>
        </section>

        <section className="home-section home-work" id="projects" aria-labelledby="work-title">
          <div className="home-section-heading">
            <div>
              <p className="section-label">精選作品 · 2021 — 2025</p>
              <h2 id="work-title">精選架構與介面</h2>
            </div>
            <Link className="text-link" href="/projects">探索所有專案 <span aria-hidden="true">↗</span></Link>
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
              <p className="section-label">我的工作方式</p>
              <h2 id="about-title">天性體貼，設計務實。</h2>
            </div>
            <p className="section-aside">我的工作橫跨產品設計與工程領域，協助團隊建立共同基礎，同時不忘關注實際的使用者。</p>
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
              <p className="section-label">經驗</p>
              <h2 id="experience-title">談談這段歷程。</h2>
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
            <p className="section-label">啟動合作</p>
            <h2 id="contact-title">讓我們一起打造有意義的事物。</h2>
            <p>目前可承接特定設計系統（Design Systems）的顧問工作，或擔任資深設計工程職務。</p>
          </div>
          <a className="contact-email" href="mailto:alex@chen.design">jimjywang0810@gmail.com <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div><Link className="footer-wordmark" href="/">Jim Wang<span>.</span></Link><p>© 2025 Jim Wang.以充滿人文精神的精確與細膩打造。</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/">回首頁</Link><Link href="/projects">專案</Link>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="footer-email" href="mailto:alex@chen.design">Email Me <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </footer>
    </div>
  );
}