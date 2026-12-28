import { storeys } from "../data/site.js";

/** The project's real architecture, layer by layer. */
export function StoreyTable({ project }) {
  return (
    <dl className="storey-table">
      {storeys.filter((storey) => project.storeys[storey.id]).map((storey) => (
        <div key={storey.id}>
          <dt>{storey.name}</dt>
          <dd>{project.storeys[storey.id]}</dd>
        </div>
      ))}
    </dl>
  );
}
