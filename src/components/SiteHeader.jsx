import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import LightSwitch from "./LightSwitch.jsx";
import PixelIcon from "./PixelIcon.jsx";
import { navItems } from "../data/site.js";
import { isDark, subscribeToTheme, toggleTheme } from "../lib/theme.js";

export default function SiteHeader({ activePath }) {
  const dark = useSyncExternalStore(subscribeToTheme, isDark, () => false);
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    const onLeave = (event) => !nav.current.contains(event.target) && setOpen(false);
    const wide = window.matchMedia("(min-width: 701px)");
    const onWide = () => setOpen(false);
    wide.addEventListener("change", onWide);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      wide.removeEventListener("change", onWide);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main" ref={nav}>
        <button
          type="button"
          className="menu-button"
          ref={button}
          aria-expanded={open}
          aria-controls="site-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <PixelIcon name={open ? "close" : "menu"} size={30} />
        </button>
        <div className="site-links" id="site-links" data-open={open}>
          {navItems.map((item) => (
            <a key={item.path} href={item.path} aria-current={activePath === item.path ? "page" : undefined}>
              <PixelIcon name={item.icon} size={40} />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
        <div className="menu-shade" onClick={() => setOpen(false)} />
      </nav>
      <LightSwitch on={!dark} onToggle={toggleTheme} />
    </header>
  );
}
