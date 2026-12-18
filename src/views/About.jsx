import NepalClock from "../components/NepalClock.jsx";
import education from "../data/education.js";
import { identity, interests, timeline } from "../data/site.js";
import imageSource from "../lib/imageSource.js";

export default function About() {
  return (
    <main className="page" id="main">
      <section className="about-open">
        <figure className="portrait">
          <span className="portrait-index">Itahari · NPT</span>
          <img
            src="/avatar.png"
            alt="Illustrated portrait of Pushkar Chaudhary"
            width="720"
            height="900"
          />
          <figcaption>
            <span>{identity.handle}</span>
            <NepalClock compact showLocation={false} />
          </figcaption>
        </figure>
        <div>
          <p className="kicker">About · {identity.location}</p>
          <h1>A developer who cares how software feels.</h1>
          <div className="prose">
            <p>{identity.summary}</p>
            <p>{identity.homeIntro}</p>
            <p>{identity.learning}</p>
          </div>
          <div className="fact-row" style={{ marginTop: "1.4rem" }}>
            <div><span>Based in</span><strong>{identity.region}</strong></div>
            <div><span>Studying</span><strong>BCA</strong></div>
            <div><span>Core stack</span><strong>React · Node · MongoDB</strong></div>
          </div>
        </div>
      </section>

      <section className="about-block" aria-labelledby="background-title">
        <p className="kicker">Background</p>
        <h2 id="background-title">School, then the web.</h2>
        <div className="prose">
          <p>
            I am a BCA student from Itahari, Nepal. The schools below are the ones already recorded on this site. I have not written a longer biography than that.
          </p>
        </div>
        <div className="school-list" id="education">
          {education.map((item) => (
            <article className="school-row" key={item.name}>
              <img src={imageSource(item.image)} alt={item.alt} width="84" height="84" />
              <div>
                <p className="meta-label">{item.stage}</p>
                <h3>{item.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="journey-title">
        <p className="kicker">Journey into technology</p>
        <h2 id="journey-title">Three years, written plainly.</h2>
        <ol className="timeline">
          {timeline.map((entry) => (
            <li key={entry.year}>
              <span className="year">{entry.year}</span>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-block" aria-labelledby="approach-title">
        <p className="kicker">Approach</p>
        <h2 id="approach-title">Calm interfaces, readable code.</h2>
        <div className="prose">
          <p>
            I focus on clean interfaces, readable code, and the details that make everyday software feel calm and reliable. The same attention shows up in responsive layouts, light and dark themes, and the small interactions on the apps I ship.
          </p>
          <p>
            When a project needs a server, I use Node.js and Express. When it needs memory, I use MongoDB. The <a href="/stack">technology index</a> lists the tools that are actually in use. I do not publish proficiency percentages.
          </p>
        </div>
      </section>

      <section className="about-block" aria-labelledby="learning-title">
        <p className="kicker">Interests and current learning</p>
        <h2 id="learning-title">Where the attention is going.</h2>
        <dl className="interest-list">
          {interests.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
        <div className="prose" style={{ marginTop: "1.2rem" }}>
          <p>
            The nearest documented direction is the 2026 note above: more UI precision, more depth with React, Express, and MongoDB, and further AI features in Career Sathi. Ambitions beyond that have not been written down here.
          </p>
        </div>
      </section>

      <section className="about-block" aria-labelledby="music-title">
        <p className="kicker">Off the clock</p>
        <h2 id="music-title">Favorite music</h2>
        <p className="prose">The Man Who Can’t Be Moved by The Script.</p>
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
