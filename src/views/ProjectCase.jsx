import imageSource from "../lib/imageSource.js";

export default function ProjectCase({ project }) {
  const images = project.gallery?.length
    ? project.gallery
    : [{ src: project.preview, alt: `Screenshot of ${project.title}` }];

  return (
    <main className="page" id="main">
      <p className="kicker"><a href="/projects">← Archive</a></p>
      <header className="case-hero">
        <p className="kicker">{project.year} · {project.category} · {project.status}</p>
        <h1>{project.title}</h1>
        <p className="lead">{project.description}</p>
      </header>

      <div className="case-layout">
        <div>
          <section className="case-block">
            <h2>Overview</h2>
            <p>{project.overview || project.description}</p>
          </section>

          <section className="case-block">
            <h2>Purpose</h2>
            <p>{project.description}</p>
            <p className="case-note">
              A separate problem statement, beyond this description, has not been documented.
            </p>
          </section>

          <section className="case-block">
            <h2>What it does</h2>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h2>Technical notes</h2>
            <p>Built with {project.tech.join(", ")}.</p>
            {project.contribution ? (
              <p>{project.contribution}</p>
            ) : (
              <p className="case-note">A separate role breakdown has not been documented.</p>
            )}
            <p className="case-note">
              No usage numbers, business results, or performance metrics are recorded for this project.
            </p>
          </section>

          <section className="case-block" aria-labelledby="shots-title">
            <h2 id="shots-title">Screenshots</h2>
            <div className="case-gallery">
              {images.map((image) => (
                <figure className="case-shot" key={image.alt}>
                  <img src={imageSource(image.src)} alt={image.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </section>

          <section className="case-block">
            <h2>Technologies</h2>
            <p className="tech-line">{project.tech.join(" · ")}</p>
          </section>
        </div>

        <aside className="case-side" aria-label="Project links">
          <p className="kicker">{project.context}</p>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">Open the live app</a>
          )}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">View the GitHub repository</a>
          ) : (
            <p className="case-note">No GitHub repository is listed for this project.</p>
          )}
          <a href="/projects">Back to the archive</a>
          <a href="/contact">Discuss a collaboration</a>
        </aside>
      </div>
    </main>
  );
}
