import { useEffect, useRef, useState } from "react";

const editable = (node) => node.closest?.("input, textarea, select, [contenteditable], .console, dialog");

/** Pushkar's desk in 3D. Drag to look around, type to use the keyboard. */
export default function Desk() {
  const stage = useRef(null);
  const worker = useRef(null);
  const drag = useRef(null);
  const [state, setState] = useState("waiting");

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
      worker.current.onmessage = ({ data }) => (data.type === "ready" ? setState("ready") : fail());
      const surface = canvas.transferControlToOffscreen();
      send("start", { canvas: surface, ...size(), reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches }, [surface]);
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
      if (down) held.add(event.code);
      // Space and Enter belong to whatever is focused.
      const busy = event.target !== document.body && event.target !== box && /^(Enter|Space)$/.test(event.code);
      send("key", { code: event.code, value: busy ? "" : event.key, down });
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    return () => {
      near.disconnect();
      sight.disconnect();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      begun = true;
      stop();
    };
  }, []);

  const turn = (by) => worker.current?.postMessage({ type: "turn", by });
  const onPointerDown = (event) => {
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
        aria-label="3D model of Pushkar’s desk: a wooden table and a black office chair, with a Dell monitor, an HP laptop on a stand, a mechanical keyboard and a wireless mouse. The left and right arrow keys turn it."
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-0.35);
          if (event.key === "ArrowRight") turn(0.35);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
      />
      <figcaption className="note">
        My desk. Drag to look around, tap the chair, <span className="desk-type">or just start typing.</span><span className="desk-tap">or tap the keys.</span>
      </figcaption>
    </figure>
  );
}
