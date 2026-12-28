import { useState } from "react";
import HangingWord from "../components/HangingWord.jsx";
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
    <main id="main" className="greeting-page">
      <HangingWord word="greeting" label="Namaste, written in Devanagari" />
      <div className="greeting-copy">
        <h1 className="display">Say what you want to build</h1>
        <p className="lead">I’m open to freelance projects, internships and collaborations, in Itahari or online. A simple hello is welcome too.</p>
      </div>

      <div className="contact-grid">

      <section aria-labelledby="direct-title">
        <h2 id="direct-title">Directly</h2>
        <dl className="pairs">
          <div>
            <dt>Email</dt>
            <dd className="links">
              <a className="text-link" href={`mailto:${identity.email}`}>{identity.email}</a>
              <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
                {copiedEmail ? "Copied" : "Copy"}
              </button>
            </dd>
          </div>
          {socialChannels.map((channel) => (
            <div key={channel.name}>
              <dt>{channel.name}</dt>
              <dd><a className="text-link" href={channel.url} target="_blank" rel="me noreferrer">{channel.handle}</a></dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="form-title">
        <h2 id="form-title">Or send a message</h2>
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
      </section>
      </div>
    </main>
  );
}
