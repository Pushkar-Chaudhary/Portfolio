import { useEffect, useRef } from "react";
import PixelIcon from "./PixelIcon.jsx";

/**
 * The projects as plain links. The one you point at, focus, or scroll to on a
 * phone is handed to `onShow`, which puts it on the monitor.
 */
export default function ProjectList({ projects, shown, onShow }) {
  const list = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 700px)").matches) return undefined;
    const read = () => {
      const line = window.innerHeight * 0.68;
      const items = [...list.current.children].map((item) => item.getBoundingClientRect());
      const index = items.findIndex((box) => box.top <= line && box.bottom > line);
      onShow(window.scrollY > 40 && index >= 0 ? index : null);
    };
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [onShow]);

  const mouse = (index) => (event) => event.pointerType === "mouse" && onShow(index);
  return (
    <ul className="project-list" ref={list} onPointerLeave={mouse(null)}>
      {projects.map((project, index) => (
        <li key={project.id} data-shown={shown === index}>
          <a href={`/projects/${project.id}`} onPointerEnter={mouse(index)} onFocus={() => onShow(index)} onBlur={() => onShow(null)}>
            <span><PixelIcon name="folder" />{project.title}</span>
            <small>{project.line}</small>
          </a>
        </li>
      ))}
    </ul>
  );
}
