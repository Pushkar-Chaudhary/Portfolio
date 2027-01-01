import PixelIcon from "./PixelIcon.jsx";
import { VisitorsNow } from "./Visitors.jsx";
import garden from "../assets/footer/garden.webp";
import useNepalTime from "../hooks/useNepalTime.js";
import { footerItems, identity, socialChannels } from "../data/site.js";

const SINCE = 2026;

export default function SiteFooter() {
  const now = useNepalTime();
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <nav aria-label="More pages">
          {footerItems.map((item) => (
            <span className="footer-stack-item" key={item.path}>
              <a href={item.path}><PixelIcon name={item.icon} />{item.name}</a>
              {item.name === "Stack" && (
                <span className="pixel-vibe-loop" aria-label="Not vibe coded">
                  <span className="pixel-vibe-line pixel-vibe-line--hot" aria-hidden="true">NOT VIBE</span>
                  <span className="pixel-vibe-line pixel-vibe-line--cool" aria-hidden="true"><span className="pixel-vibe-typed">CODED</span><span className="pixel-vibe-cursor">_</span></span>
                </span>
              )}
            </span>
          ))}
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
      <div className="footer-garden" aria-hidden="true">
        <img src={garden} width="742" height="159" alt="" loading="lazy" decoding="async" />
      </div>
    </footer>
  );
}
