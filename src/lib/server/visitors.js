const SITES = ["pushkarchaudhary.com.np", "www.pushkarchaudhary.com.np"];
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

async function call(name, values) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) throw Object.assign(new Error("Supabase is not configured."), { missing: true });
  const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(8000),
  });
  if (response.ok) return response.status === 204 ? null : response.json();
  const { code, message } = await response.json().catch(() => ({}));
  // PGRST202: the functions from supabase/migrations have not been created yet.
  throw Object.assign(new Error(message || `HTTP ${response.status}`), { missing: code === "PGRST202" });
}

/** POST counts a visit to the real site; GET returns the numbers. */
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const id = req.headers["x-visitor"];
  const visitor = UUID.test(id ?? "") ? id : null;
  try {
    if (req.method === "GET") return res.status(200).json(await call("visitor_numbers", { p_me: visitor }));

    if (!visitor) return res.status(400).json({ error: "Unknown visitor." });
    const counts = SITES.includes(req.headers.host) && !BOT.test(req.headers["user-agent"] ?? "bot");
    if (counts) {
      const country = req.headers["x-vercel-ip-country"];
      await call("record_visit", {
        p_visitor: visitor,
        p_country: /^[A-Z]{2}$/.test(country ?? "") ? country : null,
        p_view: req.headers["x-view"] === "1",
      });
    }
    return res.status(200).json({ counted: counts });
  } catch (error) {
    if (error.missing) return res.status(200).json({ code: "not_ready" });
    console.error("Visitors:", error.message);
    return res.status(502).json({ error: "Visitor numbers are unavailable." });
  }
}
