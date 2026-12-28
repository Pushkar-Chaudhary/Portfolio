import Avatar from "../components/Avatar.jsx";
import Console from "../components/Console.jsx";
import ElasticName from "../components/ElasticName.jsx";
import StackList from "../components/StackList.jsx";
import WorkIndex from "../components/WorkIndex.jsx";
import projects from "../data/projects.js";

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-label="Introduction">
        <h1 className="hero-name">
          <span className="sr-only">Pushkar Chaudhary</span>
          <span aria-hidden="true">
            <ElasticName text="Pushkar" width={88} />
            <ElasticName text="Chaudhary" width={88} />
          </span>
        </h1>
        <div className="hero-copy">
          <p className="lead">Full-stack developer in Itahari, Nepal. I build the whole product, from the screen down to the server.</p>
          <p className="actions">
            <a className="button" href="/projects">See the work</a>
            <a className="text-link" href="/contact">Get in touch</a>
          </p>
        </div>
        <Avatar sizes="(max-width: 860px) 60vw, 36rem" eager />
      </section>

      <section className="band" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        <WorkIndex projects={projects} />
      </section>

      <section className="band" aria-labelledby="play-title">
        <h2 id="play-title">Play</h2>
        <Console />
      </section>

      <section className="band about-teaser" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">A developer in Itahari</h2>
          <p className="lead">
            I study computer applications and build websites, online shops and custom software for people and businesses in Itahari, across Sunsari and online.
          </p>
          <p className="actions">
            <a className="text-link" href="/about">About me</a>
            <a className="text-link" href="/services">How I can help</a>
          </p>
        </div>
        <StackList />
      </section>
    </main>
  );
}
