import { languages, storeys, workbench } from "../data/site.js";

const Pairs = ({ items }) => (
  <dl className="pairs">
    {items.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>)}
  </dl>
);

export default function Stack() {
  return (
    <main id="main">
      <header className="page-head">
        <h1 className="display">The stack, floor by floor</h1>
        <p className="lead">Only tools I have used in something real, with a note on where. The projects are the proof.</p>
      </header>
      <div className="tower">
        {storeys.map((storey) => (
          <section key={storey.id} className={`tower-floor plate--${storey.id}`} aria-labelledby={storey.id}>
            <div>
              <h2 className="display" id={storey.id}>{storey.name}</h2>
              <p>{storey.practice}</p>
            </div>
            <Pairs items={storey.tools} />
          </section>
        ))}
      </div>
      <section className="band split" aria-labelledby="languages">
        <h2 id="languages">Languages</h2>
        <Pairs items={languages} />
      </section>
      <section className="band split" aria-labelledby="workbench">
        <h2 id="workbench">On the workbench</h2>
        <Pairs items={workbench} />
      </section>
    </main>
  );
}
