const WEBSITE_ID = "8074f68d-46e2-4ff6-b3bf-61191b743bee";
const NEPAL_OFFSET = (5 * 60 + 45) * 60_000;
const DAY = 86_400_000;
const FRESH_FOR = 15_000;

// Umami allows 50 calls every 15 seconds, so visitors share one answer.
let saved = null;
let pending = null;

async function ask(path) {
  const base = process.env.UMAMI_API_ENDPOINT || "https://api.umami.is/v1";
  const response = await fetch(`${base}/websites/${process.env.UMAMI_WEBSITE_ID || WEBSITE_ID}/${path}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${process.env.UMAMI_API_KEY}` },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Umami answered with HTTP ${response.status}.`);
  return response.json();
}

/** Older versions of Umami wrap each figure as { value }. */
function count(figure) {
  const number = Number(figure?.value ?? figure);
  if (figure == null || !Number.isFinite(number)) throw new Error("Umami sent a figure I could not read.");
  return number;
}

async function load() {
  const now = Date.now();
  const midnight = Math.floor((now + NEPAL_OFFSET) / DAY) * DAY - NEPAL_OFFSET;
  const [active, today, month] = await Promise.all([
    ask("active"),
    ask(`stats?startAt=${midnight}&endAt=${now}`),
    ask(`stats?startAt=${now - 30 * DAY}&endAt=${now}`),
  ]);
  return {
    active: count(active.visitors ?? active.x),
    today: { visitors: count(today.visitors), views: count(today.pageviews) },
    month: { visitors: count(month.visitors), views: count(month.pageviews) },
    at: now,
  };
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!process.env.UMAMI_API_KEY) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ code: "not_configured" });
  }
  try {
    if (!saved || Date.now() - saved.at > FRESH_FOR) {
      pending ||= load().finally(() => { pending = null; });
      saved = await pending;
    }
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=15");
    return res.status(200).json(saved);
  } catch (error) {
    console.error("Umami:", error.message);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Visitor numbers are unavailable." });
  }
}
