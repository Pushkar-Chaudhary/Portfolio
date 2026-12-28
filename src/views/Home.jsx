import Ascent from "../components/Ascent.jsx";
import WorkIndex from "../components/WorkIndex.jsx";
import avatarSmall from "../assets/web/avatar-448.webp";
import avatar from "../assets/web/avatar-896.webp";
import projects from "../data/projects.js";

export default function Home() {
  return (
    <main id="main">
      <Ascent />

      <section className="band" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        <WorkIndex projects={projects} />
      </section>

      <section className="band about-teaser" aria-labelledby="about-title">
        <img
          className="avatar"
          src={avatar}
          srcSet={`${avatarSmall} 448w, ${avatar} 896w`}
          sizes="14rem"
          width="896"
          height="1200"
          alt="3D illustration of Pushkar sitting cross-legged in a white polo shirt"
          loading="lazy"
        />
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
      </section>
    </main>
  );
}
