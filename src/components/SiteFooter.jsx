import NepalClock from "./NepalClock.jsx";
import { identity, socialChannels } from "../data/site.js";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-social">
        {socialChannels.map((channel) => (
          <a key={channel.name} href={channel.url} target="_blank" rel="me noreferrer">{channel.name}</a>
        ))}
        <a href={`mailto:${identity.email}`}>Email</a>
      </div>
      <p>{identity.location}. <NepalClock /></p>
    </footer>
  );
}
