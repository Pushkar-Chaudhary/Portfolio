import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCheck, FaCopy } from "react-icons/fa";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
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
        <section className="hero-panel hero-panel--editorial" aria-label="Introduction">
          <motion.div className="hero-copy" {...revealProps}>
            <h1 className="hero-title">
              Learning, building, and exploring the web with code.
            </h1>
            <h2 className="">
              Trusting the process
            </h2>

            <p className="hero-lead">
              I&apos;m an aspiring full-stack developer from Nepal. I build web applications with React, Node.js, and MongoDB—caring closely about typography, speed, and the small details that make software pleasant to use.
            </p>

            <div className="hero-actions">
              <a href="/projects" className="btn-primary">
                Explore Projects <FaArrowRight aria-hidden="true" />
              </a>
              <a href="/contact" className="btn-secondary">
                Get in Touch
              </a>
            </div>

          </motion.div>
          <div className="hero-avatar-scene">
            <img
              className="hero-avatar"
              src="/avatar.png"
              alt="Illustration of Pushkar Chaudhary sitting cross-legged"
              width="1024"
              height="1536"
              fetchPriority="high"
              decoding="async"
            />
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
              A small garden, changing with the seasons.
            </h2>
            <p className="home-exploring-text">
              I enjoy building small interactive scenes. This garden shifts through spring, summer, autumn, and winter, with a swing to set in motion and a cat wandering through the grass.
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
