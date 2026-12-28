import Shot from "../components/Shot.jsx";
import projects from "../data/projects.js";

export default function Projects() {
  return (
    <main id="main">
      <header className="page-head">
        <h1>Eight projects, each taken from an idea to a working link</h1>
        <p className="lead">
          From a first exercise in 2024 to products built around how Nepal pays, reads and talks. Each has a case study.
        </p>
      </header>
      <ul className="works">
        {projects.map((project, index) => (
          <li key={project.id}>
            <a href={`/projects/${project.id}`}>
              <Shot image={project.gallery[0]} sizes="(max-width: 560px) 92vw, (max-width: 740px) 46vw, 334px" decorative eager={index < 2} />
              <span className="works-name">{project.title}</span>
              <span className="works-kind">{project.kind}, {project.year}</span>
              <span className="works-line">{project.line}</span>
              <span className="works-tech">{project.tech.join(", ")}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
