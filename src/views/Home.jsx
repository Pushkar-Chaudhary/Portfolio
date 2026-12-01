import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight, FaCheck, FaCopy } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import TypingText from "../components/TypingText.jsx";
import Animated3DImages from "../components/Animated3DImages.jsx";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
import NepalClock from "../components/NepalClock.jsx";
import ToolsTrain from "../components/ToolsTrain.jsx";
import PixelGarden from "../components/PixelGarden.jsx";

const DIRECT_EMAIL = "pushkarchaudhary256@gmail.com";

const principles = [
  {
    index: "01",
    title: "Clarity before decoration",
    text: "Start with typography, hierarchy, and whitespace so the product speaks without noise.",
  },
  {
    index: "02",
    title: "Details users can feel",
    text: "Keyboard focus, reduced-motion respect, responsive layouts, and clean transitions.",
  },
  {
    index: "03",
    title: "End-to-end ownership",
    text: "Building React interfaces backed by Node.js, Express, and MongoDB APIs.",
  },
];

const Home = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const reducedMotion = useReducedMotion();

  const revealProps = reducedMotion
    ? { initial: false, animate: { opacity: 1 } }
    : {
        initial: false,
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" },
      };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(DIRECT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="page-shell page-shell--home">
      <main className="page-stack">
        <section className="hero-panel" aria-label="Introduction">
          <motion.div className="hero-copy" {...revealProps}>
            <div className="hero-eyebrow">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Itahari, Nepal</span>
              <span aria-hidden="true">·</span>
              <span>Available for collaborations</span>
            </div>

            <h1 className="hero-title">
              <span
                className="hero-name-swap"
                tabIndex={0}
                role="text"
                aria-label="Pushkar Chaudhary (@zorocodes)"
              >
                <span className="hero-name-primary">Pushkar Chaudhary</span>
                <span className="hero-name-secondary">@zorocodes</span>
              </span>
              <svg
                className="hero-sword-mark"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 4 22 22l-5-2L4 6V4Z" fill="currentColor" fillOpacity=".2" />
                <path d="m28 4-18 18 5-2L28 6V4Z" fill="currentColor" fillOpacity=".2" />
                <path d="M4 4 22 22m-5-2 4-4m1 6 4 4M28 4 10 22m5-2-4-4m-1 6-4 4" />
              </svg>
            </h1>

            <h2 className="hero-subline">
              <TypingText />
            </h2>

            <p className="hero-lead">
              I&apos;m a frontend developer, aspiring software engineer, and BCA student from Nepal. I build web applications with React, Node.js, and MongoDB—caring closely about typography, speed, and the small details that make software pleasant to use.
            </p>

            <div className="hero-actions">
              <a href="/projects" className="btn-primary">
                Explore Projects <FaArrowRight aria-hidden="true" />
              </a>
              <a href="/contact" className="btn-secondary">
                Get in Touch
              </a>
            </div>

            <div className="hero-social-links">
              <a
                href="https://github.com/Pushkar-Chaudhary"
                target="_blank"
                rel="noreferrer"
                className="hero-social-item"
                aria-label="GitHub profile"
              >
                <FaGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span className="hero-social-sep" aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/pushkar-chy/"
                target="_blank"
                rel="noreferrer"
                className="hero-social-item"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="hero-social-sep" aria-hidden="true">·</span>
              <a
                href="https://x.com/pushkar_chau07"
                target="_blank"
                rel="noreferrer"
                className="hero-social-item"
                aria-label="X (Twitter) profile"
              >
                <FaXTwitter aria-hidden="true" />
                <span>X</span>
              </a>
              <span className="hero-social-sep" aria-hidden="true">·</span>
              <NepalClock compact={true} showLocation={true} />
            </div>
          </motion.div>

          <div className="hero-visual">
            <Animated3DImages />
          </div>
        </section>

        <section className="home-approach" aria-labelledby="approach-heading">
          <div className="home-approach-intro">
            <span className="section-kicker">Approach</span>
            <h2 id="approach-heading" className="section-headline">
              Thoughtful interfaces backed by practical engineering.
            </h2>
            <p className="about-intro">
              I like software that respects people&apos;s attention—clear layouts, fast responses, and honest craftsmanship from markup to backend APIs. Currently deepening my fundamentals across TypeScript, Python, and AI integrations.
            </p>
            <a href="/about" className="approach-more-link">
              Read more about me <FaArrowRight aria-hidden="true" />
            </a>
          </div>

          <ol className="principles-list">
            {principles.map((item) => (
              <li key={item.index} className="principle-row">
                <span className="principle-index">{item.index}</span>
                <div className="principle-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <ProjectShowcase />

        <ToolsTrain />

        <section className="home-exploring" aria-labelledby="home-garden-heading">
          <div className="home-exploring-copy">
            <span className="section-kicker">A Quiet Corner</span>
            <h2 id="home-garden-heading" className="section-subtitle">
              A seasonal garden in pixels.
            </h2>
            <p className="home-exploring-text">
              I enjoy crafting calm interactive details alongside full-stack products—like this tiny pixel garden with a swinging tree swing that shifts through spring, summer, autumn, and winter.
            </p>
            <div className="home-exploring-tags" aria-label="Current learning focus">
              <span>React &amp; Canvas</span>
              <span>Python (Learning)</span>
              <span>Gemini API</span>
            </div>
          </div>
          <div className="home-exploring-visual">
            <PixelGarden />
          </div>
        </section>

        <section className="connect-cta-panel" aria-labelledby="home-contact-heading">
          <div className="connect-cta-content">
            <span className="section-kicker">Get in touch</span>
            <h2 id="home-contact-heading" className="connect-cta-title">
              Have a project, role, or idea to talk through?
            </h2>
            <p className="connect-cta-desc">
              Reach out directly at{" "}
              <a href={`mailto:${DIRECT_EMAIL}`} className="connect-inline-email">
                {DIRECT_EMAIL}
              </a>{" "}
              or send a message through the contact form.
            </p>
          </div>
          <div className="connect-cta-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copiedEmail ? (
                <>
                  <FaCheck aria-hidden="true" /> Copied email
                </>
              ) : (
                <>
                  <FaCopy aria-hidden="true" /> Copy email
                </>
              )}
            </button>
            <a href="/contact" className="btn-primary">
              Send a Message <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
