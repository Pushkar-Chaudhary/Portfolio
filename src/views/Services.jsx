import { identity, process, questions, services } from "../data/site.js";

export default function Services() {
  return (
    <main id="main">
      <header className="page-head">
        <h1>Web and software development in Itahari</h1>
        <p className="lead">
          I’m a full-stack developer based in Itahari, Sunsari. I build websites and web applications for local businesses, schools and people with an idea, and I work online with clients anywhere.
        </p>
        <p className="actions">
          <a className="button" href={identity.bookingUrl} target="_blank" rel="noopener noreferrer">Book a project call</a>
          <a className="text-link" href="/contact#message">Send a message</a>
        </p>
      </header>

      <section className="band" aria-labelledby="build">
        <h2 id="build">What I can build for you</h2>
        <div className="offers">
          {services.map((service) => (
            <article key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              {service.link && <p><a className="text-link" href={service.link.path}>{service.link.label}</a></p>}
            </article>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="why">
        <h2 id="why">One person, top to bottom</h2>
        <div className="prose">
          <p>
            Small projects often stall between a designer, a developer and whoever set up the hosting. I handle all of it, so when something breaks there is one person to call and nobody to blame.
          </p>
          <p>
            You own the result: the domain, the accounts and the code. If you later hire someone else, they can pick it up.
          </p>
        </div>
      </section>

      <section className="band" aria-labelledby="process">
        <h2 id="process">How it goes</h2>
        <ol className="steps">
          {process.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </ol>
      </section>

      <section className="band" aria-labelledby="questions">
        <h2 id="questions">Questions people ask</h2>
        <div className="questions">
          {questions.map(({ q, a }) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
    </main>
  );
}
