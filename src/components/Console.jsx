import { useEffect, useRef, useState } from "react";

const KEYS = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  " ": "a", Enter: "a", x: "a", Escape: "b", z: "b",
};
const ARROWS = ["up", "left", "right", "down"];

/** A handheld console with three small games. It works by key, click or thumb. */
export default function Console() {
  const shell = useRef(null);
  const screen = useRef(null);
  const canvas = useRef(null);
  const pad = useRef(null);
  const player = useRef(null);
  const thumb = useRef(null); // the arrow under the finger
  const [message, setMessage] = useState("");
  const [sound, setSound] = useState(false);
  const [down, setDown] = useState(null);

  useEffect(() => {
    let cancelled = false;
    import("../games/player.js").then(({ default: createPlayer }) => {
      if (!cancelled) player.current = createPlayer({ canvas: canvas.current, onMessage: setMessage });
    }).catch(() => {}); // No canvas, no games; the page carries on.
    const sight = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.current?.pause();
    });
    sight.observe(canvas.current);
    const onHide = () => document.hidden && player.current?.pause();
    document.addEventListener("visibilitychange", onHide);
    return () => {
      cancelled = true;
      sight.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      player.current?.dispose();
      player.current = null;
    };
  }, []);

  const press = (button) => {
    setDown(button);
    player.current?.press(button);
  };
  const release = (button) => {
    setDown(null);
    player.current?.release(button);
  };

  const onKeyDown = (event) => {
    const button = KEYS[event.key];
    if (!button || event.ctrlKey || event.metaKey || event.altKey) return;
    // Space and Enter still work normally on the console's own buttons.
    if ((event.key === " " || event.key === "Enter") && event.target !== screen.current) return;
    if (event.key === "Escape" && player.current?.isMenu()) return;
    event.preventDefault();
    if (!event.repeat) press(button);
  };
  const onKeyUp = (event) => {
    if (KEYS[event.key]) release(KEYS[event.key]);
  };
  const onBlur = (event) => {
    if (!shell.current.contains(event.relatedTarget)) player.current?.pause();
  };

  // The arrows act as one pad, so a thumb can slide from one to the next.
  const steer = (event) => {
    const box = pad.current.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    const next = Math.abs(x) > Math.abs(y) ? (x > 0 ? "right" : "left") : (y > 0 ? "down" : "up");
    if (next === thumb.current) return;
    if (thumb.current) release(thumb.current);
    thumb.current = next;
    press(next);
  };
  const letGo = () => {
    if (thumb.current) release(thumb.current);
    thumb.current = null;
  };
  const hold = (event) => {
    event.preventDefault();
    screen.current.focus({ preventScroll: true, focusVisible: false });
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  /** Keyboard and screen-reader clicks have no pointer behind them. */
  const click = (button) => (event) => {
    if (event.detail !== 0) return;
    press(button);
    window.setTimeout(() => release(button), 120);
  };
  const face = (button, label) => (
    <button
      type="button"
      data-down={down === button}
      onPointerDown={(event) => { hold(event); press(button); }}
      onPointerUp={() => release(button)}
      onPointerCancel={() => release(button)}
      onClick={click(button)}
      aria-label={label}
    >
      {button.toUpperCase()}
    </button>
  );

  return (
    <div className="arcade">
      <div className="console" ref={shell} role="group" aria-label="Retro games console" onKeyDown={onKeyDown} onKeyUp={onKeyUp} onBlur={onBlur}>
        <div
          className="console-pad"
          ref={pad}
          onPointerDown={(event) => { hold(event); steer(event); }}
          onPointerMove={(event) => thumb.current && steer(event)}
          onPointerUp={letGo}
          onPointerCancel={letGo}
        >
          {ARROWS.map((arrow) => (
            <button key={arrow} type="button" className={`pad-${arrow}`} data-down={down === arrow} aria-label={arrow} onClick={click(arrow)} />
          ))}
        </div>
        <div
          className="console-screen"
          ref={screen}
          tabIndex={0}
          role="application"
          aria-label="Game screen. Arrow keys move, Space is A, Escape is B."
          onClick={(event) => {
            const box = canvas.current.getBoundingClientRect();
            player.current?.tap((event.clientY - box.top) / box.height);
            player.current?.release("a");
          }}
        >
          <canvas ref={canvas} width="160" height="144" />
        </div>
        <div className="console-face">
          {face("b", "B: pause or back")}
          {face("a", "A: start or action")}
        </div>
      </div>
      <p className="note arcade-help">
        <span className="arcade-keys">Arrow keys to move, Space for A, Esc for B.</span>
        <button type="button" aria-pressed={sound} onClick={() => { setSound(!sound); player.current?.sound(!sound); }}>
          Sound {sound ? "on" : "off"}
        </button>
      </p>
      <p className="sr-only" role="status">{message}</p>
    </div>
  );
}
