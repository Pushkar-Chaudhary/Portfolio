import NepalClock from "./NepalClock.jsx";
import { footerItems, identity, navItems, socialChannels } from "../data/site.js";

export default function SiteFooter({ quiet = false }) {
  return (
    <footer className="site-footer">
      {!quiet && (
        <div className="footer-call">
          <p className="display">Have something to build?</p>
          <p className="footer-mail">
            <a className="stretch" href={`mailto:${identity.email}`}>{identity.email}</a>
          </p>
        </div>
      )}
      <div className="footer-rows">
        <nav aria-label="Footer">
          {[...navItems, ...footerItems].map((item) => <a key={item.path} href={item.path}>{item.name}</a>)}
        </nav>
        <div className="footer-social">
          {socialChannels.map((channel) => (
            <a key={channel.name} href={channel.url} target="_blank" rel="me noreferrer">{channel.name}</a>
          ))}
        </div>
        <p>
          {identity.name}, full-stack developer<br />
          {identity.location}<br />
          <NepalClock />
        </p>
      </div>
    </footer>
  );
}
