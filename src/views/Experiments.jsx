import HangingWord from "../components/HangingWord.jsx";
import { demos } from "../demos/index.jsx";

export default function Experiments() {
  return (
    <main id="main">
      <header className="page-head">
        <h1>Please touch</h1>
        <p className="lead">Working pieces lifted out of my projects, small enough to try in a minute. Everything here runs in your browser. There is a small game on the <a href="/">home page</a>.</p>
      </header>

      {Object.entries(demos).map(([key, demo]) => (
        <section className="band" key={key} aria-labelledby={key}>
          <h2 id={key}>{demo.title}</h2>
          <p>{demo.text}</p>
          <p><a className="text-link" href={demo.project.path}>Used in {demo.project.name}</a></p>
          <demo.Component />
        </section>
      ))}

      <section className="band" aria-labelledby="letters">
        <h2 id="letters">Letters that hang from their own line</h2>
        <p>Devanagari letters hang from a headline, so here they really do. Brush past them, or tap one. The outlines come from the Anek typeface and swing as separate pendulums.</p>
        <HangingWord word="greeting" label="Namaste, written in Devanagari" />
      </section>

      <section className="band" aria-labelledby="snake">
        <h2 id="snake">A snake that eats my commits</h2>
        <p>It lives on the activity page and works its way through a year of GitHub contributions.</p>
        <p><a className="text-link" href="/dashboard">Go and watch it</a></p>
      </section>
    </main>
  );
}
