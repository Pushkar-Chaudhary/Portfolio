import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = ({ isHome = false }) => {
  const inspiration = [
    ["Brittany Chiang", "https://brittanychiang.com"],
    ["Bruno Simon", "https://bruno-simon.com"],
    ["Josh W. Comeau", "https://www.joshwcomeau.com"],
    ["Rauno Freiberg", "https://rauno.me"],
    ["Lee Robinson", "https://leerob.com"],
    ["Emil Kowalski", "https://emilkowal.ski"],
    ["Manish Tamang", "https://manishtamang.com"],
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top-row">
          <div className="footer-brand-col">
            <a href="/" className="footer-logo" aria-label="Pushkar Chaudhary (@chaucodes) Home">
              <span className="footer-name-text">Pushkar Chaudhary</span>
              <span className="footer-handle-badge">@chaucodes</span>
              <span className="footer-dot" />
            </a>
            <p className="footer-tagline">
              Frontend developer and BCA student in Itahari, Nepal, building thoughtful software for the web.
            </p>
          </div>

          <nav className="footer-nav-col" aria-label="Footer navigation">
            <span className="footer-heading">Navigation</span>
            <div className="footer-links-grid">
              <a href="/" className="footer-link">Home</a>
              <a href="/about" className="footer-link">About</a>
              <a href="/projects" className="footer-link">Projects</a>
              <a href="/dashboard" className="footer-link">Dashboard</a>
              <a href="/guestbook" className="footer-link">Guestbook</a>
              <a href="/contact" className="footer-link">Contact</a>
              <a
                href="https://feedback.fish/265a18dcee38b3"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                Feedback
              </a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Pushkar Chaudhary (@chaucodes).
          </p>

          <div className="footer-social-group">
            <a
              href="https://github.com/Pushkar-Chaudhary"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="GitHub Profile"
            >
              <FaGithub aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/pushkar-chy/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin aria-hidden="true" />
            </a>

            <a
              href="https://x.com/pushkar_chau07"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="X Profile"
            >
              <FaXTwitter aria-hidden="true" />
            </a>

            <a
              href="https://dly.to/OBuZ1OoFnvu"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="daily.dev Profile"
            >
              <span className="dailydev-mark" aria-hidden="true">d</span>
            </a>
          </div>
        </div>

        {isHome && (
          <p className="footer-inspiration">
            Visual inspiration: {inspiration.map(([name, url], index) => (
              <span key={url}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                <a href={url} target="_blank" rel="noopener noreferrer" className="footer-inspiration-link">
                  {name}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </footer>
  );
};

export default Footer;
