import ProjectIndex from "../components/ProjectIndex.jsx";
import projects from "../data/projects.js";

export default function Projects() {
  return (
    <main id="main">
      <header className="page-head">
        <h1 className="display">Work</h1>
        <p className="lead">
          Eight projects, from a first exercise in 2024 to products built around how Nepal pays, reads and talks. Each has a case study with its architecture and the choices behind it.
        </p>
      </header>
      <section className="band band--flush" aria-label="All projects">
        <ProjectIndex projects={projects} />
      </section>
    </main>
  );
}
