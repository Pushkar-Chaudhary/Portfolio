import { useEffect, useRef } from "react";
import cat from "../assets/footer/cat-walk.webp";
import cloudOne from "../assets/footer/cloud-1.webp";
import cloudTwo from "../assets/footer/cloud-2.webp";
import garden from "../assets/footer/garden.webp";

const FRAMES = 16;
const WIDTH = 120; // of one drawing, in CSS pixels
const STEP = 34.375 / FRAMES; // how far the cat moves with each drawing, so its paws stay planted
const SPEED = 32;

/**
 * A cat walking along the road at the bottom of every page. It never stops:
 * it crosses, comes back round, and turns towards a pointer that is near.
 */
export default function CatWalk() {
  const scene = useRef(null);

  useEffect(() => {
    const box = scene.current;
    const walker = box.querySelector(".cat");
    const strip = walker.querySelector("img");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let x = box.clientWidth * 0.3;
    let walked = 0;
    let drawing = 0;
    let facing = 1;
    let turned = 1; // follows `facing`, so a turn takes a moment
    let pointer = null;
    let frame = 0;
    let last = 0;
    let gone = 0;

    const walk = (time) => {
      frame = requestAnimationFrame(walk);
      const step = Math.min(time - last, 100) / 1000;
      last = time;
      const end = box.clientWidth + WIDTH / 2;
      if (pointer !== null && (pointer - x) * facing < -45) facing = -facing;
      if (x > end) x = -WIDTH / 2;
      if (x < -WIDTH / 2) x = end;
      walked += SPEED * step;
      if (walked >= STEP) {
        walked -= STEP;
        drawing = (drawing + 1) % FRAMES;
        x += facing * STEP;
      }
      turned += Math.sign(facing - turned) * Math.min(Math.abs(facing - turned), step * 7);
      walker.style.transform = `translateX(${x - WIDTH / 2}px) scaleX(${turned || 0.01})`;
      strip.style.transform = `translateX(${-drawing * WIDTH}px)`;
    };
    const sight = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      box.dataset.seen = entry.isIntersecting;
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(walk);
    });
    sight.observe(box);

    const onPoint = (event) => {
      window.clearTimeout(gone);
      pointer = event.clientX - box.getBoundingClientRect().left;
    };
    // A finger leaves the moment it lifts, so the cat remembers it for a while.
    const onLeave = (event) => {
      gone = window.setTimeout(() => { pointer = null; }, event.pointerType === "mouse" ? 0 : 6000);
    };
    box.addEventListener("pointermove", onPoint);
    box.addEventListener("pointerdown", onPoint);
    box.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(gone);
      sight.disconnect();
      box.removeEventListener("pointermove", onPoint);
      box.removeEventListener("pointerdown", onPoint);
      box.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const picture = { alt: "", loading: "lazy", decoding: "async", draggable: "false" };
  return (
    <div className="cat-walk" ref={scene} aria-hidden="true">
      {[cloudOne, cloudTwo, cloudOne].map((cloud, index) => (
        <img key={index} className="cloud" src={cloud} width="320" height="140" {...picture} />
      ))}
      <img className="garden" src={garden} width="1400" height="300" {...picture} />
      <div className="cat"><img src={cat} width="3840" height="192" {...picture} /></div>
    </div>
  );
}
