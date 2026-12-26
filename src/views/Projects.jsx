import ProjectRow from "../components/ProjectRow.jsx";
import projects from "../data/projects.js";

export default function Projects() {
  return (
    <main id="main">
      <h1>Projects</h1>
      <p className="lead">Things I’ve built and shipped. Open one for notes, screenshots, and links.</p>
      <div className="project-list page-gap">
        {projects.map((project, index) => <ProjectRow key={project.id} project={project} eager={index < 4} />)}
      </div>
    </main>
  );
}
