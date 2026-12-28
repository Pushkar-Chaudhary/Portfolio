import NepalClock from "./NepalClock.jsx";
import { VisitorsNow } from "./Visitors.jsx";
import { footerItems, identity, socialChannels } from "../data/site.js";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        {identity.location}<br />
        <NepalClock />
        <VisitorsNow />
      </p>
      <nav aria-label="More pages">
        {footerItems.map((item) => <a key={item.path} href={item.path}>{item.name}</a>)}
      </nav>
      <div className="footer-social">
        {socialChannels.map((channel) => (
          <a key={channel.name} href={channel.url} target="_blank" rel="me noreferrer">{channel.name}</a>
        ))}
      </div>
    </footer>
  );
}
