import { useRef } from "react";
import useVisitors from "../hooks/useVisitors.js";

const countries = new Intl.DisplayNames("en", { type: "region" });
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function ago(at) {
  const minutes = Math.round((Date.now() - at) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return relative.format(-minutes, "minute");
  if (minutes < 1440) return relative.format(-Math.round(minutes / 60), "hour");
  return relative.format(-Math.round(minutes / 1440), "day");
}
const number = new Intl.NumberFormat("en");
const people = (count) => `${number.format(count)} ${count === 1 ? "person" : "people"}`;
const views = (count) => `${number.format(count)} page ${count === 1 ? "view" : "views"}`;

/** Quiet lines for the footer. It says nothing until there is a figure. */
export function VisitorsNow() {
  const line = useRef(null);
  const { status, data } = useVisitors(line);
  return (
    <span ref={line} className="visitors-now">
      {status === "live" && data.active > 0 && <a href="/dashboard#visitors"><i className="live-dot" aria-hidden="true" />{people(data.active)} here now</a>}
      {data?.last && <span>Last visitor from {countries.of(data.last.country)}</span>}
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
    ["Last visitor from", data?.last && countries.of(data.last.country), data && (data.last ? ago(data.last.at) : "Nobody else yet")],
  ];

  return (
    <section className="telemetry-block" id="visitors" ref={section} aria-labelledby="visitors-heading" hidden={status === "off" && !import.meta.env.DEV}>
      <div>
        <h2 id="visitors-heading" className="telemetry-block-title">Visitors, live</h2>
        <p className="dash-activity-copy">
          People on this site, counted without cookies, names or IP addresses. Updates every 20 seconds.
        </p>
      </div>
      {status === "off" || (status === "failed" && !data) ? (
        <p role="status">{status === "off" ? "Not set up yet: run supabase/migrations/20261228000000_visits.sql in Supabase. Only you see this, while developing." : "The live numbers aren’t available right now."}</p>
      ) : (
        <dl className="waka-metrics-row visitor-figures">
          {figures.map(([label, value, note], index) => (
            <div className="waka-metric-card" key={label}>
              <dt className="waka-metric-label">{index === 0 && status === "live" && <i className="live-dot" aria-hidden="true" />}{label}</dt>
              <dd className="waka-metric-value">{typeof value === "number" ? number.format(value) : value ?? "–"}</dd>
              <dd className="waka-metric-sub">{note || "Loading"}</dd>
            </div>
          ))}
        </dl>
      )}
      {status === "failed" && data && <p className="note" role="status">Couldn’t refresh just now. These are the last numbers I got.</p>}
    </section>
  );
}
