import Avatar from "./Avatar.jsx";
import { identity } from "../data/site.js";

/** Pushkar's name badge on its lanyard. It swings when you touch it. */
export default function IdBadge({ href }) {
  const Card = href ? "a" : "div";
  return (
    <div className="badge">
      <span className="badge-strap" aria-hidden="true" />
      <Card className="badge-card" href={href} aria-label={href ? "Open Pushkar’s about page" : undefined}>
        <div className="badge-photo"><Avatar sizes="11rem" eager /></div>
        <p><strong>{identity.name}</strong>{identity.role}</p>
      </Card>
    </div>
  );
}
