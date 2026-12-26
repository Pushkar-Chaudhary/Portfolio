import HangingWord from "../components/HangingWord.jsx";
import ProjectRow from "../components/ProjectRow.jsx";
import projects from "../data/projects.js";
import { identity, interests, socialChannels } from "../data/site.js";

export default function Home() {
  return (
    <main id="main">
      <HangingWord word="name" label="Pushkar, written in Devanagari">
        <div className="on-ledge">
          <div className="ledge-copy">
            <h1>Pushkar Chaudhary</h1>
            <p className="lead">
              Frontend developer and BCA student in {identity.location}. I design and build web applications with React, Node.js, and MongoDB.
            </p>
          </div>
          <div className="ledge-figure">
            <img src="/avatar.png" alt="3D illustration of Pushkar sitting cross-legged" width="896" height="1200" fetchPriority="high" />
          </div>
        </div>
      </HangingWord>

      <section className="section" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Projects</h2>
          <a className="text-link" href="/projects">All projects</a>
        </div>
        <div className="project-list">
          {projects.slice(0, 4).map((project) => <ProjectRow key={project.id} project={project} />)}
        </div>
      </section>

      <section className="section" aria-labelledby="learning-title">
        <h2 id="learning-title">Learning now</h2>
        <dl className="rows">
          {interests.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <h2 id="contact-title">Say hello</h2>
        <p>
          Email me at <a className="text-link" href={`mailto:${identity.email}`}>{identity.email}</a>, or find me here:
        </p>
        <p className="links" style={{ marginTop: "0.6rem" }}>
          {socialChannels.map((channel) => (
            <a className="text-link" key={channel.name} href={channel.url} target="_blank" rel="noreferrer">{channel.name}</a>
          ))}
        </p>
      </section>
    </main>
  );
}
