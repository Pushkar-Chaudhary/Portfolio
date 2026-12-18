import { getExperiments } from "../data/projects.js";
import imageSource from "../lib/imageSource.js";

export default function Experiments() {
  const experiments = getExperiments();

  return (
    <main className="page" id="main">
      <header className="page-intro">
        <div>
          <p className="kicker">Experiments</p>
          <h1>Smaller pieces, kept on a <em>separate</em> shelf.</h1>
        </div>
        <p>
          These are existing utilities and playful interfaces. They are not the main product archive. New experiments can be added by marking a project entry, or by extending the list in the project data.
        </p>
      </header>

      <div>
        {experiments.map((project, index) => (
          <article className="experiment" key={project.id}>
            <p className="index-no">{String(index + 1).padStart(2, "0")}<br />{project.year}</p>
            <div>
              <p className="kicker">{project.category} · {project.status}</p>
              <h2><a href={`/projects/${project.id}`}>{project.title}</a></h2>
              <p>{project.description}</p>
              <p className="tech-line">{project.tech.join(" · ")}</p>
              <div className="archive-links">
                <a className="text-link" href={`/projects/${project.id}`}>Notes</a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
            </div>
            <a href={`/projects/${project.id}`}>
              <img src={imageSource(project.preview)} alt={`Screenshot of ${project.title}`} loading="lazy" />
            </a>
          </article>
        ))}
      </div>

      <p className="shelf-note">
        The shelf is intentionally short. Nothing here is a placeholder. The guestbook and the coding-activity dashboard stay available from the footer when you want the interactive pieces of the site itself.
      </p>
    </main>
  );
}
