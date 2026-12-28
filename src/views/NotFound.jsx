import Avatar from "../components/Avatar.jsx";

export default function NotFound() {
  return (
    <main id="main" className="lost">
      <div>
        <h1>Nothing here</h1>
        <p className="lead">The link may be old, or the address mistyped.</p>
        <p className="actions">
          <a className="button" href="/">Go home</a>
          <a className="text-link" href="/projects">See the projects</a>
        </p>
      </div>
      <Avatar sizes="152px" />
    </main>
  );
}
