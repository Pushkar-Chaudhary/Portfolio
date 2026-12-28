import { useEffect, useRef, useState } from "react";
import Shot from "./Shot.jsx";

/**
 * Project names beside one picture. The picture follows the name you point at,
 * focus, or (without a mouse) scroll to.
 */
export default function WorkIndex({ projects }) {
  const list = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (min-width: 861px)").matches) return undefined;
    const read = () => {
      const line = window.innerHeight * 0.66;
      const distances = [...list.current.children].map((item) => {
        const box = item.getBoundingClientRect();
        return Math.abs((box.top + box.bottom) / 2 - line);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  return (
    <div className="work-index">
      <div className="work-view" aria-hidden="true">
        {projects.map((project, index) => (
          <Shot key={project.id} className={index === active ? "is-active" : undefined} image={project.gallery[0]} sizes="(max-width: 860px) 100vw, 46vw" decorative />
        ))}
      </div>
      <ul ref={list}>
        {projects.map((project, index) => (
          <li key={project.id} data-active={index === active}>
            <a href={`/projects/${project.id}`} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <span className="work-name">{project.title}</span>
              <span className="work-kind">{project.kind}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
