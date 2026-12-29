import { useEffect, useRef, useState } from "react";
import still from "../assets/desk-still.webp";
import person from "../assets/web/avatar-896.webp";
import useNepalTime from "../hooks/useNepalTime.js";
import { nepalNow } from "../lib/myDay.js";
import { isDark, subscribeToTheme } from "../lib/theme.js";

const RECORD = "portfolio-ride";
const readRecord = () => {
  try {
    return Number(localStorage.getItem(RECORD)) || 0;
  } catch {
    return 0;
  }
};
const editable = (node) => node.closest?.("input, textarea, select, [contenteditable], dialog");

/** Pushkar's desk in 3D. `preview` is a picture to show on the monitor. */
export default function Desk({ preview }) {
  const stage = useRef(null);
  const worker = useRef(null);
  const drag = useRef(null);
  const riding = useRef(false);
  const [state, setState] = useState("waiting");
  const [playing, setPlaying] = useState(false);
  const [result, setResult] = useState("");
  const day = useNepalTime()?.doing;

  useEffect(() => {
    if (state === "ready" && day) worker.current?.postMessage({ type: "day", value: day });
  }, [day, state]);

  const play = (value) => {
    riding.current = value;
    setPlaying(value);
    setResult("");
    worker.current?.postMessage({ type: "ride", value });
    if (value) stage.current.focus({ preventScroll: true, focusVisible: false });
  };

  useEffect(() => {
    if (state === "ready") worker.current?.postMessage({ type: "preview", address: preview });
  }, [preview, state]);

  useEffect(() => {
    const box = stage.current;
    let resize;
    let canvas;
    let visible = false;
    const send = (type, detail, transfer) => worker.current?.postMessage({ type, ...detail }, transfer);
    const size = () => ({ width: box.clientWidth, height: box.clientHeight, ratio: Math.min(window.devicePixelRatio || 1, 2) });

    const stop = () => {
      worker.current?.terminate();
      worker.current = null;
      resize?.disconnect();
      canvas?.remove();
    };
    const start = () => {
      canvas = document.createElement("canvas");
      if (!canvas.transferControlToOffscreen) {
        setState("failed");
        return;
      }
      box.append(canvas);
      worker.current = new Worker(new URL("../lib/desk.worker.js", import.meta.url), { type: "module" });
      const fail = () => {
        stop();
        setState("failed");
      };
      worker.current.onerror = fail;
      worker.current.onmessage = ({ data }) => {
        if (data.type === "ready") setState("ready");
        else if (data.type === "ride") {
          setResult(`${data.late ? "Late" : "Made it"}, at ${data.clock}. ${data.seconds.toFixed(1)} seconds.`);
          try {
            localStorage.setItem(RECORD, String(data.best));
          } catch {
            // The best time lasts for this visit.
          }
        } else fail();
      };
      const surface = canvas.transferControlToOffscreen();
      send("start", { canvas: surface, ...size(), night: isDark(), face: new URL(person, window.location.href).href, day: nepalNow().doing, record: readRecord(), reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches }, [surface]);
      resize = new ResizeObserver(() => send("size", size()));
      resize.observe(box);
    };

    let begun = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || begun) return;
      begun = true;
      near.disconnect();
      if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 3000 });
      else window.setTimeout(start, 800);
    }, { rootMargin: "200px" });
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      send("visible", { value: visible });
    }, { threshold: 0.25 });
    near.observe(box);
    sight.observe(box);

    const held = new Set();
    const onKey = (event) => {
      const down = event.type === "keydown";
      if (down && (!visible || event.repeat || event.ctrlKey || event.metaKey || event.altKey || editable(event.target))) return;
      if (!down && !held.delete(event.code)) return;
      const free = event.target === document.body || event.target === box;
      if (down && riding.current && free) {
        if (event.code === "Escape") {
          play(false);
          return;
        }
        if (event.code === "Space" || event.code === "ArrowUp") event.preventDefault();
      }
      if (down) held.add(event.code);
      // Space and Enter belong to whatever is focused.
      const busy = !free && /^(Enter|Space)$/.test(event.code);
      if (riding.current && !free) return;
      send("key", { code: event.code, value: busy ? "" : event.key, down });
    };
    let looked = 0;
    const onLook = (event) => {
      if (!visible || event.pointerType !== "mouse" || event.timeStamp - looked < 40) return;
      looked = event.timeStamp;
      const middle = box.getBoundingClientRect();
      send("gaze", {
        x: (event.clientX - middle.left - middle.width * 0.62) / (window.innerWidth / 2),
        y: (event.clientY - middle.top - middle.height * 0.4) / (window.innerHeight / 2),
      });
    };
    const offTheme = subscribeToTheme(() => send("night", { value: isDark() }));
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("pointermove", onLook, { passive: true });
    return () => {
      near.disconnect();
      sight.disconnect();
      offTheme();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("pointermove", onLook);
      begun = true;
      stop();
    };
  }, []);

  const turn = (by) => worker.current?.postMessage({ type: "turn", by });
  const onPointerDown = (event) => {
    if (riding.current) {
      worker.current?.postMessage({ type: "tap", x: 0, y: 0 });
      return;
    }
    drag.current = { x: event.clientX, moved: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    const by = event.clientX - drag.current.x;
    drag.current.x = event.clientX;
    drag.current.moved += Math.abs(by);
    turn(-by * 0.009);
  };
  const onPointerUp = (event) => {
    if (drag.current?.moved < 6) {
      const box = stage.current.getBoundingClientRect();
      worker.current?.postMessage({
        type: "tap",
        x: ((event.clientX - box.left) / box.width) * 2 - 1,
        y: 1 - ((event.clientY - box.top) / box.height) * 2,
      });
    }
    drag.current = null;
  };

  return (
    <figure className="desk" data-state={state}>
      <div
        className="desk-stage"
        ref={stage}
        tabIndex={0}
        role="img"
        aria-label="3D model of Pushkar’s desk. While he works he sits typing at a wooden table, and at night he sleeps in a bed. On the table are a Dell monitor, an HP laptop on a stand, a mechanical keyboard and a wireless mouse. The left and right arrow keys turn it."
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-0.35);
          if (event.key === "ArrowRight") turn(0.35);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
      />
      {state === "failed" && <img className="desk-still" src={still} alt="" />}
      <figcaption className="note">
        {playing ? (
          <>Tap or press Space to hop. <button type="button" onClick={() => play(false)}>Stop</button></>
        ) : (
          <>Drag to look around, or <button type="button" onClick={() => play(true)}>race me to college</button></>
        )}
      </figcaption>
      <p className="sr-only" role="status">{result}</p>
    </figure>
  );
}
