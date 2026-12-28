import Shot from "./Shot.jsx";
import { storeys } from "../data/site.js";

/** The screenshot as the top layer of a pulled-apart stack. Decorative. */
export function ExplodedShot({ project, eager }) {
  const below = storeys.slice(1).filter((storey) => project.storeys[storey.id]);
  return (
    <div className="exploded" aria-hidden="true" style={{ "--floors": below.length }}>
      <div className="exploded-stack">
        {below.map((storey, index) => (
          <span key={storey.id} className={`plate plate--${storey.id}`} style={{ "--level": index + 1 }} />
        ))}
        <span className="plate plate--shot" style={{ "--level": 0 }}>
          <Shot image={project.gallery[0]} sizes="(max-width: 860px) 80vw, 44vw" decorative eager={eager} />
        </span>
      </div>
    </div>
  );
}

/** The project's real architecture, layer by layer. */
export function StoreyTable({ project }) {
  return (
    <dl className="storey-table">
      {storeys.filter((storey) => project.storeys[storey.id]).map((storey) => (
        <div key={storey.id} data-floor={storey.id}>
          <dt><i className={`swatch plate--${storey.id}`} aria-hidden="true" />{storey.name}</dt>
          <dd>{project.storeys[storey.id]}</dd>
        </div>
      ))}
    </dl>
  );
}
