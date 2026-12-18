import { stackGroups } from "../data/site.js";

export default function Stack() {
  return (
    <main className="page" id="main">
      <header className="page-intro">
        <div>
          <p className="kicker">Technology index</p>
          <h1>Tools in use. <em>No</em> scores.</h1>
        </div>
        <p>
          Only technologies already named in this portfolio: the project stack, the about page, and the site’s own tools. Python is listed because it is currently being learned. Nothing here is a proficiency percentage.
        </p>
      </header>

      {stackGroups.map((group, groupIndex) => (
        <section className="stack-group" key={group.id} aria-labelledby={group.id}>
          <header>
            <h2 id={group.id}>
              <span className="index-no">{String(groupIndex + 1).padStart(2, "0")} </span>
              {group.title}
            </h2>
            <p>{group.note}</p>
          </header>
          <div>
            {group.items.map((item) => (
              <div className="stack-row" key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
