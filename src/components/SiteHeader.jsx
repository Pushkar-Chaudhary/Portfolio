import { useRef, useSyncExternalStore } from "react";
import LightSwitch from "./LightSwitch.jsx";
import { navGroups } from "../data/site.js";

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

const NavGroups = ({ activePath, label }) => (
  <nav className="nav-groups" aria-label={label}>
    {navGroups.map((group) => (
      <div className="nav-group" key={group.items[0].path}>
        {group.title && <p>{group.title}</p>}
        <ul>
          {group.items.map((item) => (
            <li key={item.path}>
              <a href={item.path} aria-current={activePath === item.path ? "page" : undefined}>{item.name}</a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

export default function SiteHeader({ activePath }) {
  const dark = useSyncExternalStore(subscribeToTheme, isDark, () => true);
  const menu = useRef(null);

  return (
    <header className="site-header">
      <NavGroups activePath={activePath} label="Main" />
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <LightSwitch on={!dark} onToggle={toggleTheme} />
      <dialog className="menu" ref={menu} aria-label="Menu">
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>Close</button>
        <NavGroups activePath={activePath} label="All pages" />
      </dialog>
    </header>
  );
}
