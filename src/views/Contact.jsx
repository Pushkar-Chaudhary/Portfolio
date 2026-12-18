import { useState } from "react";
import { identity, socialChannels } from "../data/site.js";

export default function Contact() {
  const [submissionState, setSubmissionState] = useState("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(identity.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmissionState("sending");
    const form = event.currentTarget;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission rejected");
      form.reset();
      setSubmissionState("sent");
    } catch {
      setSubmissionState("error");
    }
  };

  return (
    <main className="page" id="main">
      <div className="contact-grid">
        <div>
          <p className="kicker">Contact · {identity.location}</p>
          <h1>Write when the idea is still forming.</h1>
          <p className="lead" style={{ marginTop: "1rem" }}>
            Questions, collaborations, and a simple hello all arrive in the same inbox. The form uses the existing Formspree endpoint.
          </p>
          <div className="direct-email">
            <a className="email-link" href={`mailto:${identity.email}`}>{identity.email}</a>
            <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
              {copiedEmail ? "Copied" : "Copy address"}
            </button>
          </div>
          <p className="missing-note">
            A résumé file is not in this project, so there is no download yet. The earlier site recorded the same gap.
          </p>

          <div className="channel-list" style={{ marginTop: "1.4rem" }}>
            {socialChannels.map((channel) => (
              <a className="channel-row" key={channel.name} href={channel.url} target="_blank" rel="noreferrer">
                <span className="channel-name">
                  <channel.icon aria-hidden="true" />
                  <strong>{channel.name}</strong>
                </span>
                <small>{channel.handle}</small>
              </a>
            ))}
          </div>
        </div>

        <form
          action="https://formspree.io/f/xwvnoegw"
          method="POST"
          className="contact-form"
          onSubmit={handleSubmit}
          aria-busy={submissionState === "sending"}
        >
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="_replyto" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="6" required />
          </div>
          <button className="button" type="submit" disabled={submissionState === "sending"}>
            {submissionState === "sending" ? "Sending…" : "Send message"}
          </button>
          {submissionState !== "idle" && (
            <p
              className={`submit-feedback feedback-${submissionState}`}
              role={submissionState === "error" ? "alert" : "status"}
            >
              {submissionState === "sent"
                ? "Thanks for reaching out. I’ll get back to you as soon as I can."
                : submissionState === "error"
                  ? `Delivery failed. Please email ${identity.email} directly.`
                  : "Sending…"}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
