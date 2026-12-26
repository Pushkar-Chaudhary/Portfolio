import { useEffect, useRef, useState } from "react";
import letterforms from "../data/letterforms.json";

const toPath = (shapes) => shapes
  .flatMap((rings) => rings.map((ring) => `M${ring.map(([x, y]) => `${x} ${-y}`).join("L")}Z`))
  .join("");

/**
 * A ledge across the column: children rest on it, a Devanagari word hangs below.
 * If WebGL or the 3D chunk is unavailable, the same outlines are drawn flat.
 */
export default function HangingWord({ word, label, children }) {
  const stageRef = useRef(null);
  const slotRef = useRef(null);
  const canvasRef = useRef(null);
  const [flat, setFlat] = useState(false);
  const form = letterforms[word];

  useEffect(() => {
    let cancelled = false;
    let dispose;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // A fresh canvas each time: a disposed WebGL context cannot be reused.
    const canvas = document.createElement("canvas");
    canvasRef.current?.append(canvas);

    import("../lib/hangingWord.js")
      .then(({ default: hangWord }) => {
        if (cancelled) return;
        dispose = hangWord({ canvas, stage: stageRef.current, view: canvasRef.current, slot: slotRef.current, word: form, still });
      })
      .catch(() => {
        if (!cancelled) setFlat(true);
      });

    return () => {
      cancelled = true;
      dispose?.();
      canvas.remove();
    };
  }, [form]);

  return (
    <div className={`stage stage--${word}`} ref={stageRef}>
      <div className="stage-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="stage-inner">
        {children}
        <div
          className={`stage-slot stage-slot--${word}`}
          ref={slotRef}
          role="img"
          aria-label={label}
          style={{ "--word-width": form.width }}
        >
          {flat && (
            <svg viewBox={`0 0 ${form.width} 1.95`} aria-hidden="true">
              <rect x="0" y="0" width={form.width} height={form.bar} />
              {form.syllables.map((syllable) => (
                <path key={syllable.start} d={toPath(syllable.shapes)} fillRule="evenodd" />
              ))}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
