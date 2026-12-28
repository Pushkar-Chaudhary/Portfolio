import { useRef, useState } from "react";
import { createReader, open, seal } from "./envelope.js";

const LIMIT = 140;
const shorten = (text) => (text.length > 56 ? `${text.slice(0, 56)}…` : text);

export default function EnvelopeDemo() {
  const readers = useRef(null);
  const [text, setText] = useState("Tea at four?");
  const [message, setMessage] = useState(null);
  const [results, setResults] = useState({});
  const [state, setState] = useState("idle");

  const encrypt = async (event) => {
    event.preventDefault();
    setState("working");
    try {
      readers.current ??= Object.fromEntries(await Promise.all(
        ["you", "friend", "server"].map(async (name) => [name, await createReader()]),
      ));
      const { you, friend } = readers.current;
      setMessage(await seal(text, { you, friend }));
      setResults({});
      setState("idle");
    } catch {
      setState("unsupported");
    }
  };

  const read = async (name) => {
    let result;
    try {
      result = { ok: true, text: await open(message, message.wrappedKeys.friend, readers.current[name].privateKey) };
    } catch {
      result = { ok: false, text: "Cannot open it. This key does not fit." };
    }
    setResults((current) => ({ ...current, [name]: result }));
  };

  return (
    <div className="demo">
      <form method="dialog" className="demo-row" onSubmit={encrypt}>
        <label className="field">
          <span>Your message</span>
          <input value={text} maxLength={LIMIT} required onChange={(event) => setText(event.target.value)} />
        </label>
        <button className="button" type="submit" disabled={state === "working"}>
          {state === "working" ? "Making keys…" : "Encrypt"}
        </button>
      </form>
      {state === "unsupported" && (
        <p role="alert">This browser does not offer Web Crypto here, so the demo cannot run.</p>
      )}
      {message && (
        <div className="demo-out" aria-live="polite">
          <h4>What the server stores</h4>
          <dl className="demo-code">
            <div><dt>ciphertext</dt><dd>{shorten(message.ciphertext)}</dd></div>
            <div><dt>iv</dt><dd>{message.iv}</dd></div>
            <div><dt>key for you</dt><dd>{shorten(message.wrappedKeys.you)}</dd></div>
            <div><dt>key for friend</dt><dd>{shorten(message.wrappedKeys.friend)}</dd></div>
          </dl>
          <div className="demo-readers">
            {[["friend", "Open it as your friend"], ["server", "Open it as the server"]].map(([name, label]) => (
              <div key={name}>
                <button type="button" className="button button--line" onClick={() => read(name)}>{label}</button>
                <p data-ok={results[name]?.ok}>{results[name]?.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
