import { FaLightbulb } from "react-icons/fa6";

const supportedPaths = new Set(["/", "/projects"]);

export default function FlashlightMode({ activePath, enabled, onToggle, compact = false }) {
  const available = supportedPaths.has(activePath);
  if (!available) return null;

  return (
    <button
      type="button"
      className={`flashlight-toggle${enabled ? " is-active" : ""}${compact ? " is-compact" : ""}`}
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={`${enabled ? "Turn off" : "Turn on"} flashlight mode`}
      title={`${enabled ? "Turn off" : "Turn on"} flashlight mode`}
    >
      <FaLightbulb aria-hidden="true" />
      {!compact && <span>Flashlight</span>}
    </button>
  );
}
