import { useState } from "react";
import Desk from "../components/Desk.jsx";
import ProjectList from "../components/ProjectList.jsx";
import useNepalTime from "../hooks/useNepalTime.js";
import projects from "../data/projects.js";

export default function Home() {
  const now = useNepalTime();
  const [shown, setShown] = useState(null);
  return (
    <main id="main">
      <section className="home" aria-labelledby="home-title">
        <div className="home-intro">
          <h1 id="home-title">Pushkar Chaudhary builds whole products at this desk in Itahari.</h1>
          <p>Full-stack developer in Sunsari, Nepal, open to <a className="text-link" href="/services">freelance work</a>. {now && <>It’s {now.time} here and I’m {now.doing.line}.</>}</p>
        </div>
        <Desk preview={shown === null ? null : projects[shown].gallery[0].small} />
        <ProjectList projects={projects} shown={shown} onShow={setShown} />
      </section>
    </main>
  );
}
