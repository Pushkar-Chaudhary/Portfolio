export default function ProjectLinks({ project }) {
  return (
    <p className="actions">
      {project.demo && (
        <a className="button" href={project.demo} target="_blank" rel="noreferrer">
          Open live site<span className="sr-only">: {project.title}</span>
        </a>
      )}
      {project.github && <a className="text-link" href={project.github} target="_blank" rel="noreferrer">Source code</a>}
    </p>
  );
}
