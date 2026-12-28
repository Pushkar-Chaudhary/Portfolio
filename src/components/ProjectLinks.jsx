export default function ProjectLinks({ project, study = true }) {
  return (
    <p className="actions">
      {study && <a className="button" href={`/projects/${project.id}`}>Read the case study<span className="sr-only"> of {project.title}</span></a>}
      {project.demo && (
        <a className={study ? "text-link" : "button"} href={project.demo} target="_blank" rel="noreferrer">
          Open live site{!study && <span className="sr-only">: {project.title}</span>}
        </a>
      )}
      {project.github && <a className="text-link" href={project.github} target="_blank" rel="noreferrer">Source code</a>}
    </p>
  );
}
