import NepalClock from "./NepalClock.jsx";
import { identity } from "../data/site.js";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {identity.name}</span>
      <NepalClock />
    </footer>
  );
}
