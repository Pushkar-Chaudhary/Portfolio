import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaSearch,
  FaTimes,
  FaCheck,
  FaCopy,
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaStickyNote,
  FaGift,
  FaShoppingCart,
} from "react-icons/fa";
import imageSource from "../lib/imageSource.js";
import projectsData from "../data/projects.js";
import MacBookFrame from "../components/MacBookFrame.jsx";
import "./Projects.css";

const projectIcons = {
  code: FaCode,
  gift: FaGift,
  shoppingCart: FaShoppingCart,
  stickyNote: FaStickyNote,
};

const categories = ["All", "Full-Stack", "AI & Gemini", "Frontend", "E-Commerce"];

function renderProjectIcon(iconName) {
  const Icon = projectIcons[iconName] || FaCode;
  return <Icon aria-hidden="true" />;
}

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const reducedMotion = useReducedMotion();
  const query = searchQuery.toLowerCase().trim();

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((technology) => technology.toLowerCase().includes(query)) ||
        project.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, query]);
  const projectsByYear = useMemo(() => {
    return [...filteredProjects]
      .sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title))
      .reduce((groups, project) => {
        groups[project.year] ||= [];
        groups[project.year].push(project);
        return groups;
      }, {});
  }, [filteredProjects]);

  useEffect(() => {
    if (!activeModalProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveModalProject(null);
      } else if (event.key === "ArrowRight") {
        const currentIndex = filteredProjects.findIndex(
          (project) => project.id === activeModalProject.id,
        );
        if (currentIndex < filteredProjects.length - 1) {
          setActiveModalProject(filteredProjects[currentIndex + 1]);
        }
      } else if (event.key === "ArrowLeft") {
        const currentIndex = filteredProjects.findIndex(
          (project) => project.id === activeModalProject.id,
        );
        if (currentIndex > 0) {
          setActiveModalProject(filteredProjects[currentIndex - 1]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalProject, filteredProjects]);

  const handleCopyLink = (demoUrl) => {
    navigator.clipboard?.writeText(demoUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="page-shell page-shell--narrow projects-page-shell">
      <main className="page-stack">
        <header className="projects-header">
          <p className="eyebrow">Selected work · {projectsData.length} projects</p>
          <h1 className="section-title">A few things I&apos;ve made.</h1>
          <p className="lead">
            A few things I’ve built while learning, solving everyday problems, and trying out new ideas.
          </p>
        </header>

        <section className="projects-interactive-shell" aria-label="Interactive projects">
          <div className="projects-toolbar">
            <div className="projects-toolbar-row">
              <div className="filter-tabs" role="tablist" aria-label="Filter by project category">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  const count =
                    category === "All"
                      ? projectsData.length
                      : projectsData.filter((project) => project.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-tab${isActive ? " is-active" : ""}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="filter-pill-bg"
                          className="filter-pill-bg"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                      <span>{category}</span>
                      <span className="filter-count">({count})</span>
                    </button>
                  );
                })}
              </div>

              <div className="projects-search-group">
                <div className="search-input-wrap">
                  <FaSearch className="search-icon" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search projects, tools, or ideas..."
                    className="projects-search-input"
                    aria-label="Search projects"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear-btn"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>

              </div>
            </div>

            <div className="results-meta-row">
              <span>
                Found <strong>{filteredProjects.length}</strong> of{" "}
                <strong>{projectsData.length}</strong> project{projectsData.length === 1 ? "" : "s"}
                {selectedCategory !== "All" && ` in ${selectedCategory}`}
                {searchQuery && ` matching "${searchQuery}"`}
              </span>
              {(searchQuery || selectedCategory !== "All") && (
                <button
                  type="button"
                  className="clear-search-link"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {filteredProjects.length === 0 && (
            <div className="projects-empty-state">
              <FaSearch className="empty-icon" aria-hidden="true" />
              <h3>No matches this time</h3>
              <p>Try another search, or clear the filters to see all my projects.</p>
              <button
                type="button"
                className="reset-search-btn"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Show all projects
              </button>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div className="project-archive" aria-live="polite">
              {Object.entries(projectsByYear).map(([year, yearProjects]) => (
                <section className="project-year-group" key={year} aria-labelledby={`projects-${year}`}>
                  <header className="project-year-heading">
                    <h2 id={`projects-${year}`}>{year}</h2>
                    <span>{String(yearProjects.length).padStart(2, "0")} projects</span>
                  </header>
                  <div className="project-archive-list">
                    <AnimatePresence initial={false}>
                      {yearProjects.map((project) => (
                        <motion.article
                          layout
                          key={project.id}
                          className="project-archive-row"
                          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22 }}
                        >
                          <button type="button" className="project-archive-preview" onClick={() => setActiveModalProject(project)} aria-label={`View details for ${project.title}`}>
                            {project.preview ? (
                              <MacBookFrame
                                compact
                                src={imageSource(project.preview)}
                                alt={`${project.title} preview`}
                                imgProps={{ loading: "lazy", decoding: "async" }}
                              />
                            ) : <span className="archive-fallback-icon">{renderProjectIcon(project.icon)}</span>}
                            <span className="archive-preview-cta">View project <FaArrowRight aria-hidden="true" /></span>
                          </button>
                          <div className="project-archive-copy">
                            <div className="project-archive-meta"><span>{project.category}</span><span>{project.status}</span></div>
                            <button type="button" className="project-archive-title" onClick={() => setActiveModalProject(project)}>
                              {project.title}<FaArrowRight aria-hidden="true" />
                            </button>
                            <p>{project.description}</p>
                            <div className="project-archive-tech" aria-label="Technologies used">
                              {project.tech.map((technology) => <span key={`${project.id}-${technology}`}>{technology}</span>)}
                            </div>
                          </div>
                          <div className="project-archive-links">
                            {project.github && (
                              <a className="project-archive-open" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}>
                                <FaGithub aria-hidden="true" />
                              </a>
                            )}
                            <a className="project-archive-open" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`}>
                              <FaExternalLinkAlt aria-hidden="true" />
                            </a>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </div>
                </section>
              ))}
            </div>
          )}        </section>
      </main>

      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              className="project-modal-dialog"
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close project modal"
              >
                <FaTimes />
              </button>

              <div className="modal-hero-stage">
                {activeModalProject.preview ? (
                  <MacBookFrame
                    src={imageSource(activeModalProject.preview)}
                    alt={`${activeModalProject.title} preview`}
                    imgProps={{ decoding: "async" }}
                  />
                ) : (
                  <div className="card-preview-generative" style={{ height: "100%" }}>
                    <div className="generative-center">
                      <span className="generative-icon" style={{ fontSize: "3rem" }}>
                        {renderProjectIcon(activeModalProject.icon)}
                      </span>
                      <span className="generative-title" style={{ fontSize: "1.4rem" }}>
                        {activeModalProject.title}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-body">
                <header className="modal-header">
                  <div className="modal-eyebrow-row">
                    <span className="card-category-tag">{activeModalProject.category}</span>
                    <span className="card-status-badge">{activeModalProject.status}</span>
                  </div>
                  <h2 id="modal-project-title" className="modal-title">
                    {activeModalProject.title}
                  </h2>
                </header>

                <div className="modal-section">
                  <span className="modal-section-title">About this project</span>
                  <p className="modal-desc">{activeModalProject.description}</p>
                </div>

                {activeModalProject.highlights && (
                  <div className="modal-section">
                    <span className="modal-section-title">A few details</span>
                    <ul className="modal-highlights-list">
                      {activeModalProject.highlights.map((highlight, index) => (
                        <li key={`${activeModalProject.id}-highlight-${index}`}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="modal-section">
                  <span className="modal-section-title">Technologies</span>
                  <div className="card-tech-wrap">
                    {activeModalProject.tech.map((technology) => (
                      <span key={technology} className="card-tech-chip">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-actions-bar">
                  <div className="modal-action-group">
                    <a
                      href={activeModalProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-launch-link"
                    >
                      Visit the site <FaExternalLinkAlt aria-hidden="true" />
                    </a>

                    {activeModalProject.github && (
                      <a
                        href={activeModalProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-github-link"
                      >
                        <FaGithub aria-hidden="true" /> Source
                      </a>
                    )}

                    <button
                      type="button"
                      className="copy-link-btn"
                      onClick={() => handleCopyLink(activeModalProject.demo)}
                    >
                      {copiedLink ? (
                        <>
                          <FaCheck style={{ color: "var(--accent)" }} /> Copied!
                        </>
                      ) : (
                        <>
                          <FaCopy /> Copy link
                        </>
                      )}
                    </button>
                  </div>

                  <div className="modal-nav-group">
                    <button
                      type="button"
                      className="modal-nav-btn"
                      onClick={() => {
                        const currentIndex = filteredProjects.findIndex(
                          (project) => project.id === activeModalProject.id,
                        );
                        if (currentIndex > 0) {
                          setActiveModalProject(filteredProjects[currentIndex - 1]);
                        }
                      }}
                      disabled={
                        filteredProjects.findIndex(
                          (project) => project.id === activeModalProject.id,
                        ) === 0
                      }
                      title="Previous project (Left Arrow)"
                    >
                      <FaArrowLeft /> Previous
                    </button>
                    <button
                      type="button"
                      className="modal-nav-btn"
                      onClick={() => {
                        const currentIndex = filteredProjects.findIndex(
                          (project) => project.id === activeModalProject.id,
                        );
                        if (currentIndex < filteredProjects.length - 1) {
                          setActiveModalProject(filteredProjects[currentIndex + 1]);
                        }
                      }}
                      disabled={
                        filteredProjects.findIndex(
                          (project) => project.id === activeModalProject.id,
                        ) ===
                        filteredProjects.length - 1
                      }
                      title="Next project (Right Arrow)"
                    >
                      Next <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Projects;
