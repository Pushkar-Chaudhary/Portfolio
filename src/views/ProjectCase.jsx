import imageSource from "../lib/imageSource.js";

export default function ProjectCase({ project }) {
  const [lead, ...rest] = project.gallery?.length
    ? project.gallery
    : [{ src: project.preview, alt: `Screenshot of ${project.title}` }];

  return (
    <main id="main">
      <header className="case-hero">
        <h1>{project.title}</h1>
        <p className="lead">{project.description}</p>
        <p className="links">
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">Live site</a>}
          {project.github && <a className="text-link" href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
          <a className="text-link" href="/projects">All projects</a>
        </p>
      </header>

      <img className="case-shot" src={imageSource(lead.src)} alt={lead.alt} />

      <section className="section">
        <h2>Overview</h2>
        <div className="prose">
          <p>{project.overview || project.description}</p>
          {project.contribution ? <p>{project.contribution}</p> : null}
        </div>
      </section>

      <section className="section">
        <h2>What it does</h2>
        <ul className="bullets">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="section">
        <h2>Details</h2>
        <dl className="rows rows--tight">
          <div><dt>Built with</dt><dd>{project.tech.join(", ")}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Type</dt><dd>{project.context}</dd></div>
          {!project.github && <div><dt>Code</dt><dd>Not public</dd></div>}
        </dl>
      </section>

      {rest.length > 0 && (
        <section className="section">
          <h2>More screenshots</h2>
          {rest.map((image) => (
            <img className="case-shot" key={image.alt} src={imageSource(image.src)} alt={image.alt} loading="lazy" />
          ))}
        </section>
      )}
    </main>
  );
}
