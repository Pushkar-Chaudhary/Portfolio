/** Runs the avatar's worker and tells it where the cursor is. */
export default async function liveAvatar({ canvas, image }) {
  const worker = new Worker(new URL("./liveAvatar.worker.js", import.meta.url), { type: "module" });
  const surface = canvas.transferControlToOffscreen();
  const send = (type, detail, transfer) => worker.postMessage({ type, ...detail }, transfer);
  const size = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    return {
      width: Math.max(1, Math.round(canvas.clientWidth * ratio)),
      height: Math.max(1, Math.round(canvas.clientHeight * ratio)),
    };
  };
  try {
    let picture = null;
    let transfer = [];
    if ("createImageBitmap" in window) {
      try {
        picture = await createImageBitmap(image, { premultiplyAlpha: "premultiply" });
        transfer = [picture];
      } catch {
        picture = null;
        transfer = [];
      }
    }
    await new Promise((resolve, reject) => {
      worker.onmessage = ({ data }) => (data === "ready" ? resolve() : reject(new Error(data)));
      worker.onerror = (event) => {
        event.preventDefault();
        reject(new Error(event.message || "The avatar worker failed"));
      };
      send("start", { canvas: surface, picture, address: image.currentSrc, ...size() }, [surface, ...transfer]);
    });
  } catch (error) {
    worker.terminate();
    throw error;
  }

  let visible = true;
  let timer = 0;
  const blink = () => send("blink");
  const plan = () => {
    timer = window.setTimeout(() => {
      if (visible && !document.hidden) blink();
      plan();
    }, 2600 + Math.random() * 3200);
  };
  const onPointer = (event) => {
    if (!visible) return;
    const box = canvas.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width * 0.5);
    const dy = event.clientY - (box.top + box.height * 0.29);
    const reach = Math.hypot(dx, dy) + box.width * 0.6;
    send("look", { x: dx / reach, y: dy / reach });
  };
  const resize = new ResizeObserver(() => send("size", size()));
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    send("visible", { value: visible });
  });
  resize.observe(canvas);
  sight.observe(canvas);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("pointerdown", onPointer, { passive: true });
  plan();

  return {
    blink,
    dispose() {
      window.clearTimeout(timer);
      resize.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      worker.terminate();
    },
  };
}
