import { useEffect, useRef, useState } from "react";
import small from "../assets/web/avatar-448.webp";
import large from "../assets/web/avatar-896.webp";

/** Pushkar's avatar. He watches the cursor, blinks, and hops when poked. */
export default function Avatar({ sizes, eager = false }) {
  const picture = useRef(null);
  const holder = useRef(null);
  const body = useRef(null);
  const live = useRef(null);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let cancelled = false;
    const canvas = document.createElement("canvas");
    const image = picture.current;
    // The still picture comes first; he wakes when the page has nothing better to do.
    const idle = new Promise((resolve) => {
      if (window.requestIdleCallback) window.requestIdleCallback(resolve, { timeout: 2500 });
      else window.setTimeout(resolve, 600);
    });
    Promise.all([image.decode(), idle])
      .then(() => import("../lib/liveAvatar.js"))
      .then(({ default: liveAvatar }) => {
        if (cancelled) return null;
        holder.current.append(canvas);
        return liveAvatar({ canvas, image });
      })
      .then((avatar) => {
        if (cancelled) avatar?.dispose();
        if (cancelled) return;
        live.current = avatar;
        setAwake(true);
      })
      .catch(() => canvas.remove()); // The still picture stays.
    return () => {
      cancelled = true;
      live.current?.dispose();
      live.current = null;
      canvas.remove();
      setAwake(false);
    };
  }, []);

  const hop = () => {
    live.current?.blink();
    if (!live.current) return;
    body.current.animate([
      { transform: "none" },
      { transform: "scale(1.05, 0.93)", offset: 0.18 },
      { transform: "translateY(-9%) scale(0.98, 1.03)", offset: 0.5 },
      { transform: "scale(1.04, 0.95)", offset: 0.8 },
      { transform: "none" },
    ], { duration: 620, easing: "ease-out" });
  };

  return (
    <div className="avatar" data-awake={awake} onClick={hop}>
      <div className="avatar-body" ref={body}>
        <img
          ref={picture}
          src={large}
          srcSet={`${small} 448w, ${large} 896w`}
          sizes={sizes}
          width="896"
          height="1200"
          alt="3D avatar of Pushkar Chaudhary sitting cross-legged in a white polo shirt"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          draggable="false"
        />
        <div ref={holder} aria-hidden="true" />
      </div>
    </div>
  );
}
