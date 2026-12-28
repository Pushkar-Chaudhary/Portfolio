import { useEffect, useRef } from "react";

const REACH = 0.2; // how far the cursor's pull carries, as a share of the line

/**
 * One line of display type whose letters widen near the cursor. The others
 * give up exactly as much width, so the line never changes length.
 */
export default function ElasticName({ text, width }) {
  const line = useRef(null);

  useEffect(() => {
    const node = line.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const letters = [...node.children];
    const widths = letters.map(() => width);
    let pointer = null;
    let frame = 0;

    const tick = () => {
      const box = node.getBoundingClientRect();
      const pulls = letters.map((_, index) => {
        if (pointer === null) return 0;
        const distance = (index + 0.5) / letters.length - (pointer - box.left) / box.width;
        return Math.exp(-(distance ** 2) / (2 * (REACH / 2) ** 2));
      });
      const mean = pulls.reduce((sum, pull) => sum + pull, 0) / pulls.length;
      // Letters can only give up width they have: the axis stops at 75.
      const strength = Math.min(46, (width - 75) / Math.max(mean, 0.01));
      let moving = 0;
      letters.forEach((letter, index) => {
        const target = Math.min(125, Math.max(75, width + (pulls[index] - mean) * strength));
        const change = (target - widths[index]) * 0.16;
        widths[index] += change;
        moving = Math.max(moving, Math.abs(change));
        letter.style.fontStretch = `${widths[index].toFixed(2)}%`;
      });
      frame = moving > 0.04 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };
    const onMove = (event) => {
      pointer = event.clientX;
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    node.addEventListener("pointermove", onMove, { passive: true });
    node.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [width]);

  return (
    <span className="elastic" ref={line} style={{ "--rest-width": `${width}%` }}>
      {[...text].map((letter, index) => <span key={`${letter}${index}`}>{letter}</span>)}
    </span>
  );
}
