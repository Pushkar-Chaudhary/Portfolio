import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import ThemeToggle from "./Theme.jsx";
import NepalClock from "./NepalClock.jsx";

const sections = [
  {
    label: "",
    style: "primary",
    links: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Projects", path: "/projects" },
    ],
  },
  {
    label: "Personal",
    style: "personal",
    links: [{ name: "Dashboard", path: "/dashboard" }],
  },
  {
    label: "Elsewhere",
    style: "elsewhere",
    links: [
      { name: "Guestbook", path: "/guestbook" },
      { name: "Contact", path: "/contact" },
    ],
  },
];

const THEME_EVENT = "portfolio-theme-change";

const subscribeToTheme = (onChange) => {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
};

const getThemeSnapshot = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

const getServerThemeSnapshot = () => true;

function Navbar({ activePath }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const menuToggleRef = useRef(null);

  const toggleTheme = () => {
    const nextDarkMode = !getThemeSnapshot();
    const nextTheme = nextDarkMode ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Theme changes still apply in memory when localStorage is blocked.
    }

    window.dispatchEvent(new Event(THEME_EVENT));
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const renderSections = (mobile = false) =>
    sections.map((section) => (
      <div className={`nav-section nav-section--${section.style}`} key={section.style}>
        {section.label && <h2 className="nav-section-label">{section.label}</h2>}
        <div className="nav-section-links">
          {section.links.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={mobile ? () => setMenuOpen(false) : undefined}
              aria-current={activePath === link.path ? "page" : undefined}
              className={`nav-link ${activePath === link.path ? "nav-link--active" : ""}`}
            >
              <span className="nav-link-dot" aria-hidden="true" />
              <span>{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    ));

  return (
    <>
      <header className="top-nav-shell">
        <div className="top-nav-inner">
          <div className="mobile-header-actions">
            <a className="mobile-brand-mark" href="/" aria-label="Pushkar Chaudhary home">
              <img src="/favicon.png" alt="" width="28" height="28" />
            </a>
            <div className="mobile-action-cluster">
              <button
                ref={menuToggleRef}
                type="button"
                className="nav-menu-toggle"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-controls="mobile-navigation"
                aria-expanded={menuOpen}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {menuOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="4" y1="8" x2="20" y2="8" />
                      <line x1="4" y1="16" x2="20" y2="16" />
                    </>
                  )}
                </svg>
              </button>
              <ThemeToggle checked={darkMode} onChange={toggleTheme} />
            </div>
          </div>
        </div>
      </header>

      <aside className="desktop-sidebar">
        <div className="sidebar-profile">
          <a href="/" className="sidebar-brand" aria-label="Pushkar Chaudhary Home">
            <span className="sidebar-brand-heading">
              <img src="/favicon.png" alt="" width="34" height="34" />
            </span>
            <span className="sidebar-brand-handle">@chaucodes</span>
            <span className="sidebar-brand-role">Software Developer / Full-Stack Developer</span>
          </a>
          <span className="sidebar-location">Itahari, Nepal · <NepalClock compact showLocation={false} /></span>
        </div>
        <nav className="sidebar-navigation" aria-label="Primary navigation">
          {renderSections()}
        </nav>
        <div className="sidebar-socials" aria-label="Social profiles">
          <a href="https://github.com/Pushkar-Chaudhary" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/pushkar-chy/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://x.com/pushkar_chau07" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
          <a href="https://www.instagram.com/pushkar.chau/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://dly.to/OBuZ1OoFnvu" target="_blank" rel="noreferrer" aria-label="daily.dev profile"><span className="dailydev-mark" aria-hidden="true">d</span></a>
        </div>
        <p className="sidebar-availability"><span aria-hidden="true" /> Available for collaborations</p>
        <div className="theme-control">
          <ThemeToggle checked={darkMode} onChange={toggleTheme} />
        </div>
      </aside>

      {menuOpen && (
        <div
          className="mobile-backdrop is-open"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <nav
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile primary navigation"
        aria-hidden={!menuOpen}
      >
        {renderSections(true)}
      </nav>
    </>
  );
}

export default Navbar;
