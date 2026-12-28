import { useEffect, useRef, useState } from "react";
import ElasticName from "./ElasticName.jsx";
import mountStrata from "../lib/mountStrata.js";
import poster from "../assets/web/strata.webp";
import { storeys } from "../data/site.js";

const clamp = (value) => Math.min(1, Math.max(0, value));

/**
 * One building, first closed, then opened by scrolling. Point at a floor to
 * slide it out, drag to turn the whole thing, or use the list of floors.
 */
export default function Ascent() {
  const root = useRef(null);
  const frame = useRef(null);
  const hero = useRef(null);
  const marks = useRef(null);
  const control = useRef(null);
  const [scene, setScene] = useState("loading");
  const [chosen, setChosen] = useState(0); // the floor being read about
  const [touched, setTouched] = useState(-1); // the floor under the pointer, while closed
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = root.current;
    const state = { open: 0, chosen: 0, touched: -1 };
    let strata = null;
    let pointer = null;
    let queued = 0;
    let letGo = 0;
    let dragFrom = null;

    const pose = () => {
      strata?.pose({ open: state.open, active: state.open > 0.5 ? state.chosen : state.touched });
    };
    const read = () => {
      const scrolled = -hero.current.getBoundingClientRect().top / (hero.current.offsetHeight * 0.85);
      state.open = still ? Number(scrolled > 0.6) : clamp(scrolled);
      setOpen(state.open > 0.5);
      pose();
    };
    const choose = (index) => {
      state.chosen = index;
      setChosen(index);
      pose();
    };
    control.current = choose;

    const touch = (index) => {
      state.touched = index;
      setTouched(index);
      pose();
    };
    const onPick = (index) => {
      node.classList.toggle("is-over", index >= 0);
      if (index >= 0) {
        window.clearTimeout(letGo);
        letGo = 0;
        if (state.open > 0.5) choose(index);
        else touch(index);
      } else if (state.touched >= 0 && !letGo) {
        // A floor moves as it is touched, so it is not let go of at once.
        letGo = window.setTimeout(() => {
          letGo = 0;
          touch(-1);
        }, 500);
      }
    };
    const askPick = () => {
      queued ||= requestAnimationFrame(() => {
        queued = 0;
        const box = frame.current.getBoundingClientRect();
        strata?.pick({
          x: ((pointer.clientX - box.left) / box.width) * 2 - 1,
          y: 1 - ((pointer.clientY - box.top) / box.height) * 2,
        });
      });
    };
    const onMove = (event) => {
      if (dragFrom !== null) {
        strata?.turn((event.clientX - dragFrom) * 0.009);
        return;
      }
      if (event.pointerType === "touch") return;
      strata?.lean((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
      pointer = event;
      askPick();
    };
    const onDown = (event) => {
      if (event.target.closest("a, button")) return;
      pointer = event;
      askPick();
      if (event.pointerType !== "touch" && !node.classList.contains("is-over")) return;
      if (event.pointerType !== "touch") event.preventDefault(); // no text selection
      dragFrom = event.clientX;
      node.classList.add("is-turning");
    };
    const onUp = () => {
      if (dragFrom === null) return;
      dragFrom = null;
      node.classList.remove("is-turning");
      strata?.turn(0);
    };
    const onMarks = (points) => {
      points.forEach(({ x, y }, index) => {
        marks.current.children[index].style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };

    const start = () => {
      strata = mountStrata({
        frame: frame.current,
        still,
        onMarks,
        onPick,
        onReady: () => setScene("live"),
        onFail: () => setScene("none"),
      });
      read();
    };

    // Let the words paint first; the building follows.
    const saver = navigator.connection?.saveData;
    const timer = window.setTimeout(saver ? () => setScene("none") : start, 60);

    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    node.addEventListener("pointermove", onMove, { passive: true });
    node.addEventListener("pointerdown", onDown);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(letGo);
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerdown", onDown);
      strata?.dispose();
    };
  }, []);

  return (
    <div className="ascent" ref={root} data-scene={scene}>
      <div className="ascent-shaft" aria-hidden="true"><div className="ascent-scene">
        <div className="ascent-canvas" ref={frame} />
        {scene === "none" && <img className="ascent-poster" src={poster} alt="" />}
        <div className="ascent-marks" ref={marks}>
          {storeys.map((storey, index) => (
            <span key={storey.id} data-active={!open && touched === index}><b>{storey.name}</b></span>
          ))}
        </div>
      </div></div>

      <section className="hero" ref={hero} aria-label="Introduction">
        <h1 className="hero-name">
          <span className="sr-only">Pushkar Chaudhary</span>
          <span aria-hidden="true">
            <ElasticName text="Pushkar" width={88} />
            <ElasticName text="Chaudhary" width={88} />
          </span>
        </h1>
        <div className="hero-copy">
          <p className="lead">Full-stack developer in Itahari, Nepal. I build the whole product, from the screen down to the server.</p>
          <p className="actions">
            <a className="button" href="/projects">See the work</a>
            <a className="text-link" href="/contact">Get in touch</a>
          </p>
        </div>
      </section>

      <section className="storeys" aria-labelledby="storeys-title">
        <div className="storeys-inner">
          <h2 id="storeys-title">I work on every floor</h2>
          <ol className="storey-list">
            {storeys.map((storey, index) => (
              <li key={storey.id} data-active={chosen === index}>
                <button
                  type="button"
                  aria-expanded={chosen === index}
                  aria-controls={`storey-${storey.id}`}
                  onClick={() => control.current(index)}
                  onPointerEnter={(event) => event.pointerType === "mouse" && control.current(index)}
                  onFocus={() => control.current(index)}
                >
                  {storey.name}
                </button>
                <div className="storey-body" id={`storey-${storey.id}`}>
                  <p><strong>{storey.practice}.</strong> {storey.tools.map((tool) => tool.name).join(", ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
