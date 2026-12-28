import { useEffect, useRef, useState } from "react";

// The same order, attempts and waits as Career Sathi's ai.service.js.
const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.5-flash",
  "gemini-3.6-flash",
  "gemini-3.7-flash",
  "gemini-3.8-flash",
];
const ATTEMPTS = 3;
const waitAfter = (attempt) => 300 * 2 ** attempt;
const SPEED = 3; // shown three times faster than the real waits

export default function FallbackDemo() {
  const [busy, setBusy] = useState(() => new Set([0, 1]));
  const [badRequest, setBadRequest] = useState(false);
  const [run, setRun] = useState({ tries: [], outcome: "" });
  const [running, setRunning] = useState(false);
  const token = useRef(0);

  useEffect(() => () => {
    token.current = -1;
  }, []);

  const toggle = (index) => setBusy((current) => {
    const next = new Set(current);
    if (!next.delete(index)) next.add(index);
    return next;
  });

  const send = async () => {
    token.current += 1;
    const mine = token.current;
    const tries = MODELS.map(() => []);
    const show = (outcome = "") => setRun({ tries: tries.map((list) => [...list]), outcome });
    const pause = (ms) => new Promise((resolve) => {
      window.setTimeout(resolve, ms / SPEED);
    });
    setRunning(true);
    let outcome = "Every model stayed busy, so the person sees an error and can try again.";
    let waited = 0;

    search: for (let model = 0; model < MODELS.length; model += 1) {
      for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
        if (badRequest) {
          tries[model].push("rejected");
          outcome = "The request itself was wrong. Trying again would not help, so it stops at once.";
          break search;
        }
        if (!busy.has(model)) {
          tries[model].push("answered");
          outcome = `${MODELS[model]} answered${waited ? ` after ${(waited / 1000).toFixed(1)} seconds of waiting` : " straight away"}.`;
          break search;
        }
        tries[model].push("busy");
        show();
        waited += waitAfter(attempt);
        await pause(waitAfter(attempt));
        if (token.current !== mine) return;
      }
    }
    show(outcome);
    setRunning(false);
  };

  return (
    <div className="demo">
      <fieldset disabled={running}>
        <legend>Choose which models are overloaded</legend>
        <ol className="ladder">
          {MODELS.map((model, index) => (
            <li key={model}>
              <label>
                <input type="checkbox" checked={busy.has(index)} onChange={() => toggle(index)} />
                <span>{model}</span>
              </label>
              <span className="ladder-tries">
                {run.tries[index]?.map((result, attempt) => <i key={attempt} data-result={result}>{result}</i>)}
              </span>
            </li>
          ))}
        </ol>
        <label className="check">
          <input type="checkbox" checked={badRequest} onChange={(event) => setBadRequest(event.target.checked)} />
          <span>Send a malformed request instead</span>
        </label>
      </fieldset>
      <div className="demo-row">
        <button type="button" className="button" onClick={send} disabled={running}>{running ? "Trying…" : "Send a request"}</button>
        <p role="status">{run.outcome}</p>
      </div>
    </div>
  );
}
