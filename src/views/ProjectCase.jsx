import ProjectLinks from "../components/ProjectLinks.jsx";
import { StoreyTable } from "../components/SectionDrawing.jsx";
import Shot from "../components/Shot.jsx";
import { nextProject } from "../data/projects.js";
import { demos } from "../demos/index.jsx";

const SHOT_SIZES = "(max-width: 1240px) 92vw, 1160px";

export default function ProjectCase({ project }) {
  const next = nextProject(project.id);
  const [lead, ...rest] = project.gallery;
  const demo = demos[project.demoKey];

  return (
    <main id="main" className="case">
      <header className="page-head">
        <h1>{project.title}</h1>
        <p className="case-line">{project.line}</p>
        <p className="lead">{project.description}</p>
        <ProjectLinks project={project} />
        {!project.github && <p className="note">The source code is private.</p>}
      </header>
      {lead && <Shot className="case-shot" image={lead} sizes={SHOT_SIZES} eager />}

      <section className="band" aria-labelledby="why">
        <h2 id="why">Why it exists</h2>
        <p>{project.problem}</p>
      </section>

      <section className="band" aria-labelledby="built">
        <h2 id="built">What I built</h2>
        <ul className="bullets">{project.built.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="band" aria-labelledby="layers">
        <h2 id="layers">Layer by layer</h2>
        <StoreyTable project={project} />
        <p className="note">Built with {project.tech.join(", ")}.</p>
      </section>

      <section className="band" aria-labelledby="decisions">
        <h2 id="decisions">{project.decisions.length > 1 ? "Decisions that shaped it" : "One decision that shaped it"}</h2>
        <div className="decisions">
          {project.decisions.map((decision) => (
            <article key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.text}</p>
            </article>
          ))}
        </div>
      </section>

      {demo && (
        <section className="band" aria-labelledby="demo">
          <h2 id="demo">{demo.title}</h2>
          <p>{demo.text}</p>
          <demo.Component />
        </section>
      )}

      {rest.length > 0 && (
        <section className="case-more" aria-label="More screenshots">
          {rest.map((image) => <Shot key={image.src} className="case-shot" image={image} sizes={SHOT_SIZES} />)}
        </section>
      )}

      <a className="case-next" href={`/projects/${next.id}`}>
        <span>Next project</span>
        <strong>{next.title}</strong>
      </a>
    </main>
  );
}
