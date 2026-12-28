import { useRef, useSyncExternalStore } from "react";
import LightSwitch from "./LightSwitch.jsx";
import { footerItems, navItems } from "../data/site.js";
import { isDark, subscribeToTheme, toggleTheme } from "../lib/theme.js";

const HOME = { name: "Home", path: "/" };

export default function SiteHeader({ activePath }) {
  const dark = useSyncExternalStore(subscribeToTheme, isDark, () => false);
  const menu = useRef(null);
  const link = (item) => (
    <a key={item.path} href={item.path} aria-current={activePath === item.path ? "page" : undefined}>{item.name}</a>
  );

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main">{[HOME, ...navItems].map(link)}</nav>
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <LightSwitch on={!dark} onToggle={toggleTheme} />
      <dialog className="menu" ref={menu} aria-label="Menu">
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>Close</button>
        <nav aria-label="All pages">{[HOME, ...navItems, ...footerItems].map(link)}</nav>
      </dialog>
    </header>
  );
}
