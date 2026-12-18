import projects from "../data/projects.js";
import imageSource from "../lib/imageSource.js";

export default function Projects() {
  return (
    <main className="page" id="main">
      <header className="page-intro">
        <div>
          <p className="kicker">Project archive</p>
          <h1>Work with a <em>name</em>, not a card.</h1>
        </div>
        <dl className="intro-meta">
          <div>
            <dt>Entries</dt>
            <dd>{String(projects.length).padStart(2, "0")} documented projects</dd>
          </div>
          <div>
            <dt>Reading</dt>
            <dd>Open any title for the case notes, screenshots, and links.</dd>
          </div>
        </dl>
      </header>

      <div className="archive-list">
        {projects.map((project, index) => (
          <article className="archive-entry" key={project.id}>
            <a className="archive-media" href={`/projects/${project.id}`} tabIndex={-1} aria-hidden="true">
              <img
                src={imageSource(project.preview)}
                alt=""
                loading={index < 2 ? "eager" : "lazy"}
              />
            </a>
            <div className="archive-copy">
              <p className="kicker">
                {String(index + 1).padStart(2, "0")} · {project.year} · {project.status}
              </p>
              <h2>
                <a href={`/projects/${project.id}`}>{project.title}</a>
              </h2>
              <p>{project.description}</p>
              <p className="tech-line">{project.tech.join(" · ")}</p>
              <div className="archive-links">
                <a className="text-link" href={`/projects/${project.id}`}>Case notes</a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">Live</a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
