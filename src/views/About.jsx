import { motion, useReducedMotion } from "framer-motion";
import PagePlaneAccent from "../components/PagePlaneAccent.jsx";
import NepalClock from "../components/NepalClock.jsx";
import PixelGarden from "../components/PixelGarden.jsx";
import education from "../data/education.js";
import imageSource from "../lib/imageSource.js";
import {
  SiMongodb,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiExpress,
  SiVite,
  SiAstro,
  SiGooglegemini,
  SiCursor,
  SiTypescript,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss /> },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React 19", icon: <SiReact /> },
      { name: "Vite", icon: <SiVite /> },
      { name: "Tailwind CSS 4", icon: <SiTailwindcss /> },
      { name: "Astro", icon: <SiAstro /> },
    ],
  },
  {
    category: "Backend & Data",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
  },
  {
    category: "AI & APIs",
    skills: [
      { name: "Gemini API", icon: <SiGooglegemini /> },
    ],
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Cursor", icon: <SiCursor /> },
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Vercel", icon: <SiVercel /> },
    ],
  },
];

const timelineEntries = [
  {
    year: "2026",
    title: "Full-stack depth & visual craft",
    text: "Refining UI precision alongside React, Express, and MongoDB, while expanding AI features in Career Sathi.",
  },
  {
    year: "2025",
    title: "Building with React & the MERN stack",
    text: "Shipped multi-page web apps, responsive layouts, REST APIs, and interactive user flows from concept to deployment.",
  },
  {
    year: "2024",
    title: "Foundations in web engineering",
    text: "Started with semantic HTML, modern CSS, and core JavaScript, building small utilities and web experiments.",
  },
];

function About() {
  const reducedMotion = useReducedMotion();

  const revealProps = reducedMotion
    ? { initial: false, animate: { opacity: 1 } }
    : {
        initial: false,
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: "easeOut" },
      };

  return (
    <div className="page-shell">
      <main className="page-stack">
        <motion.section className="about-hero-section" {...revealProps}>
          <PagePlaneAccent />
          <span className="section-kicker">About</span>
          <h1 className="section-title">Pushkar Chaudhary</h1>
          <p className="lead">
            I&apos;m a frontend developer, aspiring software engineer, and BCA student from Itahari, Nepal. I build web applications with React, Node.js, and MongoDB, focusing on clean interfaces, readable code, and details that make everyday software feel calm and reliable.
          </p>
          <div className="about-bio-meta">
            <div className="bio-stat">
              <span className="bio-stat-label">Based in</span>
              <span className="bio-stat-val">
                Itahari, Nepal · <NepalClock compact={true} showLocation={false} />
              </span>
            </div>
            <div className="bio-stat-sep" />
            <div className="bio-stat">
              <span className="bio-stat-label">Core stack</span>
              <span className="bio-stat-val">React · Node.js · MongoDB</span>
            </div>
            <div className="bio-stat-sep" />
            <div className="bio-stat">
              <span className="bio-stat-label">Studying</span>
              <span className="bio-stat-val">BCA</span>
            </div>
          </div>
        </motion.section>

        <motion.section className="about-content-section" {...revealProps}>
          <div className="section-header">
            <span className="section-kicker">Capabilities</span>
            <h2 className="section-subtitle">Technologies &amp; tools I work with</h2>
            <p className="section-subtext">
              The languages, frameworks, and tools I actively use across my projects.
            </p>
          </div>

          <div className="skills-category-list">
            {skillCategories.map((group) => (
              <div key={group.category} className="skills-group">
                <h3 className="skills-group-title">{group.category}</h3>
                <div className="skills-pill-grid">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="skill-item-chip">
                      <span className="skill-item-icon" aria-hidden="true">
                        {skill.icon}
                      </span>
                      <span className="skill-item-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="about-content-section" {...revealProps}>
          <div className="section-header">
            <span className="section-kicker">Education</span>
            <h2 className="section-subtitle">Where I studied</h2>
          </div>

          <div className="academic-list">
            {education.map((item) => (
              <div className="academic-row" key={item.name}>
                <img
                  src={imageSource(item.image)}
                  alt={item.alt}
                  className="academic-logo"
                  loading="lazy"
                  decoding="async"
                />
                <div className="academic-info">
                  <h3 className="academic-name">{item.name}</h3>
                  <span className="academic-stage">{item.stage}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="about-content-section" {...revealProps}>
          <div className="section-header">
            <span className="section-kicker">Journey</span>
            <h2 className="section-subtitle">How I got here</h2>
          </div>

          <ol className="clean-timeline">
            {timelineEntries.map((entry) => (
              <li className="clean-timeline-item" key={entry.year}>
                <span className="clean-timeline-year">{entry.year}</span>
                <div className="clean-timeline-body">
                  <h3 className="clean-timeline-title">{entry.title}</h3>
                  <p className="clean-timeline-text">{entry.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>

        <motion.section className="about-content-section" {...revealProps}>
          <div className="section-header">
            <span className="section-kicker">Currently exploring</span>
            <h2 className="section-subtitle">What I&apos;m learning next</h2>
            <p className="section-subtext">
              Areas I&apos;m actively studying and experimenting with right now.
            </p>
          </div>

          <div className="exploring-list">
            <div className="exploring-item">
              <span className="exploring-item-label">Python</span>
              <span className="exploring-item-desc">
                Building comfort with Python fundamentals, scripting, and backend workflows.
              </span>
            </div>
            <div className="exploring-item">
              <span className="exploring-item-label">AI &amp; LLM development</span>
              <span className="exploring-item-desc">
                Integrating structured Gemini API capabilities into web apps like Career Sathi.
              </span>
            </div>
            <div className="exploring-item">
              <span className="exploring-item-label">TypeScript</span>
              <span className="exploring-item-desc">
                Adopting stronger static typing to make growing codebases safer to maintain.
              </span>
            </div>
          </div>

          <PixelGarden />
        </motion.section>

        <motion.section className="about-content-section" {...revealProps}>
          <section className="music-panel" aria-labelledby="favorite-music-title">
            <div className="section-header">
              <span className="section-kicker">Off the clock</span>
              <h2 id="favorite-music-title" className="section-subtitle">
                Favorite music
              </h2>
            </div>

            <div className="favorite-song">
              <iframe
                className="favorite-song-embed"
                title="The Man Who Can’t Be Moved by The Script on Spotify"
                src="https://open.spotify.com/embed/track/3nqqDo8CcCLke3ZoTgiOKf?utm_source=generator"
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </section>
        </motion.section>
      </main>
    </div>
  );
}

export default About;
