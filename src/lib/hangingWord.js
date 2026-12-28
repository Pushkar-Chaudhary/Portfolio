import {
  AmbientLight,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshLambertMaterial,
  NoToneMapping,
  Path,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Shape,
  PCFShadowMap,
  Vector2,
  WebGLRenderer,
} from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const FOV = 26;
const DEPTH = 0.34;
const BAR_DEPTH = DEPTH + 0.012;
const WALL_GAP = 0.3; // clear space behind the letters
const INWARD_LIMIT = -0.16; // where a letter would knock the wall
const OUTWARD_LIMIT = 1.25;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const ring = (points) => points.map(([x, y]) => new Vector2(x, y));

function syllableGeometry(shapes) {
  const outlines = shapes.map(([outer, ...holes]) => {
    const shape = new Shape(ring(outer));
    shape.holes = holes.map((hole) => new Path(ring(hole)));
    return shape;
  });
  const bevel = 0.022;
  const geometry = new ExtrudeGeometry(outlines, {
    depth: DEPTH - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 3,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -DEPTH / 2 + bevel);
  const smooth = toCreasedNormals(geometry, 0.6);
  geometry.dispose();

  // Smoothing also bends the light across the flat faces; set those straight.
  const { position, normal } = smooth.attributes;
  for (let i = 0; i < position.count; i += 3) {
    const z = [position.getZ(i), position.getZ(i + 1), position.getZ(i + 2)];
    if (Math.max(...z) - Math.min(...z) > 1e-5) continue;
    for (let j = i; j < i + 3; j += 1) normal.setXYZ(j, 0, 0, Math.sign(z[0]));
  }
  return smooth;
}

/**
 * Hangs a word from a bar as wide as the slot's parent.
 * `slot` is an ordinary DOM box: CSS decides where the word goes, and the
 * camera is set so the letters land exactly on it.
 */
export default function hangWord({ canvas, stage, view: frameBox, slot, word, still }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.toneMapping = NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false; // only when a letter has moved
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const letterMaterial = new MeshLambertMaterial();
  const wallMaterial = new ShadowMaterial();

  const barZ = WALL_GAP + BAR_DEPTH / 2;
  const hingeY = -word.bar / 2;

  const wall = new Mesh(new PlaneGeometry(80, 60), wallMaterial);
  wall.receiveShadow = true;
  scene.add(wall);

  const bar = new Mesh(undefined, letterMaterial);
  bar.castShadow = true;
  bar.receiveShadow = true;
  scene.add(bar);

  const letters = word.syllables.map((syllable, index) => {
    const geometry = syllableGeometry(syllable.shapes);
    const middle = (syllable.start + syllable.end) / 2;
    geometry.translate(-middle, -hingeY, 0);
    geometry.computeBoundingBox();
    const mesh = new Mesh(geometry, letterMaterial);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const hinge = new Group();
    hinge.position.set(middle, hingeY, barZ);
    hinge.add(mesh);
    scene.add(hinge);
    const length = -geometry.boundingBox.min.y;
    return {
      hinge,
      start: syllable.start,
      end: syllable.end,
      length,
      stiffness: 34 / length, // longer syllables swing slower
      angle: still ? 0 : 0.95 - index * 0.12,
      velocity: 0,
      delay: still ? 0 : index * 0.11,
    };
  });

  const key = new DirectionalLight(0xffffff, 2.75);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.01;
  key.shadow.bias = -0.0005;
  scene.add(key, key.target);
  const fill = new AmbientLight(0xffffff, 1.15);
  scene.add(fill);

  let width = 0;
  let height = 0;
  let scale = 1; // pixels per unit on the letters' front face
  let origin = { x: 0, y: 0 };
  const view = { x: 0, y: 0, distance: 10 };
  const lean = { x: 0, y: 0, targetX: 0, targetY: 0 };

  function readTheme() {
    const style = getComputedStyle(stage);
    const color = (name) => new Color(style.getPropertyValue(name).trim());
    letterMaterial.color.copy(color("--letter"));
    wallMaterial.color.copy(color("--cast"));
    wallMaterial.opacity = Number(style.getPropertyValue("--cast-strength")) || 0.4;
    key.intensity = Number(style.getPropertyValue("--key-light")) || 2.75;
    fill.intensity = Number(style.getPropertyValue("--fill-light")) || 1.15;
  }

  function layout() {
    const stageBox = frameBox.getBoundingClientRect();
    const slotBox = slot.getBoundingClientRect();
    width = stageBox.width;
    height = stageBox.height;
    if (!width || !height || !slotBox.width) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    origin = { x: slotBox.left - stageBox.left, y: slotBox.top - stageBox.top };
    scale = slotBox.width / word.width;
    const ledge = slot.parentElement.getBoundingClientRect();
    bar.geometry.dispose();
    bar.geometry = new RoundedBoxGeometry(ledge.width / scale, word.bar + 0.05, BAR_DEPTH, 3, 0.022);
    bar.position.set((ledge.left - slotBox.left + ledge.width / 2) / scale, hingeY, barZ);
    const frontZ = barZ + DEPTH / 2;
    view.distance = height / scale / (2 * Math.tan((FOV * Math.PI) / 360)) + frontZ;
    view.x = (width / 2 - origin.x) / scale;
    view.y = (origin.y - height / 2) / scale;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Shadows have to cover the bar for as far as it can be seen.
    const reach = width / scale / 2 + 1;
    key.position.set(view.x - 3.4, 5.6, 11);
    key.target.position.set(view.x, -0.9, 0);
    Object.assign(key.shadow.camera, { left: -reach, right: reach, top: 3, bottom: -3, near: 1, far: 26 });
    key.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
  }

  let compiled = false;
  let gone = false;

  function draw() {
    if (!compiled) return;
    camera.position.set(view.x + lean.x * 0.9, view.y + lean.y * 0.5, view.distance);
    camera.lookAt(view.x, view.y, barZ);
    for (const letter of letters) {
      letter.hinge.rotation.set(-letter.angle, 0, 0);
    }
    renderer.render(scene, camera);
  }

  function step(dt) {
    let energy = 0;
    const before = letters.reduce((sum, letter) => sum + letter.angle, 0);
    for (const letter of letters) {
      if (letter.delay > 0) {
        letter.delay -= dt;
        energy = 1;
        continue;
      }
      letter.velocity += (-letter.stiffness * Math.sin(letter.angle) - 1.25 * letter.velocity) * dt;
      letter.angle += letter.velocity * dt;
      if (letter.angle < INWARD_LIMIT) {
        letter.angle = INWARD_LIMIT;
        letter.velocity *= -0.35;
      } else if (letter.angle > OUTWARD_LIMIT) {
        letter.angle = OUTWARD_LIMIT;
        letter.velocity *= -0.2;
      }
      energy += Math.abs(letter.velocity) + Math.abs(letter.angle);
    }
    const after = letters.reduce((sum, letter) => sum + letter.angle, 0);
    if (Math.abs(after - before) > 1e-5) renderer.shadowMap.needsUpdate = true;
    const ease = 1 - Math.exp(-dt * 4);
    lean.x += (lean.targetX - lean.x) * ease;
    lean.y += (lean.targetY - lean.y) * ease;
    energy += Math.abs(lean.targetX - lean.x) + Math.abs(lean.targetY - lean.y);
    return energy;
  }

  // The loop runs only while something is moving and the stage is on screen.
  let frame = 0;
  let last = 0;
  let visible = true;
  function tick(now) {
    frame = 0;
    let remaining = Math.min((now - last) / 1000, 0.05);
    last = now;
    // A frame can be stamped before the loop was started; that is not "settled".
    let energy = Infinity;
    while (remaining > 0) {
      const dt = Math.min(remaining, 1 / 120);
      energy = step(dt);
      remaining -= dt;
    }
    draw();
    if (energy > 0.004) wake();
  }
  function wake() {
    if (!compiled || frame || !visible || still) return;
    if (performance.now() - last > 100) last = performance.now() - 16;
    frame = requestAnimationFrame(tick);
  }

  const cleanups = [];
  const listen = (target, type, handler) => {
    target.addEventListener(type, handler, { passive: true });
    cleanups.push(() => target.removeEventListener(type, handler));
  };

  const redraw = () => {
    layout();
    if (width) draw();
  };
  const resize = new ResizeObserver(redraw);
  resize.observe(stage);
  resize.observe(slot);
  cleanups.push(() => resize.disconnect());

  const themeWatch = new MutationObserver(() => {
    readTheme();
    draw();
  });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  cleanups.push(() => themeWatch.disconnect());

  if (!still) {
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    sight.observe(stage);
    cleanups.push(() => sight.disconnect());

    const letterAt = (clientX, clientY) => {
      const box = frameBox.getBoundingClientRect();
      const x = (clientX - box.left - origin.x) / scale;
      const y = (clientY - box.top - origin.y) / scale;
      return letters.find((letter) => x >= letter.start && x <= letter.end && y > 0 && y < letter.length + 0.1);
    };

    let previous = null;
    listen(stage, "pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const box = stage.getBoundingClientRect();
      lean.targetX = ((event.clientX - box.left) / box.width) * 2 - 1;
      lean.targetY = 1 - ((event.clientY - box.top) / box.height) * 2;
      const now = performance.now();
      if (previous) {
        const elapsed = Math.max(now - previous.time, 8);
        const vx = (event.clientX - previous.x) / elapsed;
        const vy = (event.clientY - previous.y) / elapsed;
        const letter = letterAt(event.clientX, event.clientY);
        if (letter) {
          letter.velocity = clamp(letter.velocity - Math.hypot(vx, vy) * 0.16, -3.2, 5);
        }
      }
      previous = { x: event.clientX, y: event.clientY, time: now };
      wake();
    });
    listen(stage, "pointerleave", () => {
      lean.targetX = 0;
      lean.targetY = 0;
      previous = null;
      wake();
    });
    listen(stage, "pointerdown", (event) => {
      const letter = letterAt(event.clientX, event.clientY);
      if (!letter) return;
      letter.velocity = 4.2;
      wake();
    });

    let scrollY = window.scrollY;
    listen(window, "scroll", () => {
      const delta = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (!visible) return;
      letters.forEach((letter, index) => {
        letter.velocity = clamp(letter.velocity + delta * (0.006 + index * 0.0015), -2.4, 2.4);
      });
      wake();
    });
  }

  readTheme();
  layout();
  // Shaders compile in the background; nothing is drawn, or waited for, until then.
  renderer.compileAsync(scene, camera).then(() => {
    if (gone) return;
    compiled = true;
    redraw();
    last = performance.now();
    wake();
  });

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    cleanups.forEach((cleanup) => cleanup());
    letters.forEach(({ hinge }) => hinge.children[0].geometry.dispose());
    bar.geometry.dispose();
    wall.geometry.dispose();
    letterMaterial.dispose();
    wallMaterial.dispose();
    renderer.dispose();
  };
}
