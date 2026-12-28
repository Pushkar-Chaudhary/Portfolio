import { useRef, useSyncExternalStore } from "react";
import LightSwitch from "./LightSwitch.jsx";
import { footerItems, identity, navItems } from "../data/site.js";

const THEME_EVENT = "portfolio-theme-change";

const subscribeToTheme = (onChange) => {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
};
const isDark = () => document.documentElement.dataset.theme === "dark";

function toggleTheme() {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Theme still applies for this visit.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function SiteHeader({ activePath }) {
  const dark = useSyncExternalStore(subscribeToTheme, isDark, () => false);
  const menu = useRef(null);
  const current = (path) => (activePath === path ? "page" : undefined);

  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-current={current("/")}>{identity.name}</a>
      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.path} href={item.path} aria-current={current(item.path)}>{item.name}</a>
        ))}
      </nav>
      <LightSwitch on={!dark} onToggle={toggleTheme} />
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <dialog className="menu" ref={menu} aria-label="Menu">
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>Close</button>
        <nav aria-label="All pages">
          {[{ name: "Home", path: "/" }, ...navItems, ...footerItems].map((item) => (
            <a key={item.path} href={item.path} aria-current={current(item.path)}>{item.name}</a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
