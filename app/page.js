"use client";

import { useEffect, useState } from "react";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Work", "work"],
  ["Contact", "contact"],
];

const tabs = {
  skills: [
    ["Frontend", "React.js, Next.js, JavaScript, TypeScript, HTML5, CSS3, Material UI"],
    ["Backend", "Core Java, Node.js, REST APIs, Liferay CMS, Express"],
    ["Frameworks", "Spring Boot, Bootstrap, Tailwind CSS"],
    ["Databases", "MySQL, DBMS concepts, SQL queries and joins"],
    ["Tools", "GitLab, GitHub, Docker, Jira, Postman, Maven"],
  ],
  experience: [
    ["React Developer", "GVienn Consultancy Pvt. Ltd. / IBM, Pune · 2026 - Present"],
    ["Full-Stack Developer", "Rego Digital Solutions Pvt. Ltd., Pune · 2023 - 2026"],
  ],
  education: [
    ["Post Graduation (MCS)", "S.P. College, Pune · 2022"],
    ["Graduation (BCS)", "Ahmednagar College · 2020"],
    ["HSC", "Samarth College, Karjat · 2017"],
    ["SSC", "V.P.V. Vidyalaya, Chinchpur Bk · 2015"],
  ],
};

const projects = [
  {
    title: "Website Development",
    description: "Responsive web applications crafted with modern React and polished user experiences.",
    image: "/work-1.png",
  },
  {
    title: "Landing Page Design",
    description: "Conversion-focused landing pages with responsive layouts and refined UI interactions.",
    image: "/work-2.png",
  },
  {
    title: "API Implementation",
    description: "Secure REST API integrations connecting React interfaces with Spring Boot and Node.js services.",
    image: "/work-3.png",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("skills");
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -32px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setStatus("Thanks! Your message is ready to send.");
    event.currentTarget.reset();
  }

  return (
    <main>
      <header className="hero" id="home">
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Ganesh Burande home">
            <img className="brand-logo" src="/code-icon.png" alt="" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
          <ul className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hero-content container">
          <div>
            <p className="eyebrow"><span /> React Developer</p>
            <h1>Hi, I&apos;m <strong>Ganesh</strong><br />Burande.</h1>
            <p className="hero-copy">I build thoughtful, high-performance digital products across the full stack.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View my work <span>↗</span></a>
              <a className="text-link" href="#contact">Let&apos;s talk <span>→</span></a>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">↓</a>
      </header>

      <section className="section about" id="about">
        <div className="container about-grid">
          <div className="portrait-wrap reveal reveal-left">
            <div className="portrait-accent" />
            <img
              src="/user.png"
              alt="Ganesh Burande"
              className="portrait"
              onError={(event) => {
                event.currentTarget.src = "/kk.jpg";
              }}
            />
            <div className="experience-badge"><strong>3+</strong><span>Years of<br />experience</span></div>
          </div>
          <div className="about-content reveal reveal-right">
            <p className="section-kicker">01 / ABOUT ME</p>
            <h2>Building products that feel <em>simple.</em></h2>
            <p className="lead">I&apos;m a full-stack developer focused on creating scalable applications and memorable digital experiences.</p>
            <p className="muted">I specialize in React, Next.js, Java, Spring Boot, and Node.js, turning complex requirements into clean, reliable, and intuitive solutions.</p>

            <div className="tabs" role="tablist" aria-label="About details">
              {Object.keys(tabs).map((tab) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={activeTab === tab ? "tab active" : "tab"}
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="tab-panel" role="tabpanel">
              {tabs[activeTab].map(([title, detail]) => (
                <div className="detail-row" key={title}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="container">
          <div className="section-heading reveal">
            <div><p className="section-kicker">02 / WHAT I DO</p><h2>My expertise.</h2></div>
          </div>
          <div className="service-grid">
            {[
              ["01", "Web Development", "Responsive, accessible, and dynamic websites built with React, Next.js, and modern backend technologies."],
              ["02", "SPA Development", "Fast, fluid single-page applications that feel natural and deliver an app-like experience."],
              ["03", "API Integration", "Reliable REST APIs and third-party integrations for secure, real-time data exchange."],
            ].map(([number, title, description]) => (
              <a className="service-card reveal" href="#contact" aria-label={`Discuss ${title}`} key={number}>
                <span className="card-number">{number}</span>
                <span className="service-icon">{number === "01" ? "⌘" : number === "02" ? "◫" : "⇄"}</span>
                <span className="service-card-title">{title}</span>
                <span className="service-card-description">{description}</span>
                <span className="service-card-action">Explore <span>↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section work" id="work">
        <div className="container">
          <div className="section-heading reveal">
            <div><p className="section-kicker">03 / SELECTED WORK</p><h2>Featured projects.</h2></div>
            <a className="text-link" href="#contact">Start a project <span>→</span></a>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <div className="project-image">
                  <img src={project.image} alt="" />
                  <span>0{index + 1}</span>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href="#contact" aria-label={`View ${project.title}`}>View project <span>↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container contact-grid">
          <div className="reveal reveal-left">
            <p className="section-kicker">04 / GET IN TOUCH</p>
            <h2>Have a project?<br /><em>Let&apos;s talk.</em></h2>
            <div className="contact-details">
              <a href="mailto:ganeshburande9117@gmail.com">ganeshburande9117@gmail.com</a>
              <a href="tel:+917756846143">+91 77568 46143</a>
            </div>
            <div className="socials">
              <a href="https://www.linkedin.com/in/ganesh-burande/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:ganeshburande9117@gmail.com">Email ↗</a>
            </div>
          </div>
          <form className="contact-form reveal reveal-right" onSubmit={handleSubmit}>
            <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
            <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell me about your project" required /></label>
            <button className="button primary" type="submit">Send message <span>↗</span></button>
            <p className="form-status" aria-live="polite">{status}</p>
          </form>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Ganesh Burande.</p>
          <a href="/my-cv.pdf" download>Download CV ↓</a>
        </div>
      </footer>
    </main>
  );
}
