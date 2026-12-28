import Shot from "./Shot.jsx";

/** Projects as a list of names. The name widens when it is pointed at. */
export default function ProjectIndex({ projects }) {
  return (
    <ul className="project-index">
      {projects.map((project) => (
        <li key={project.id}>
          <a href={`/projects/${project.id}`}>
            <span className="index-name stretch">{project.title}</span>
            <span className="index-line">{project.description}</span>
            <span className="index-kind">{project.kind}, {project.year}</span>
            {project.gallery[0] && (
              <Shot className="index-shot" image={project.gallery[0]} sizes="220px" decorative />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
