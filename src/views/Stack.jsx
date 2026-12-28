import Crumbs from "../components/Crumbs.jsx";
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
        <Crumbs name="Stack" />
        <h1>The stack, layer by layer</h1>
        <p className="lead">Only tools I have used in something real, with a note on where. The projects are the proof.</p>
      </header>
      {storeys.map((part) => (
        <section key={part.id} className="band" aria-labelledby={part.id}>
          <h2 id={part.id}>{part.name}</h2>
          <p className="part-text">{part.text}</p>
          <Pairs items={part.tools} />
        </section>
      ))}
      <section className="band" aria-labelledby="languages">
        <h2 id="languages">Languages</h2>
        <Pairs items={languages} />
      </section>
      <section className="band" aria-labelledby="workbench">
        <h2 id="workbench">On the workbench</h2>
        <Pairs items={workbench} />
      </section>
    </main>
  );
}
