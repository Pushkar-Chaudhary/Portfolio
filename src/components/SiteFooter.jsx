import CatWalk from "./CatWalk.jsx";
import PixelIcon from "./PixelIcon.jsx";
import { VisitorsNow } from "./Visitors.jsx";
import useNepalTime from "../hooks/useNepalTime.js";
import { footerItems, identity, socialChannels } from "../data/site.js";

const SINCE = 2026;

export default function SiteFooter() {
  const now = useNepalTime();
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <nav aria-label="More pages">
          {footerItems.map((item) => <a key={item.path} href={item.path}><PixelIcon name={item.icon} />{item.name}</a>)}
        </nav>
        <div className="footer-social">
          {socialChannels.map((channel) => (
            <a key={channel.name} href={channel.url} target="_blank" rel="me noreferrer" aria-label={channel.name} title={channel.name}>
              <PixelIcon name={channel.name} />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-notes">
        <p>
          <span>© {SINCE}{now?.year > SINCE && `–${now.year}`} {identity.name}. All rights reserved.</span>
          <span title="Nepal time, UTC+5:45">{identity.location}{now && `, ${now.time}`}</span>
        </p>
        <VisitorsNow />
      </div>
      <CatWalk />
    </footer>
  );
}
