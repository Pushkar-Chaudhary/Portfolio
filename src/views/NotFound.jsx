import HangingWord from "../components/HangingWord.jsx";

export default function NotFound() {
  return (
    <main id="main">
      <HangingWord word="notFound" label="404, written in Devanagari numerals">
        <div className="on-ledge">
          <div className="ledge-copy">
            <h1>This page doesn’t exist</h1>
            <p className="lead">
              The link may be old, or the address mistyped. <a className="text-link" href="/">Go home</a>
            </p>
          </div>
        </div>
      </HangingWord>
    </main>
  );
}
