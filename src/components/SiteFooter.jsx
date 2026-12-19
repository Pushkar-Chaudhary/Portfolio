import { identity, navItems, socialChannels } from "../data/site.js";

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
        </nav>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {identity.name} ({identity.handle})</span>
        <a href={`mailto:${identity.email}`}>{identity.email}</a>
      </div>
    </footer>
  );
}
