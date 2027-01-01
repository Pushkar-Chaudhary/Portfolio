import Shot from "../components/Shot.jsx";
import { featured, others } from "../data/projects.js";

export default function Projects() {
  return (
    <main id="main">
      <header className="page-head projects-head">
        <p className="projects-label">Selected work · 2024–2026</p>
        <h1>Products, built from the problem to a working link</h1>
        <p className="lead">A focused selection of full-stack projects, with the decisions and technology behind each build.</p>
      </header>

      <section aria-label="Selected projects">
        <ul className="works">
          {featured.map((project, index) => (
            <li key={project.id}>
              <a href={`/projects/${project.id}`}>
                <Shot image={project.gallery[0]} sizes="(max-width: 560px) 92vw, (max-width: 740px) 46vw, 334px" decorative eager={index < 2} />
                <div className="works-heading">
                  <span className="works-name">{project.title}</span>
                  <span className="works-kind">{project.year}</span>
                </div>
                <span className="works-line">{project.line}</span>
                <span className="works-tech">{project.tech.join(" · ")}</span>
                <span className="works-action">View case study <span aria-hidden="true">→</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {others.length > 0 && (
        <section className="project-archive" aria-labelledby="archive-title">
          <h2 id="archive-title">More projects</h2>
          <ul>
            {others.map((project) => (
              <li key={project.id}>
                <a href={`/projects/${project.id}`}>
                  <span className="archive-title">{project.title}</span>
                  <span className="archive-line">{project.line}</span>
                  <span className="archive-year">{project.year}</span>
                  <span className="archive-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
