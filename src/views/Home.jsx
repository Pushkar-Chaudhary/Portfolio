import NepalClock from "../components/NepalClock.jsx";
import projects from "../data/projects.js";
import { identity, interests } from "../data/site.js";
import imageSource from "../lib/imageSource.js";

const featured = projects.filter((project) => project.featured);
const lead = featured[0];
const pair = featured.slice(1, 3);

export default function Home() {
  return (
    <main className="page" id="main">
      <section className="hero" aria-labelledby="home-title">
        <div>
          <p className="kicker">{identity.positioning} · {identity.location}</p>
          <h1 id="home-title">Pushkar Chaudhary.</h1>
          <p className="deck">
            I design and build reliable web applications with React, Node.js, and MongoDB—turning practical ideas into clear, responsive interfaces.
          </p>
          <div className="hero-actions">
            <a className="button" href="/projects">Selected work</a>
            <a className="text-link" href="/contact">Write to me</a>
          </div>
        </div>

        <figure className="portrait">
          <img
            src="/avatar.png"
            alt="Illustrated portrait of Pushkar Chaudhary, seated, wearing a white shirt"
            width="720"
            height="900"
            fetchPriority="high"
          />
          <figcaption>
            <span>Itahari, Nepal</span>
            <NepalClock compact showLocation={false} />
          </figcaption>
        </figure>
      </section>

      <div className="meta-row" aria-label="Quick facts">
        <div>
          <span>Based in</span>
          <strong>{identity.location}</strong>
        </div>
        <div>
          <span>Studying</span>
          <strong>BCA</strong>
        </div>
        <div>
          <span>Core stack</span>
          <strong>React · Node.js · MongoDB</strong>
        </div>
        <div>
          <span>Open to</span>
          <strong>{identity.openTo}</strong>
        </div>
      </div>

      <section className="chapter" aria-labelledby="work-title">
        <div className="section-head">
          <div>
            <p className="kicker">02 — Selected work</p>
            <h2 id="work-title">A few things I have shipped.</h2>
          </div>
          <a className="text-link" href="/projects">Full archive</a>
        </div>

        {lead && (
          <article className="work-feature">
            <a className="media" href={`/projects/${lead.id}`} aria-label={`Open the ${lead.title} case notes`}>
              <img src={imageSource(lead.preview)} alt="" />
            </a>
            <div className="work-copy">
              <p className="kicker">{lead.year} · {lead.context}</p>
              <h3><a href={`/projects/${lead.id}`}>{lead.title}</a></h3>
              <p>{lead.description}</p>
              <p className="tech-line">{lead.tech.slice(0, 4).join(" · ")}</p>
            </div>
          </article>
        )}

        <div className="work-pair">
          {pair.map((project) => (
            <article className="pair-card" key={project.id}>
              <a className="media" href={`/projects/${project.id}`} aria-label={`Open the ${project.title} case notes`}>
                <img src={imageSource(project.preview)} alt="" />
              </a>
              <p className="kicker">{project.year} · {project.category}</p>
              <h3><a href={`/projects/${project.id}`}>{project.title}</a></h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="chapter" aria-labelledby="about-teaser">
        <div className="split">
          <div>
            <p className="kicker">03 — A little about me</p>
            <h2 id="about-teaser">The person behind the interface.</h2>
          </div>
          <div className="prose">
            <p>{identity.summary}</p>
            <p>{identity.learning}</p>
            <p><a className="text-link" href="/about">Read the about page</a></p>
          </div>
        </div>
      </section>

      <section className="chapter" aria-labelledby="interests-title">
        <div className="section-head">
          <div>
            <p className="kicker">04 — Current interests</p>
            <h2 id="interests-title">What I am studying now.</h2>
          </div>
          <a className="text-link" href="/stack">Technology index</a>
        </div>
        <dl className="interest-list">
          {interests.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="close-invite" aria-labelledby="close-title">
        <p className="kicker">05 — Correspondence</p>
        <h2 id="close-title">If the work should feel considered, write.</h2>
        <div className="button-row">
          <a className="email-link" href={`mailto:${identity.email}`}>{identity.email}</a>
          <a className="button button--ghost" href="/contact">Contact page</a>
        </div>
      </section>
    </main>
  );
}
