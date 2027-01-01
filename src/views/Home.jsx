import { useState } from "react";
import Desk from "../components/Desk.jsx";
import IdBadge from "../components/IdBadge.jsx";
import ProjectList from "../components/ProjectList.jsx";
import projects from "../data/projects.js";
import { identity } from "../data/site.js";
import useNepalTime from "../hooks/useNepalTime.js";

const featured = projects.filter((project) => project.featured);

export default function Home() {
  const now = useNepalTime();
  const [shown, setShown] = useState(null);
  return (
    <main id="main">
      <section className="home" aria-labelledby="home-title">
        <div className="home-hero">
          <div className="home-intro">
            <h1 id="home-title">Pushkar Chaudhary, Full-Stack Developer</h1>
            <p>I build complete web products from interface to database. {now && <>It’s {now.time} in Nepal and I’m {now.doing.line}.</>}</p>
          </div>
          <div className="home-badge">
            <IdBadge href="/about" />
          </div>
        </div>
        <Desk preview={shown === null ? null : featured[shown].gallery[0].small} />
        <div className="home-projects">
          <ProjectList projects={featured} shown={shown} onShow={setShown} />
          <a className="text-link" href="/projects">All projects</a>
        </div>
      </section>

      <section className="band" aria-labelledby="about-title">
        <h2 id="about-title">About me</h2>
        <div className="prose">
          <p>
            I’m a BCA student who got into software through screens, then followed it down to the server and the database. Most of what I make starts with something ordinary here: a chautari, a glass of chiya, not knowing what to study next.
          </p>
          <p><a href="/about">More about me</a></p>
        </div>
      </section>

      <section className="ruled" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <div className="prose">
          <p>I’m open to <a href="/services">freelance projects</a>, internships and collaborations, in Itahari or online. <a href={identity.bookingUrl} target="_blank" rel="noopener noreferrer">Book a project call</a>.</p>
          <p className="home-email"><a href={`mailto:${identity.email}`}>{identity.email}</a></p>
          <p><a href="/contact">Send a message instead</a></p>
        </div>
      </section>
    </main>
  );
}
