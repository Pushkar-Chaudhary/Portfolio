const KEY = "portfolio-visitor";
const STILL_HERE = 120_000;
let id;

/** A random id, so one person reading three pages counts once. */
export function visitorId() {
  if (id) return id;
  try {
    id = window.localStorage.getItem(KEY);
    if (!id) window.localStorage.setItem(KEY, (id = crypto.randomUUID()));
  } catch {
    id ||= crypto.randomUUID?.() ?? "";
  }
  return id;
}

/** Count this page view, then say "still here" while the tab is open. */
export function countVisit() {
  if (!/(^|\.)pushkarchaudhary\.com\.np$/.test(window.location.hostname) || navigator.webdriver) return;
  const send = (view) => fetch("/api/visitors", {
    method: "POST",
    headers: { "X-Visitor": visitorId(), "X-View": view ? "1" : "0" },
    keepalive: true,
  }).catch(() => {});
  send(true);
  window.setInterval(() => document.hidden || send(false), STILL_HERE);
}
