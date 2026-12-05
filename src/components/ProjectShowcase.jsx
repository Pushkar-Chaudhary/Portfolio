import { useState } from "react";
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import imageSource from "../lib/imageSource.js";
import projectsData from "../data/projects.js";
import MacBookFrame from "./MacBookFrame.jsx";
import "./ProjectShowcase.css";

const showcaseData = projectsData.filter((project) => project.showcase);
const careerSathi = showcaseData.find((project) => project.id === "career-sathi");
const featuredProjects = careerSathi
  ? [careerSathi, ...showcaseData.filter((project) => project.id !== careerSathi.id)]
  : showcaseData;

function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = featuredProjects[activeIndex];

  return (
    <section className="project-showcase" aria-labelledby="project-showcase-title">
      <header className="project-showcase-header">
        <div>
          <span className="section-kicker">Selected Work</span>
          <h2 id="project-showcase-title">Projects built from scratch</h2>
        </div>
        <a href="/projects" className="showcase-all-link">
          All {projectsData.length} projects <FaArrowRight aria-hidden="true" />
        </a>
      </header>

      <div className="project-showcase-display" aria-live="polite">
        <a
          className="project-showcase-art"
          href={activeProject.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live preview of ${activeProject.title}`}
        >
          <MacBookFrame
            key={activeProject.id}
            src={imageSource(activeProject.preview)}
            alt={`${activeProject.title} website preview`}
            imgProps={{
              style: { animation: "fadeIn 0.35s ease" },
              loading: "eager",
              decoding: "async",
            }}
          />
        </a>

        <div className="project-showcase-copy" key={`copy-${activeProject.id}`}>
          <div className="showcase-meta-row">
            <span className="showcase-category">{activeProject.showcase.category}</span>
            <span className="showcase-year">{activeProject.year}</span>
          </div>
          <h3>{activeProject.title}</h3>
          <p className="showcase-description">{activeProject.showcase.description}</p>
          <div className="showcase-stack" aria-label="Technologies">
            {activeProject.showcase.tech.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="showcase-links-row">
            <a
              className="showcase-project-link"
              href={activeProject.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <FaExternalLinkAlt aria-hidden="true" />
            </a>
            {activeProject.github && (
              <a
                className="showcase-source-link"
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub aria-hidden="true" /> Source
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-showcase-picker" role="group" aria-label="Choose a featured project">
        {featuredProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className={`showcase-project-option${activeIndex === index ? " is-active" : ""}`}
            onClick={() => setActiveIndex(index)}
            aria-pressed={activeIndex === index}
          >
            <img src={imageSource(project.preview)} alt="" />
            <span className="showcase-option-index">0{index + 1}</span>
            <span className="showcase-option-title">{project.title}</span>
            <span className="showcase-option-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ProjectShowcase;
