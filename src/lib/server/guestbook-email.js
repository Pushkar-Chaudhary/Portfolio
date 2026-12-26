import nodemailer from "nodemailer";

const OWNER_EMAIL = "pushkarchaudhary256@gmail.com";

function json(res, status, body) {
  res.status(status);
  res.setHeader("Content-Type", "application/json");
  return res.json(body);
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return json(res, 405, { error: "Method not allowed." });
  }

  const gmailUser = String(process.env.GMAIL_USER || "").trim();
  const gmailAppPassword = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
  const gmailFromName = String(process.env.GMAIL_FROM_NAME || "Pushkar Chaudhary").trim();
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!gmailUser || !gmailAppPassword || !supabaseUrl || !supabaseAnonKey) {
    return json(res, 503, { error: "Guestbook email delivery is not configured." });
  }

  let body = req.body;
  if (!body) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    try {
      body = JSON.parse(Buffer.concat(
        chunks.map((item) => Buffer.isBuffer(item) ? item : Buffer.from(item)),
      ).toString("utf8"));
    } catch {
      return json(res, 400, { error: "Invalid JSON." });
    }
  }

  const accessToken = req.headers?.authorization?.replace(/^Bearer\s+/i, "");
  if (!accessToken) {
    return json(res, 401, { error: "Authentication required." });
  }

  let authResponse;
  try {
    authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch {
    return json(res, 502, { error: "Could not verify the guestbook session." });
  }

  if (!authResponse.ok) {
    return json(res, 401, { error: "Invalid or expired guestbook session." });
  }

  const user = await authResponse.json();
  const recipient = String(body.email || "").trim();
  const displayName = String(body.displayName || "").trim().slice(0, 80);

  if (!recipient || recipient.toLowerCase() !== String(user.email || "").trim().toLowerCase()) {
    return json(res, 403, { error: "Email recipient does not match the signed-in account." });
  }

  const safeName = displayName || "Guest";
  const subject = "Thanks for signing my guestbook";
  const text = `Hi ${safeName},\n\nThank you for leaving a message in my portfolio guestbook. I appreciate you stopping by and taking the time to say hello.\n\nBest,\nPushkar Chaudhary\n${OWNER_EMAIL}`;
  const html = `<p>Hi ${escapeHtml(safeName)},</p>
<p>Thank you for leaving a message in my portfolio guestbook. I appreciate you stopping by and taking the time to say hello.</p>
<p>Best,<br><strong>Pushkar Chaudhary</strong><br><a href="mailto:${OWNER_EMAIL}">${OWNER_EMAIL}</a></p>`;

  const mailTransport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    pool: true,
    maxConnections: 1,
    maxMessages: 100,
    rateDelta: 1000,
    rateLimit: 2,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    await mailTransport.sendMail({
      from: { name: gmailFromName, address: gmailUser },
      to: recipient,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("Gmail guestbook email failed", error.message);
    return json(res, 502, { error: "The thank-you email could not be delivered." });
  }

  return json(res, 200, { sent: true });
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
