import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import NepalClock from "./NepalClock.jsx";
import { navItems } from "../data/site.js";
import { FiHome, FiUser, FiGrid, FiLayers, FiMail, FiMessageSquare, FiActivity } from "react-icons/fi";

const THEME_EVENT = "portfolio-theme-change";

const subscribeToTheme = (onChange) => {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
};

const getThemeSnapshot = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

const getServerThemeSnapshot = () => false;

function pad(index) {
  return String(index + 1).padStart(2, "0");
}

const desktopIcons = {
  "/": FiHome,
  "/about": FiUser,
  "/projects": FiGrid,
  "/stack": FiLayers,
  "/contact": FiMail,
  "/guestbook": FiMessageSquare,
  "/dashboard": FiActivity,
};

export default function SiteHeader({ activePath }) {
  const [open, setOpen] = useState(false);
  const dark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const menuButtonRef = useRef(null);
  const panelRef = useRef(null);

  const toggleTheme = () => {
    const next = getThemeSnapshot() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    const color = next === "dark" ? "#141310" : "#faf8f4";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", color);
    });
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Theme still applies for this visit.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)
        && menuButtonRef.current && !menuButtonRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Pushkar Chaudhary — home">
        <img src="/favicon.png" alt="" width="26" height="26" />
      </a>

      <nav className="desktop-nav" aria-label="Primary">
        {navItems.map((item) => {
          const Icon = desktopIcons[item.path];
          return (
            <a
              key={item.path}
              href={item.path}
              aria-current={activePath === item.path ? "page" : undefined}
            >
              {Icon ? <Icon aria-hidden="true" /> : null}
              <span>{item.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="header-tools">
        <button
          type="button"
          className="theme-switch"
          onClick={toggleTheme}
          role="switch"
          aria-checked={dark}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        >
          <span className="ts-track" aria-hidden="true">
            <span className="ts-knob" />
          </span>
        </button>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        ref={panelRef}
        id="site-menu"
        className="nav-panel"
        hidden={!open}
      >
        <p className="kicker nav-panel-label">Menu</p>
        <nav aria-label="Mobile">
          <ol>
            {navItems.map((item, index) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  aria-current={activePath === item.path ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                  <span>{pad(index)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="nav-panel-foot">
          <span>Itahari, Nepal</span>
          <NepalClock compact showLocation={false} />
        </div>
      </div>
    </header>
  );
}
