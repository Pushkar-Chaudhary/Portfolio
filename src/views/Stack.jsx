import { stackGroups } from "../data/site.js";

export default function Stack() {
  return (
    <main id="main">
      <h1>Stack</h1>
      <p className="lead">The tools behind my projects and this site. Python is here because I’m learning it now.</p>
      {stackGroups.map((group) => (
        <section className="section" key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          <dl className="rows rows--tight">
            {group.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </main>
  );
}
