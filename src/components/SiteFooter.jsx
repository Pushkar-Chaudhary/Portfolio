import NepalClock from "./NepalClock.jsx";
import { VisitorsNow } from "./Visitors.jsx";
import { footerItems, identity, navItems, socialChannels } from "../data/site.js";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        <a className="text-link" href={`mailto:${identity.email}`}>{identity.email}</a><br />
        {identity.location}<br />
        <NepalClock />
        <VisitorsNow />
      </p>
      <nav aria-label="Footer">
        {[...navItems, ...footerItems].map((item) => <a key={item.path} href={item.path}>{item.name}</a>)}
      </nav>
      <div className="footer-social">
        {socialChannels.map((channel) => (
          <a key={channel.name} href={channel.url} target="_blank" rel="me noreferrer">{channel.name}</a>
        ))}
      </div>
    </footer>
  );
}
