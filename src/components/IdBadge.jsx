import Avatar from "./Avatar.jsx";
import { identity } from "../data/site.js";

/** Pushkar's name badge on its lanyard. It swings when you touch it. */
export default function IdBadge() {
  return (
    <div className="badge">
      <span className="badge-strap" aria-hidden="true" />
      <div className="badge-card">
        <div className="badge-photo"><Avatar sizes="11rem" eager /></div>
        <p><strong>{identity.name}</strong>{identity.role}</p>
      </div>
    </div>
  );
}
