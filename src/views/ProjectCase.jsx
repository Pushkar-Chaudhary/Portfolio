import ProjectLinks from "../components/ProjectLinks.jsx";
import { ExplodedShot, StoreyTable } from "../components/SectionDrawing.jsx";
import Shot from "../components/Shot.jsx";
import { nextProject } from "../data/projects.js";
import { demos } from "../demos/index.jsx";

export default function ProjectCase({ project }) {
  const next = nextProject(project.id);
  const [lead, ...rest] = project.gallery;
  const demo = demos[project.demoKey];

  return (
    <main id="main" className="case">
      <header className="case-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/projects">Work</a>
        </nav>
        <h1 className="display">{project.title}</h1>
        <div className="case-intro">
          <p className="feature-line">{project.line}</p>
          <div>
            <p>{project.description}</p>
            <ProjectLinks project={project} study={false} />
            {!project.github && <p className="note">The source code is private.</p>}
          </div>
        </div>
        {lead && <Shot className="case-lead" image={lead} sizes="(max-width: 860px) 100vw, 92vw" eager />}
      </header>

      <section className="band case-why" aria-labelledby="why">
        <h2 id="why">Why it exists</h2>
        <p className="statement">{project.problem}</p>
      </section>

      <section className="band case-built" aria-labelledby="built">
        <h2 id="built">What I built</h2>
        <ul>{project.built.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="band case-section" aria-labelledby="section-drawing">
        <div>
          <h2 id="section-drawing">Layer by layer</h2>
          <StoreyTable project={project} />
          <p className="note">Built with {project.tech.join(", ")}.</p>
        </div>
        {lead && <ExplodedShot project={project} />}
      </section>

      <section className="band case-decisions" aria-labelledby="decisions">
        <h2 id="decisions">{project.decisions.length > 1 ? "Decisions that shaped it" : "One decision that shaped it"}</h2>
        <div>
          {project.decisions.map((decision) => (
            <article key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.text}</p>
            </article>
          ))}
        </div>
      </section>

      {demo && (
        <section className="band case-demo" aria-labelledby="demo">
          <div>
            <h2 id="demo">{demo.title}</h2>
            <p>{demo.text}</p>
          </div>
          <demo.Component />
        </section>
      )}

      {rest.length > 0 && (
        <section className="band" aria-label="More screenshots">
          {rest.map((image) => <Shot key={image.src} className="case-shot" image={image} sizes="(max-width: 860px) 100vw, 92vw" />)}
        </section>
      )}

      <a className="case-next" href={`/projects/${next.id}`}>
        <span>Next project</span>
        <span className="display stretch">{next.title}</span>
      </a>
    </main>
  );
}
