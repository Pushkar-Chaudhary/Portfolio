import "./LightSwitch.css";

/** A wall rocker switch. On is the light theme, off is the dark one. */
export default function LightSwitch({ on, onToggle }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label="Light" className="light-switch" onClick={onToggle}>
      <span className="switch-plate">
        <span className="switch-screw" />
        <span className="switch-well">
          <span className="switch-rocker">
            <span className="switch-half switch-half--top" />
            <span className="switch-half switch-half--bottom" />
          </span>
        </span>
        <span className="switch-screw" />
      </span>
    </button>
  );
}
