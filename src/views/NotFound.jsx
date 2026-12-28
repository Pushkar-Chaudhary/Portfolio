import HangingWord from "../components/HangingWord.jsx";

export default function NotFound() {
  return (
    <main id="main" className="greeting-page">
      <HangingWord word="notFound" label="404, written in Devanagari numerals" />
      <div className="greeting-copy">
        <h1 className="display">Nothing on this floor</h1>
        <p className="lead">The link may be old, or the address mistyped.</p>
        <p className="actions">
          <a className="button" href="/">Go home</a>
          <a className="text-link" href="/projects">See the work</a>
        </p>
      </div>
    </main>
  );
}
