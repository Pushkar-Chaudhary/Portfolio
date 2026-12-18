export default function NotFound() {
  return (
    <main className="page not-found" id="main">
      <p className="kicker">404</p>
      <h1>This page was never set in type.</h1>
      <p>The address does not match a page in this edition.</p>
      <div className="button-row">
        <a className="button" href="/">Return home</a>
        <a className="text-link" href="/projects">Browse the archive</a>
      </div>
    </main>
  );
}
