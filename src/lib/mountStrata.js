const readSize = (frame) => ({
  width: frame.clientWidth,
  height: frame.clientHeight,
  ratio: window.devicePixelRatio || 1,
});
const readTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/**
 * Puts the building in `frame`. It is drawn in a worker where the browser allows
 * it, so setting up the scene never holds up scrolling or taps.
 */
export default function mountStrata({ frame, still, onMarks, onPick, onReady, onFail }) {
  const canvas = document.createElement("canvas");
  frame.append(canvas);
  const start = { still, size: readSize(frame), theme: readTheme() };
  let worker = null;
  let ready = null;
  let gone = false;

  if (canvas.transferControlToOffscreen && window.Worker) {
    const surface = canvas.transferControlToOffscreen();
    worker = new Worker(new URL("./strata.worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data: [event, value] }) => {
      if (event === "marks") onMarks(value);
      else if (event === "pick") onPick(value);
      else if (event === "ready") onReady();
      else onFail();
    };
    worker.onerror = onFail;
    worker.postMessage(["start", { ...start, canvas: surface }], [surface]);
  } else {
    ready = import("./strata.js").then(({ default: createStrata }) => createStrata({ ...start, canvas, onMarks, onPick }));
    ready.then(() => { if (!gone) onReady(); }, () => { if (!gone) onFail(); });
  }

  const call = (method, value) => {
    if (worker) worker.postMessage([method, value]);
    else ready.then((strata) => strata[method](value), () => {});
  };

  const resize = new ResizeObserver(() => call("resize", readSize(frame)));
  const themeWatch = new MutationObserver(() => call("theme", readTheme()));
  const sight = new IntersectionObserver(([entry]) => call("show", entry.isIntersecting));
  resize.observe(frame);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  sight.observe(frame);

  let last = "";
  return {
    /** open: 0 closed to 1 apart. active: storey index from the top, or -1. */
    pose(pose) {
      const key = `${pose.open} ${pose.active}`;
      if (key === last) return;
      last = key;
      call("pose", pose);
    },
    /** x and y from -1 to 1. */
    lean: (x, y) => call("lean", { x, y }),
    pick: (point) => call("pick", point),
    turn: (angle) => call("turn", angle),
    dispose() {
      gone = true;
      resize.disconnect();
      themeWatch.disconnect();
      sight.disconnect();
      if (worker) worker.terminate();
      else call("dispose");
      canvas.remove();
    },
  };
}
