import Avatar from "../components/Avatar.jsx";
import Cards from "../components/Cards.jsx";
import Console from "../components/Console.jsx";
import Desk from "../components/Desk.jsx";
import ProjectRows from "../components/ProjectRows.jsx";
import projects from "../data/projects.js";

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-label="Introduction">
        <div>
          <h1 className="hand hero-name">Pushkar Chaudhary</h1>
          <p className="hero-role">Full-stack developer in Itahari, Nepal</p>
          <p className="hero-copy">I build whole products, from the screen down to the server, for the way people here pay, read and talk.</p>
        </div>
        <Avatar sizes="152px" eager />
      </section>

      <Desk />

      <section className="band" aria-labelledby="about-title">
        <h2 id="about-title">A few things about me</h2>
        <Cards />
      </section>

      <section className="band" aria-labelledby="work-title">
        <div className="band-head">
          <h2 id="work-title">Featured work</h2>
          <a href="/projects">All work <span aria-hidden="true">→</span></a>
        </div>
        <ProjectRows projects={projects.slice(0, 5)} />
      </section>

      <section className="band" aria-labelledby="play-title">
        <h2 id="play-title">Take a break</h2>
        <Console />
      </section>
    </main>
  );
}
