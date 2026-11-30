"use client";

import { motion } from "framer-motion";
import ContactForm from "./components/ContactForm";

const projects = [
  {
    number: "01",
    type: "GENERATIVE AI · RAG",
    title: "Saiko",
    description:
      "An AI recruitment workspace that retrieves relevant candidate context before generating ranked matches and practical summaries for recruiters.",
    stack: ["Python", "LangChain", "RAG", "Vector DB", "Streamlit"],
    href: "https://github.com/Parker023/Saiko",
    tone: "mint",
  },
  {
    number: "02",
    type: "FULL STACK · CLOUD",
    title: "NullCanvas",
    description:
      "A publishing platform built around a clear content lifecycle, structured rich text, and a cloud asset pipeline.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "React", "AWS S3"],
    href: "https://github.com/Parker023/nullcanvas",
    tone: "blue",
  },
  {
    number: "03",
    type: "DISTRIBUTED SYSTEMS",
    title: "Patient Management Platform",
    description:
      "A distributed platform with six plus services, resilient gRPC communication, cache-first reads, and centralized secure traffic controls.",
    stack: ["Spring Boot", "gRPC", "Redis", "Kafka", "Resilience4j"],
    href: "https://github.com/Parker023/patient-management",
    tone: "violet",
  },
  {
    number: "04",
    type: "STORAGE · SYSTEM DESIGN",
    title: "Mini-S3 Object Storage",
    description:
      "A high availability object store split into auth, bucket, and file services, with compensating cleanup to keep storage and metadata consistent.",
    stack: ["Java 21", "Spring Security", "Docker", "PostgreSQL"],
    href: "https://github.com/Parker023/miniS3",
    tone: "amber",
  },
];

const skillGroups = [
  { title: "Backend engineering", skills: ["Java 21", "Spring Boot", "Spring Cloud", "Spring Security", "Python"] },
  { title: "Distributed systems", skills: ["Kafka", "AWS SQS", "gRPC", "Redis", "Microservices"] },
  { title: "Data & cloud", skills: ["PostgreSQL", "Amazon RDS", "AWS S3", "ECS", "Docker"] },
  { title: "AI & quality", skills: ["LLMs", "RAG", "LangChain", "JUnit 5", "Mockito"] },
];

