import { useRef } from "react";
import useVisitors from "../hooks/useVisitors.js";

const number = new Intl.NumberFormat("en");
const people = (count) => `${number.format(count)} ${count === 1 ? "person" : "people"}`;
const views = (count) => `${number.format(count)} page ${count === 1 ? "view" : "views"}`;

/** One quiet line for the footer. It says nothing until there is a figure. */
export function VisitorsNow() {
  const line = useRef(null);
  const { status, data } = useVisitors(line);
  return (
    <span ref={line} className="visitors-now">
      {status === "live" && data.active > 0 && <a href="/dashboard#visitors"><i className="live-dot" aria-hidden="true" />{people(data.active)} here now</a>}
    </span>
  );
}

export default function Visitors() {
  const section = useRef(null);
  const { status, data } = useVisitors(section);
  const figures = [
    ["Here now", data?.active, "In the last 5 minutes"],
    ["Today", data?.today.visitors, data && views(data.today.views)],
    ["Last 30 days", data?.month.visitors, data && views(data.month.views)],
  ];

  return (
    <section className="telemetry-block" id="visitors" ref={section} aria-labelledby="visitors-heading">
      <div>
        <h2 id="visitors-heading" className="telemetry-block-title">Visitors, live</h2>
        <p className="dash-activity-copy">
          People on this site, counted by <a href="https://umami.is" target="_blank" rel="noreferrer">Umami</a> without cookies. Updates every 20 seconds.
        </p>
      </div>
      {status === "off" || (status === "failed" && !data) ? (
        <p role="status">The live numbers aren’t available right now.</p>
      ) : (
        <dl className="waka-metrics-row">
          {figures.map(([label, value, note], index) => (
            <div className="waka-metric-card" key={label}>
              <dt className="waka-metric-label">{index === 0 && status === "live" && <i className="live-dot" aria-hidden="true" />}{label}</dt>
              <dd className="waka-metric-value">{value === undefined ? "–" : number.format(value)}</dd>
              <dd className="waka-metric-sub">{note || "Loading"}</dd>
            </div>
          ))}
        </dl>
      )}
      {status === "failed" && data && <p className="note" role="status">Couldn’t refresh just now. These are the last numbers I got.</p>}
    </section>
  );
}
