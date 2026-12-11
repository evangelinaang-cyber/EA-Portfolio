import { useEffect, useState } from "react";

type ExperienceCategory = "all" | "diplomacy" | "legal" | "leadership";

const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    />
  </svg>
);

const experiences = [
  {
    role: "Programmes Team Member",
    org: "MAJU",
    period: "Nov 2026 — present",
    categories: ["leadership"],
    summary:
      "Supporting the conceptualisation and delivery of programmes that raise policy awareness among youths.",
  },
  {
    role: "Intern, International Relations Division",
    org: "Supreme Court",
    period: "May — Sep 2026",
    categories: ["diplomacy"],
    summary:
      "Drafted official correspondence and briefs for overseas engagements, built operational trackers, and carried out a stakeholder value assessment.",
  },
  {
    role: "Youth Corps Leader",
    org: "Youth Corps Leadership Programme",
    period: "Oct 2025 — Apr 2026",
    categories: ["leadership"],
    summary:
      "Co-developed volunteer initiatives empowering persons with intellectual disabilities, then recruited and managed volunteers.",
  },
  {
    role: "Intern, Access to Justice Programme Office",
    org: "Supreme Court",
    period: "Jul — Nov 2024",
    categories: ["legal", "diplomacy"],
    summary:
      "Organised judiciary-wide events including Access to Justice Day and the IBA annual conference, while creating correspondence and public engagement materials.",
  },
  {
    role: "Academic Publications Director",
    org: "Asian Law Students’ Association",
    period: "Oct 2023 — Oct 2024",
    categories: ["leadership"],
    summary:
      "Managed publication timelines, content and themes, adapting editorial strategy to the organisation’s priorities.",
  },
  {
    role: "Legal Intern",
    org: "Legal Aid Bureau, Ministry of Law",
    period: "Aug — Dec 2023",
    categories: ["legal"],
    summary:
      "Drafted affidavits, case summaries and correspondence, and explained legal procedures clearly to clients.",
  },
];

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Programming", "#project"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function App() {
  const [filter, setFilter] = useState<ExperienceCategory>("all");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("ea-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(stored ? stored === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("ea-theme", next ? "dark" : "light");
  };

  const baseUrl = import.meta.env.BASE_URL;
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Evangelina Ang, home">
          <span>EA</span>
          <strong>Evangelina Ang</strong>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <button
          aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          aria-pressed={dark}
          className="theme-toggle"
          onClick={toggleTheme}
          type="button"
        >
          <span aria-hidden="true">{dark ? "☼" : "◐"}</span>
          {dark ? "Light" : "Dark"}
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="overline reveal">International relations · Law · Policy</p>
            <h1 className="reveal reveal-delay">
              Thoughtful work for a more <em>accessible</em> world.
            </h1>
            <p className="hero-lede reveal reveal-delay-2">
              I’m Evangelina Ang, an international relations student with experience in judiciary
              diplomacy, legal aid and access to justice.
            </p>
            <div className="hero-actions reveal reveal-delay-2">
              <a className="button button-primary" href="#experience">
                Explore my experience <Arrow />
              </a>
              <a className="button button-secondary" download href={`${baseUrl}evangelina-ang-cv.pdf`}>
                Download CV
              </a>
            </div>
          </div>

          <div className="portrait-wrap reveal reveal-delay">
            <div className="portrait-frame">
              <img
                alt="Portrait of Evangelina Ang"
                height="4471"
                src={`${baseUrl}evangelina-ang.jpg`}
                width="3095"
              />
            </div>
            <div className="portrait-note">
              <span className="status-dot" />
              <p>
                Based in Singapore
                <br />
                Open to opportunities
              </p>
            </div>
            <span className="portrait-index">01 / 04</span>
          </div>

          <div className="hero-foot">
            <p>Bridging institutions and the people they serve.</p>
            <a href="#about" aria-label="Scroll to about section">
              Scroll to discover <span>↓</span>
            </a>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-label">
            <span>01</span>
            <p>Profile</p>
          </div>
          <div className="about-content">
            <p className="statement">
              I care about the point where <em>clear communication, good policy</em> and public
              service meet.
            </p>
            <div className="about-columns">
              <p>
                I’m reading BSc International Relations (Hons) with the University of London (LSE)
                at SIM, currently averaging a 2:1. Before that, I studied law and management at
                Temasek Polytechnic and interned at the Legal Aid Bureau and the Supreme Court.
              </p>
              <p>
                I’m also developing my programming skills through practical, self-directed projects.
                I’m interested in how accessible technology can make complex information easier to
                understand and use. Outside work and study, I write, cycle, play piano and violin,
                and dive.
              </p>
            </div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-label">
            <span>02</span>
            <p>Experience</p>
          </div>
          <div className="section-intro">
            <h2>
              Work across institutions,
              <br />
              communities and ideas.
            </h2>
            <p>Experience spanning diplomacy, legal access and youth leadership.</p>
          </div>

          <div className="filters" aria-label="Filter experience" role="group">
            {(["all", "diplomacy", "legal", "leadership"] as const).map((category) => (
              <button
                aria-pressed={filter === category}
                key={category}
                onClick={() => setFilter(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="experience-list">
            {experiences
              .filter((item) => filter === "all" || item.categories.includes(filter))
              .map((item, index) => (
                <article className="experience-row" key={`${item.role}-${item.org}`}>
                  <p className="row-number">{String(index + 1).padStart(2, "0")}</p>
                  <div className="role-title">
                    <h3>{item.role}</h3>
                    <p>{item.org}</p>
                  </div>
                  <p className="role-summary">{item.summary}</p>
                  <p className="role-period">{item.period}</p>
                </article>
              ))}
          </div>
        </section>

        <section className="project section-pad" id="project">
          <div className="section-label section-label-light">
            <span>03</span>
            <p>Programming & projects</p>
          </div>
          <div className="project-grid">
            <div className="project-copy">
              <p className="project-kicker">Python · Telegram · 2026</p>
              <h2>InformedEvan</h2>
              <p className="project-subtitle">A calmer way to follow the world.</p>
              <p className="project-description">
                A Telegram bot I built while developing my Python skills. With AI as a coding
                collaborator, I translated an everyday problem into a working product: a bot that
                condenses the day’s news into a short digest for people who want to follow
                international affairs without the information overload.
              </p>
              <ul className="project-tasks" aria-label="Programming work on InformedEvan">
                <li>Designed the bot’s content flow and user experience</li>
                <li>Used Python to structure and deliver concise news digests</li>
                <li>Tested, debugged and refined the output through iteration</li>
              </ul>
              <a
                className="project-link"
                href="https://t.me/SmartEvan_Bot"
                rel="noreferrer"
                target="_blank"
              >
                Try the bot on Telegram <Arrow />
              </a>
            </div>
            <div className="bot-visual" aria-label="Illustration of the InformedEvan Telegram bot">
              <div className="news-orbit orbit-a">
                <span>Asia</span>
                <span>Policy</span>
                <span>World</span>
              </div>
              <div className="news-orbit orbit-b" />
              <div className="phone-card">
                <div className="phone-head">
                  <span className="bot-avatar">IE</span>
                  <div>
                    <strong>InformedEvan</strong>
                    <small>bot</small>
                  </div>
                  <span className="phone-menu">•••</span>
                </div>
                <div className="message">
                  <span>DAILY BRIEF · 8:00 AM</span>
                  <strong>Your world in five minutes.</strong>
                  <p>Today’s key developments in international affairs, made concise.</p>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
          <div className="programming-profile">
            <div>
              <p className="project-kicker">Technical profile</p>
              <h3>Learning by building.</h3>
              <p className="programming-intro">
                My programming practice is project-led. I start with a useful problem, break it into
                smaller parts, and learn the tools needed to build and improve a working solution.
              </p>
            </div>
            <div className="technical-cards">
              <article>
                <span>01</span>
                <h4>Python foundations</h4>
                <p>
                  Building confidence with program logic, data handling and debugging through small,
                  purposeful applications.
                </p>
              </article>
              <article>
                <span>02</span>
                <h4>Automation & bots</h4>
                <p>
                  Exploring how software can collect, condense and deliver information in a more
                  useful format.
                </p>
              </article>
              <article>
                <span>03</span>
                <h4>Web & GitHub</h4>
                <p>
                  Maintaining and publishing my portfolio while learning web fundamentals, version
                  control and iterative development.
                </p>
              </article>
              <article>
                <span>04</span>
                <h4>AI-assisted development</h4>
                <p>
                  Using AI to explore approaches and accelerate learning while reviewing, testing
                  and refining the result.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="education section-pad" id="education">
          <div className="section-label">
            <span>04</span>
            <p>Education</p>
          </div>
          <div className="education-content">
            <h2>
              Learning in the classroom.
              <br />
              <em>Applying it beyond.</em>
            </h2>
            <div className="education-list">
              <article>
                <p className="edu-year">2025 — present</p>
                <div>
                  <h3>BSc International Relations (Hons)</h3>
                  <p className="edu-place">University of London (LSE) at SIM</p>
                  <p>
                    Model United Nations, International Affairs Society and Student Ambassador for
                    the UOL global podcast. Recipient of the SIM WILL Award.
                  </p>
                </div>
              </article>
              <article>
                <p className="edu-year">2021 — 2024</p>
                <div>
                  <h3>Diploma in Law and Management</h3>
                  <p className="edu-place">Temasek Polytechnic</p>
                  <p>
                    Law Interest Group and Business Studies Group subcommittee member. Recipient of
                    the EAGLES Award.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-label">
            <span>+</span>
            <p>Skills & interests</p>
          </div>
          <div className="skills-grid">
            <div>
              <h3>Working skills</h3>
              <p>
                Project management · Research · Data analysis · Proposal and policy drafting ·
                Microsoft Office · Canva
              </p>
            </div>
            <div>
              <h3>Technical practice</h3>
              <p>Python · Telegram bots · HTML & CSS · Git & GitHub · AI-assisted development</p>
            </div>
            <div>
              <h3>Languages</h3>
              <p>
                English · Chinese · French <span>(beginner)</span>
              </p>
            </div>
            <div>
              <h3>Community</h3>
              <p>
                Youth Corps · SCCA · MINDS · Causes for Animals Singapore · Siglap South Youth
                Network
              </p>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <p className="contact-kicker">Let’s connect</p>
          <h2>
            Interested in policy, justice
            <br />
            or building something <em>useful?</em>
          </h2>
          <div className="contact-bottom">
            <p>I’m always glad to meet thoughtful people and hear about meaningful work.</p>
            <div className="contact-actions">
              <a className="button contact-button" href="mailto:evangelina.ang@gmail.com">
                Email me <Arrow />
              </a>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/evangelina-ang-203b75276"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          <span>EA</span>
          <strong>Evangelina Ang</strong>
        </a>
        <p>International relations · Law · Access to justice</p>
        <p>© {new Date().getFullYear()} Evangelina Ang</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
