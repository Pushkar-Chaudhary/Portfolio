import { identity, navItems, references, socialChannels } from "../data/site.js";

const extraLinks = [
  { name: "Guestbook", path: "/guestbook" },
  { name: "Activity", path: "/dashboard" },
  { name: "Feedback", path: "https://feedback.fish/265a18dcee38b3", external: true },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a className="footer-name" href="/">{identity.name}</a>
          <p>
            {identity.positioning} in {identity.location}. Building thoughtful software for the web.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2>Index</h2>
          {navItems.map((item) => (
            <a key={item.path} href={item.path}>{item.name}</a>
          ))}
        </nav>
        <nav aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          {socialChannels.slice(0, 3).map((channel) => (
            <a key={channel.name} href={channel.url} target="_blank" rel="noreferrer">
              <channel.icon aria-hidden="true" /> {channel.name}
            </a>
          ))}
          {extraLinks.map((item) => (
            <a
              key={item.name}
              href={item.path}
              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {identity.name} ({identity.handle})</span>
        <a href={`mailto:${identity.email}`}>{identity.email}</a>
      </div>
      <p className="references">
        Earlier references: {references.map(([name, url], index) => (
          <span key={url}>
            {index > 0 ? " · " : ""}
            <a href={url} target="_blank" rel="noreferrer">{name}</a>
          </span>
        ))}
      </p>
    </footer>
  );
}