const experiences = [
  {
    role: "Senior Engineer",
    date: "May 2026 — Present",
    company: "Altimetrik · Client: Blackhawk",
    detail: "Gift card payment systems, ISO 8583 transaction flows, load analysis, Redis migration",
  },
  {
    role: "Software Engineer",
    date: "Mar 2024 — May 2026",
    company: "Clarivate",
    detail: "Java 21 modernization, high throughput services, Kafka and AWS SQS",
  },
  {
    role: "Associate Software Engineer",
    date: "May 2022 — Mar 2024",
    company: "Clarivate",
    detail: "Content tracking systems, high volume XML processing, concurrent workloads",
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shanmukha-anirudh-a15674193/" },
  { label: "GitHub", href: "https://github.com/Parker023" },
  { label: "LeetCode", href: "https://leetcode.com/u/parker2399/" },
];

const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="portfolio">
      <section className="hero content-width" id="home">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial="hidden" animate="visible" variants={rise} transition={{ duration: 0.45 }}>
            <span className="eyebrow-line" /> BACKEND ENGINEERING · SYSTEMS THINKING
          </motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={rise} transition={{ duration: 0.55, delay: 0.06 }}>
            Making complex<br />systems feel <em>simple.</em>
          </motion.h1>
          <motion.p className="hero-intro" initial="hidden" animate="visible" variants={rise} transition={{ duration: 0.55, delay: 0.12 }}>
            I’m Shanmukha Anirudh, a software engineer who builds dependable backend systems, untangles performance bottlenecks, and turns thoughtful architecture into products people can trust.
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={rise} transition={{ duration: 0.55, delay: 0.18 }}>
            <a className="button button-primary" href="#projects">Explore selected work <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="/shanmukha_Anirudh.pdf" download>Download resume <span aria-hidden="true">↓</span></a>
          </motion.div>
          <div className="hero-meta"><span>BASED IN BENGALURU, INDIA</span><span>4.5+ YEARS BUILDING SOFTWARE</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract architecture diagram showing connected backend services">
          <div className="art-glow" />
          <div className="art-label label-top"><span className="pulse-dot" /> SYSTEMS / IN MOTION</div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="node node-api">API<span>gateway</span></div><div className="node node-queue">EVENT<span>stream</span></div>
          <div className="node node-cache">CACHE<span>redis</span></div><div className="node node-data">DATA<span>services</span></div>
          <div className="core"><span className="core-top">RELIABILITY</span><strong>∞</strong><span className="core-bottom">BY DESIGN</span></div>
          <div className="art-label label-bottom">DESIGN → BUILD → MEASURE → IMPROVE</div>
          <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span><span className="art-cross cross-three">+</span>
        </div>
        <a className="scroll-hint" href="#impact"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="proof-strip" id="impact" aria-label="Selected engineering results">
        <div className="content-width proof-grid">
          <div><strong>1M+</strong><span>messages handled daily</span></div>
          <div><strong>−30%</strong><span>response latency after modernization</span></div>
          <div><strong>−45%</strong><span>primary database load</span></div>
          <div><strong>99.9%</strong><span>service availability</span></div>
        </div>
      </section>

      <section className="section content-width" id="projects">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> SELECTED PROJECTS</p><h2>Systems with a reason<br />behind every <em>choice.</em></h2></div>
          <p className="section-note">A few explorations in distributed architecture, useful AI, and the details that make software hold up under pressure.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <motion.article className={`project-card ${project.tone}`} key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={rise} transition={{ duration: 0.45 }}>
              <div className="project-top"><span>{project.number} / 04</span><span className="project-symbol" aria-hidden="true">↗</span></div>
              <p className="project-category">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
              <div className="project-bottom"><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}>View source <span aria-hidden="true">↗</span></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-band" id="about">
        <div className="content-width about-layout">
          <div className="about-main"><p className="eyebrow"><span className="eyebrow-line" /> HOW I THINK</p><h2>Good architecture is<br />quiet when it works<br />and <em>clear when it matters.</em></h2>
            <p className="about-copy">From high volume payment flows to legacy modernization, I enjoy tracing a problem to its real constraint. Then I design the smallest dependable system that solves it, measure what changed, and keep learning from production.</p>
            <a className="text-link" href="mailto:anirudhshanmukha2399@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
          <div className="experience"><p className="eyebrow"><span className="eyebrow-line" /> EXPERIENCE</p>
            {experiences.map((experience) => <div className="role" key={experience.role}><span className="role-dot" /><div><div className="role-head"><h3>{experience.role}</h3><time>{experience.date}</time></div><p>{experience.company}</p><small>{experience.detail}</small></div></div>)}
          </div>
        </div>
      </section>

      <section className="section content-width skills-section" id="skills">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> THE TOOLKIT</p><h2>Built for the <em>whole system.</em></h2></div><p className="section-note">A practical toolkit for designing, delivering, and improving backend products.</p></div>
        <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
      </section>

      <section className="contact-band" id="contact">
        <div className="content-width contact-layout">
          <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" /> HAVE A GOOD PROBLEM?</p><h2>Let’s make it<br /><em>work beautifully.</em></h2>
            <a className="contact-email" href="mailto:anirudhshanmukha2399@gmail.com">anirudhshanmukha2399@gmail.com <span aria-hidden="true">↗</span></a>
            <div className="social-links">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} <span aria-hidden="true">↗</span></a>)}</div>
          </div>
          <div className="contact-form-wrap"><h3>Send a note</h3><ContactForm /></div>
        </div>
      </section>
      <footer className="footer content-width"><span>© 2026 SHANMUKHA ANIRUDH · DESIGNED WITH INTENTION</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
