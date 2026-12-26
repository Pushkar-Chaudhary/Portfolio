import imageSource from "../lib/imageSource.js";

export default function ProjectRow({ project, eager = false }) {
  return (
    <a className="project-row" href={`/projects/${project.id}`}>
      <div className="shot">
        <img src={imageSource(project.preview)} alt="" loading={eager ? "eager" : "lazy"} />
      </div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </a>
  );
}
