import education from "../data/education.js";
import { identity, interests, timeline } from "../data/site.js";
import imageSource from "../lib/imageSource.js";

export default function About() {
  return (
    <main id="main">
      <h1>About</h1>
      <div className="prose" style={{ marginTop: "0.6rem" }}>
        <p>{identity.homeIntro}</p>
        <p>
          I like clean interfaces, readable code, and small interactions that make everyday software feel calm. When a project needs a server, I use Node.js and Express. When it needs memory, I use MongoDB. The <a href="/stack">stack page</a> lists the tools I actually use.
        </p>
      </div>

        <section className="section" aria-labelledby="journey-title">
          <h2 id="journey-title">The last three years</h2>
          <ol className="rows">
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

        <section className="section" aria-labelledby="learning-title">
          <h2 id="learning-title">Learning now</h2>
          <div className="rows">
            {interests.map((item) => (
              <div key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <div>
            <p className="note">I’m a BCA student in Itahari. Before that:</p>
            <div style={{ marginTop: "1rem" }}>
              {education.map((item) => (
                <div className="school-row" key={item.name}>
                  <img src={imageSource(item.image)} alt={item.alt} width="52" height="52" />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.stage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="music-title">
          <h2 id="music-title">On repeat</h2>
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
