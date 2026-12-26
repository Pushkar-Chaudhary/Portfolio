import LightSwitch from "./LightSwitch.jsx";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { navItems } from "../data/site.js";

const THEME_EVENT = "portfolio-theme-change";

const subscribeToTheme = (onChange) => {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
};

const getThemeSnapshot = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

const getServerThemeSnapshot = () => false;

export default function SiteHeader({ activePath }) {
  const [open, setOpen] = useState(false);
  const dark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const menuButtonRef = useRef(null);
  const panelRef = useRef(null);

  const toggleTheme = () => {
    const next = getThemeSnapshot() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    const color = next === "dark" ? "#161616" : "#f7f7f7";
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
      <a className="wordmark" href="/">Pushkar Chaudhary</a>
      <nav id="site-menu" className="site-nav" aria-label="Primary" data-open={open} ref={panelRef}>
        {navItems.map((item) => (
          <a key={item.path} href={item.path} aria-current={activePath === item.path ? "page" : undefined}>
            {item.name}
          </a>
        ))}
      </nav>
      <LightSwitch on={!dark} onToggle={toggleTheme} />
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
    </header>
  );
}
