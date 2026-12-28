import Shot from "./Shot.jsx";

const host = (url) => new URL(url).host.replace(/^www\./, "");

/** Projects as compact rows: a small picture on its own colour, then the words. */
export default function ProjectRows({ projects }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <li key={project.id}>
          <a href={`/projects/${project.id}`}>
            <span className="mat" style={{ "--mat": project.mat }}>
              <Shot image={project.gallery[0]} sizes="(max-width: 560px) 90vw, 180px" decorative />
            </span>
            <span>
              <span className="row-name">{project.title}</span>
              <span className="row-kind">{project.kind}, {project.year}</span>
              <span className="row-line">{project.description}</span>
              {project.demo && <span className="row-link">{host(project.demo)}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
