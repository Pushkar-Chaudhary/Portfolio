import Crumbs from "../components/Crumbs.jsx";
import ProjectRows from "../components/ProjectRows.jsx";
import projects from "../data/projects.js";

export default function Projects() {
  return (
    <main id="main">
      <header className="page-head">
        <Crumbs name="Work" />
        <h1>Work</h1>
        <p className="lead">
          Eight projects, from a first exercise in 2024 to products built around how Nepal pays, reads and talks. Each has a case study.
        </p>
      </header>
      <section className="band" aria-label="All projects">
        <ProjectRows projects={projects} />
      </section>
    </main>
  );
}
