import avatarSmall from "../assets/web/avatar-448.webp";
import avatar from "../assets/web/avatar-896.webp";
import education from "../data/education.js";
import { learning, timeline } from "../data/site.js";

export default function About() {
  return (
    <main id="main">
      <header className="page-head about-head">
        <div>
          <h1 className="display">I build the whole thing</h1>
          <p className="lead">
            I’m Pushkar Chaudhary, a full-stack developer and BCA student in Itahari, a city in Sunsari district in the east of Nepal.
          </p>
        </div>
        <img
          className="avatar"
          src={avatar}
          srcSet={`${avatarSmall} 448w, ${avatar} 896w`}
          sizes="(max-width: 860px) 60vw, 34vw"
          width="896"
          height="1200"
          alt="3D illustration of Pushkar sitting cross-legged in a white polo shirt"
          fetchPriority="high"
        />
      </header>

      <section className="band about-story" aria-label="How I work">
        <p className="statement">Every screen makes a promise that something underneath has to keep.</p>
        <div className="prose">
          <p>
            A button that says “Saved” is only honest if the server agreed, the record was written and the person was allowed to write it. I got interested in software through screens, and followed that promise down until I was working on all of it.
          </p>
          <p>
            So I start with the problem and draw the whole building before I decorate a room: who uses it, what it must remember, what happens when a service goes down. Then I build it in thin slices that work from top to bottom.
          </p>
          <p>
            Much of what I make begins with something ordinary here. The chautari became <a href="/projects/aafno-kura">Aafno Kura</a>. Paying by eSewa QR became <a href="/projects/getmechiya">GetMeChiya</a>. Not knowing what to study next became <a href="/projects/career-sathi">Career Sathi</a>.
          </p>
        </div>
      </section>

      <section className="band split" aria-labelledby="journey">
        <h2 id="journey">The path so far</h2>
        <ol className="journey">
          {timeline.map((entry) => (
            <li key={entry.year}>
              <span className="journey-year display">{entry.year}</span>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band split" aria-labelledby="learning">
        <h2 id="learning">Learning now</h2>
        <dl className="pairs">
          {learning.map((item) => (
            <div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>
          ))}
        </dl>
      </section>

      <section className="band split" id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div>
          <p>I’m studying for a BCA, a bachelor’s in computer applications, in Itahari. Before that:</p>
          <ul className="schools">
            {education.map((item) => (
              <li key={item.name}>
                <img src={item.image} alt={item.alt} width="52" height="52" loading="lazy" />
                <div><h3>{item.name}</h3><p>{item.stage}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band split" aria-labelledby="music">
        <h2 id="music">On repeat</h2>
        <div className="music-frame">
          <iframe
            title="The Man Who Can’t Be Moved by The Script on Spotify"
            src="https://open.spotify.com/embed/track/3nqqDo8CcCLke3ZoTgiOKf?utm_source=generator"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </div>
      </section>
    </main>
  );
}
