/**
 * Pushkar's desk: a table, a chair, a Dell monitor, an HP laptop on a stand,
 * a mechanical keyboard and a wireless mouse. One unit is ten centimetres.
 * It runs in a worker so that building it never holds up the page.
 */
import {
  AmbientLight, BufferGeometry, DoubleSide, PointLight, CanvasTexture, CapsuleGeometry, Color, CylinderGeometry, DirectionalLight, Group,
  HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, ShadowMaterial, SphereGeometry, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import createPerson from "./person.js";
import createRide from "./ride.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const DESK = 7.4; // height of the table top
const paint = (color, roughness = 0.7, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
const wood = paint(0xb9793f, 0.65);
const steel = paint(0x34363a, 0.5, 0.2);
const black = paint(0x1d1f22, 0.55);
const silver = paint(0xc3c7cb, 0.4, 0.25);
const fabric = new MeshLambertMaterial({ color: 0x55677a });

const wrap = (value, limit) => Math.min(limit, Math.max(-limit, value));
const scene = new Scene();
const camera = new PerspectiveCamera(26, 1, 1, 200);
const chair = new Group();
const monitor = new Group();
const laptop = new Group();
const mouse = new Group();
const keyboard = new Group();
const bed = new Group();
scene.add(chair, monitor, laptop, mouse, keyboard, bed);

function add(parent, geometry, material, [x, y, z], [rx, ry, rz] = [0, 0, 0]) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const rod = (radius, length, end = radius) => new CylinderGeometry(end, radius, length, 24);

/** A picture drawn with canvas and used as a surface. */
function drawn(width, height, draw) {
  const canvas = new OffscreenCanvas(width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const paintAgain = () => {
    draw(canvas.getContext("2d"), width, height);
    texture.needsUpdate = true;
  };
  paintAgain();
  return { texture, paintAgain };
}
function label(parent, text, size, color, position, rotation, font = "700 88px Arial, sans-serif") {
  const { texture } = drawn(256, 128, (context) => {
    context.font = font;
    context.fillStyle = color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 128, 68);
  });
  const mesh = add(parent, new PlaneGeometry(size, size / 2), new MeshBasicMaterial({ map: texture, transparent: true }), position, rotation);
  mesh.castShadow = false;
}

function buildTable() {
  add(scene, box(14.5, 0.32, 6.6, 0.08), wood, [0, DESK - 0.16, 0]);
  for (const x of [-6.6, 6.6]) {
    for (const z of [-2.7, 2.7]) add(scene, box(0.45, DESK - 0.32, 0.45), steel, [x, (DESK - 0.32) / 2, z]);
    add(scene, box(0.35, 0.35, 5.2), steel, [x, DESK - 0.6, 0]);
  }
  add(scene, box(13, 0.45, 0.25), steel, [0, DESK - 0.6, -2.7]);
}

function buildChair() {
  chair.position.set(4.7, 0, 6.6);
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const [x, z] = [Math.cos(angle), Math.sin(angle)];
    add(chair, box(2.9, 0.26, 0.4, 0.12), black, [x * 1.45, 0.75, z * 1.45], [0, -angle, -0.07]);
    add(chair, new SphereGeometry(0.3, 16, 12), black, [x * 2.75, 0.3, z * 2.75]);
  }
  add(chair, rod(0.24, 3.6), silver, [0, 2.6, 0]);
  add(chair, rod(0.42, 1.4), black, [0, 1.5, 0]);
  add(chair, box(2.4, 0.3, 2.4), black, [0, 4.45, 0]);
  add(chair, box(4.9, 0.75, 4.7, 0.36), fabric, [0, 4.9, 0]);
  // The back leans away from the desk.
  add(chair, box(0.7, 3.4, 0.3, 0.12), black, [0, 5.9, 2.45], [0.12, 0, 0]);
  add(chair, box(4.4, 4.2, 0.5, 0.25), fabric, [0, 8.1, 2.7], [0.12, 0, 0]);
  add(chair, box(4, 0.12, 0.54, 0.05), black, [0, 7.1, 2.57], [0.12, 0, 0]);
  for (const x of [-2.65, 2.65]) {
    add(chair, box(0.28, 2.2, 0.5, 0.1), black, [x, 5.5, 0.3]);
    add(chair, box(0.6, 0.26, 2.7, 0.12), black, [x, 6.6, 0]);
  }
}

/** Under the table, for his feet. */
const footrest = new Group();
function buildFootrest() {
  footrest.position.set(-0.1, 0, 0.35);
  add(footrest, box(3.4, 0.22, 1.7, 0.1), wood, [0, 1.35, 0], [0.12, 0, 0]);
  for (const x of [-1.4, 1.4]) add(footrest, box(0.25, 1.3, 1.2, 0.08), steel, [x, 0.65, 0]);
  settle(footrest);
  scene.add(footrest);
}

/** His bed, which is only in the room while he sleeps. */
const BED = { long: 13.6, wide: 7, top: 3.5 };
function buildBed() {
  const { long, wide, top } = BED;
  const sheet = paint(0xe7e3d8, 0.95);
  const quilt = paint(0x47707a, 0.95);
  bed.position.set(0.4, 0, 12.6);
  add(bed, box(long + 0.3, 0.9, wide + 0.3, 0.15), wood, [0, 1.75, 0]);
  add(bed, box(0.45, 5.6, wide + 0.5, 0.18), wood, [-long / 2 - 0.3, 2.8, 0]);
  add(bed, box(0.4, 3.1, wide + 0.5, 0.18), wood, [long / 2 + 0.3, 1.55, 0]);
  add(bed, box(long, 1.5, wide, 0.4), sheet, [0, top - 0.75, 0]);
  add(bed, box(2.5, 0.8, 4.9, 0.38), paint(0xf6f4ee, 0.95), [-long / 2 + 1.55, top + 0.32, 0], [0, 0, -0.08]);
  // The quilt follows the body under it and falls over both sides.
  const [columns, rows] = [44, 40];
  const [left, right] = [-long / 2 + 3.55, long / 2 - 0.1];
  const surface = new PlaneGeometry(1, 1, columns, rows);
  const points = surface.attributes.position;
  const smooth = (value) => { const t = Math.min(1, Math.max(0, value)); return t * t * (3 - 2 * t); };
  for (let i = 0; i < points.count; i += 1) {
    const along = points.getX(i) + 0.5;
    const across = (0.5 - points.getY(i)) * 2; // -1 far side, 1 near side
    const x = left + (right - left) * along;
    const spread = across * (wide / 2 + 1.5);
    const over = Math.max(0, Math.abs(spread) - (wide / 2 + 0.02));
    const z = Math.sign(spread) * Math.min(Math.abs(spread), wide / 2 + 0.12);
    const knees = 0.75 * Math.exp(-(((x - 0.6) / 1.5) ** 2));
    const tall = (1.62 - 1.0 * smooth(along * 1.15)) * (1 - smooth((x - 3) / 1.6));
    const body = Math.max(0.1, tall) * Math.exp(-(((z - knees) / (1.25 + knees * 0.5)) ** 2) * 1.1);
    const folds = 0.05 * Math.sin(x * 2.3 + z * 1.4) + 0.035 * Math.sin(x * 4.1 - z * 2.2);
    points.setXYZ(i, x, top + 0.14 + body + folds - over + (over ? 0.05 * Math.sin(x * 3.1) : 0), z + Math.sign(spread) * over * 0.08);
  }
  surface.computeVertexNormals();
  quilt.side = DoubleSide;
  add(bed, surface, quilt, [0, 0, 0]);
  settle(bed);
}

let typed = "";

let on = true;
let picture = null; // the project being shown, if any
let doing = { id: "desk", screen: "type something" }; // from myDay.js
let ride = null; // the game, while it is on the monitor
let best = 0;
let face = null; // the avatar
const editor = drawn(960, 540, (context, width, height) => {
  context.fillStyle = on ? "#1b1f27" : "#0b0c0e";
  context.fillRect(0, 0, width, height);
  if (ride) {
    ride.draw(context, height, best);
    return;
  }
  if (!on) return;
  if (picture) {
    const scale = Math.max(width / picture.width, height / picture.height);
    context.drawImage(picture, (width - picture.width * scale) / 2, 0, picture.width * scale, picture.height * scale);
    return;
  }
  context.font = "500 40px ui-monospace, Consolas, Menlo, monospace";
  context.textBaseline = "top";
  context.fillStyle = "#8b94a5";
  context.fillText(`// ${doing.screen}`, 56, 52);
  context.fillStyle = "#f0c14b";
  context.fillText("hello", 56, 118);
  context.fillStyle = "#e8ebf0";
  context.fillText(" = \"I'm Pushkar\"", 56 + context.measureText("hello").width, 118);
  const lines = typed.split("\n").flatMap((line) => line.match(/.{1,36}/g) ?? [""]).slice(-5);
  context.fillStyle = "#9fd8b4";
  lines.forEach((line, index) => context.fillText(line, 56, 200 + index * 60));
  context.fillRect(60 + context.measureText(lines.at(-1)).width, 198 + (lines.length - 1) * 60, 20, 44);
});

function buildMonitor() {
  monitor.position.set(-1.2, DESK, -1.5);
  monitor.rotation.y = -0.3;
  add(monitor, box(2.6, 0.12, 1.9, 0.05), black, [0, 0.06, 0]);
  add(monitor, box(0.75, 3, 0.25, 0.08), black, [0, 1.5, -0.45]);
  add(monitor, box(1.6, 1.6, 0.35, 0.1), black, [0, 3, -0.28]);
  add(monitor, box(5.6, 3.42, 0.24, 0.05), black, [0, 3.05, 0]);
  const screen = add(monitor, new PlaneGeometry(5.42, 3.05), new MeshBasicMaterial({ map: editor.texture }), [0, 3.15, 0.125]);
  screen.castShadow = false;
  label(monitor, "DELL", 0.42, "#c9ccd1", [0, 1.48, 0.128]);
  label(monitor, "DELL", 1.3, "#7b8087", [0, 3.4, -0.46], [0, Math.PI, 0]);
}

function buildLaptop() {
  laptop.position.set(4.6, DESK, -0.9);
  laptop.rotation.y = -0.38;
  // The stand: two bent arms and a base.
  add(laptop, box(2.5, 0.1, 2.1, 0.04), silver, [0, 0.05, -0.1]);
  for (const x of [-0.95, 0.95]) {
    add(laptop, box(0.32, 0.1, 2, 0.04), silver, [x, 0.72, -0.35], [0.75, 0, 0]);
    add(laptop, box(0.32, 0.1, 2.5, 0.04), silver, [x, 1.42, 0], [0.2, 0, 0]);
    add(laptop, box(0.32, 0.3, 0.1, 0.04), silver, [x, 1.29, 1.22], [0.2, 0, 0]);
  }
  const body = new Group();
  body.position.set(0, 1.56, 0);
  body.rotation.x = 0.2;
  laptop.add(body);
  add(body, box(3.6, 0.17, 2.4, 0.07), silver, [0, 0, 0]);
  add(body, box(3.15, 0.03, 1.1, 0.01), black, [0, 0.085, -0.35]);
  add(body, box(1.1, 0.02, 0.7, 0.01), paint(0xb0b5ba, 0.5), [0, 0.085, 0.72]);
  const lid = new Group();
  lid.position.set(0, 0.08, -1.18);
  lid.rotation.x = -0.42;
  body.add(lid);
  add(lid, box(3.6, 2.35, 0.1, 0.045), silver, [0, 1.17, 0]);
  const code = drawn(512, 320, (context, width, height) => {
    context.fillStyle = "#f3efe6";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#e0dacd";
    context.fillRect(0, 0, 110, height);
    const colors = ["#c0492f", "#2f6a4c", "#3b5f86", "#8a8577"];
    [120, 210, 160, 260, 90, 230, 180, 130].forEach((length, i) => {
      context.fillStyle = colors[i % 4];
      context.fillRect(140 + (i % 3) * 22, 34 + i * 33, length, 11);
    });
  });
  const face = add(lid, new PlaneGeometry(3.4, 2.12), new MeshBasicMaterial({ map: code.texture }), [0, 1.2, 0.052]);
  face.castShadow = false;
  label(lid, "hp", 1.1, "#5d6369", [0, 1.2, -0.053], [0, Math.PI, 0], "italic 700 92px Arial, sans-serif");
}

function buildMouse() {
  mouse.position.set(2.15, DESK + 0.05, 1.55);
  mouse.rotation.y = -0.12;
  const shell = add(mouse, new CapsuleGeometry(0.31, 0.45, 12, 28), black, [0, 0.12, 0], [Math.PI / 2, 0, 0]);
  shell.scale.set(1, 1, 0.72);
  add(mouse, rod(0.09, 0.07), paint(0xe2603f), [0, 0.33, -0.27], [0, 0, Math.PI / 2]);
}

/** Every key: its code, its width, and what it types. */
const ROWS = [
  ["Escape", ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`), "PrintScreen", "Delete", "Home"],
  ["Backquote", ..."1234567890".split("").map((n) => `Digit${n}`), "Minus", "Equal", "Backspace:2", "PageUp"],
  ["Tab:1.5", ..."QWERTYUIOP".split("").map((l) => `Key${l}`), "BracketLeft", "BracketRight", "Backslash:1.5", "PageDown"],
  ["CapsLock:1.75", ..."ASDFGHJKL".split("").map((l) => `Key${l}`), "Semicolon", "Quote", "Enter:2.25", "End"],
  ["ShiftLeft:2.25", ..."ZXCVBNM".split("").map((l) => `Key${l}`), "Comma", "Period", "Slash", "ShiftRight:1.75", "ArrowUp", "Insert"],
  ["ControlLeft:1.25", "MetaLeft:1.25", "AltLeft:1.25", "Space:6.25", "AltRight", "Fn", "ControlRight", "ArrowLeft", "ArrowDown", "ArrowRight"],
];
const SIGNS = { Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Space: " ", Backquote: "`", Enter: "Enter", Backspace: "Backspace" };
const PITCH = 0.215;
const keys = [];
let caps;
function buildKeyboard() {
  keyboard.position.set(-1.35, DESK + 0.05, 1.55);
  keyboard.rotation.x = 0.06;
  add(scene, box(9.4, 0.05, 3, 0.02), paint(0x3a4a57, 0.95), [-0.1, DESK + 0.025, 1.5]);
  add(keyboard, box(16 * PITCH + 0.22, 0.24, 6 * PITCH + 0.22, 0.08), black, [0, 0.14, 0]);
  ROWS.forEach((row, line) => {
    let pen = 0;
    row.forEach((entry) => {
      const [code, size = "1"] = entry.split(":");
      const width = Number(size);
      keys.push({ code, width, x: (pen + width / 2 - 8) * PITCH, z: (line - 2.5) * PITCH, down: 0, target: 0 });
      pen += width;
    });
  });
  caps = new InstancedMesh(box(1, 0.16, PITCH * 0.86, 0.035), paint(0xffffff, 0.6), keys.length);
  caps.castShadow = true;
  caps.receiveShadow = true;
  const [plain, grey, accent] = [new Color(0xeeeae0), new Color(0x8d959c), new Color(0xe2603f)];
  keys.forEach((key, index) => {
    const letter = /^(Key|Digit|Space|F\d)/.test(key.code) || (SIGNS[key.code] && key.code !== "Enter" && key.code !== "Backspace");
    caps.setColorAt(index, key.code === "Escape" || key.code === "Enter" ? accent : letter ? plain : grey);
  });
  keyboard.add(caps);
  placeKeys();
}
const matrix = new Matrix4();
function placeKeys() {
  keys.forEach((key, index) => {
    matrix.makeScale(key.width * PITCH - PITCH * 0.14, 1, 1).setPosition(key.x, 0.31 - key.down * 0.075, key.z);
    caps.setMatrixAt(index, matrix);
  });
  caps.instanceMatrix.needsUpdate = true;
}

/** Fold still parts into one mesh per material, so there is little to draw. */
function settle(group) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  const byMaterial = new Map();
  group.traverse((mesh) => {
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.material.map) return;
    byMaterial.set(mesh.material, [...(byMaterial.get(mesh.material) ?? []), mesh]);
  });
  for (const [material, meshes] of byMaterial) {
    if (meshes.length < 2) continue;
    const parts = meshes.map((mesh) => {
      const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      return geometry.applyMatrix4(inverse.clone().multiply(mesh.matrixWorld));
    });
    const merged = new BufferGeometry();
    for (const name of ["position", "normal"]) {
      const Type = parts[0].attributes[name].constructor;
      const values = new Float32Array(parts.reduce((sum, part) => sum + part.attributes[name].array.length, 0));
      let offset = 0;
      for (const part of parts) {
        values.set(part.attributes[name].array, offset);
        offset += part.attributes[name].array.length;
      }
      merged.setAttribute(name, new Type(values, 3));
    }
    meshes.forEach((mesh) => mesh.removeFromParent());
    add(group, merged, material, [0, 0, 0]);
  }
}

let renderer;
let still = false;
let visible = true;
let frame = 0;
let last = 0;
const FACING = Math.PI - 0.5; // the chair is turned to the visitor
let front = -0.36; // the side the room is seen from: from his left while he works
let yaw = front;
let yawAim = front;
let spin = FACING;
let spinAim = FACING;
let lean = 0; // 0 is the whole room, 1 is close to the monitor
let leanAim = 0;
let dark = 0;
let darkAim = 0;
let person;
let gaze = [0, 0]; // where he is looking, and where he wants to
let gazeAim = [0, 0];
let blink = 0;
let working = 0; // timers for what he does by himself
let glance = 0;
let beat = 0;
let busyUntil = 0;
const SCREEN = [0.2, 0.08];
const VISITOR = [0.98, 0.04];
let lights;
const screenAt = new Vector3(-0.9, 10.1, -1.3);
const centre = new Vector3();
const DAY_VIEW = new Vector3(0.7, 4.9, 1.6);
const WORK_VIEW = new Vector3(-0.4, 5.35, 1.25);
const NIGHT_VIEW = new Vector3(0.9, 4.45, 6);
const target = DAY_VIEW.clone();
let distance = 40;
let closeUp = 18;

function look() {
  const lift = 0.4 - lean * 0.27;
  const angle = yaw * (1 - lean) - 0.3 * lean;
  const room = distance * (bed.visible ? 1.22 : footrest.visible ? 1.06 : 1);
  const away = room + (closeUp - room) * lean;
  centre.lerpVectors(target, screenAt, lean);
  camera.position.set(
    centre.x + Math.sin(angle) * Math.cos(lift) * away,
    centre.y + Math.sin(lift) * away,
    centre.z + Math.cos(angle) * Math.cos(lift) * away,
  );
  camera.lookAt(centre);
}
/** The light switch: by day a sunny room, by night the monitor's own glow. */
function light() {
  const mix = (day, night) => day + (night - day) * dark;
  lights.sun.intensity = mix(2.6, 0.35);
  lights.fill.intensity = mix(0.7, 0.45);
  lights.sky.intensity = mix(1.3, 0.5);
  lights.glow.intensity = mix(0, on ? 60 : 0);
  lights.floor.opacity = mix(0.2, 0.42);
}
function tick() {
  frame = 0;
  const now = performance.now();
  const step = Math.min((now - last) / 1000, 0.05);
  last = now;
  const ease = still ? 1 : 1 - Math.exp(-step * 7);
  yaw += (yawAim - yaw) * ease;
  lean += (leanAim - lean) * (still ? 1 : 1 - Math.exp(-step * 5));
  dark += (darkAim - dark) * ease;
  light();
  if (ride && !ride.done) {
    ride.step(step);
    if (ride.done) finish();
    editor.paintAgain();
  }
  let moving = Boolean(ride && !ride.done) || Math.abs(yawAim - yaw) + Math.abs(leanAim - lean) + Math.abs(darkAim - dark) > 0.0008;

  if (now < busyUntil) {
    beat += step * 17;
    person.typing(beat);
    moving = true;
  }
  // Up close you see the monitor the way he does.
  const near = doing.id !== "college" && lean > 0.3;
  if (chair.visible === near) {
    chair.visible = !near;
    renderer.shadowMap.needsUpdate = true;
  }

  let keysMoved = false;
  for (const key of keys) {
    const change = (key.target - key.down) * (1 - Math.exp(-step * 38));
    if (Math.abs(key.target - key.down) < 0.01) {
      if (key.down === key.target) continue;
      key.down = key.target;
    } else key.down += change;
    keysMoved = true;
  }
  if (keysMoved) placeKeys();

  const turn = [0, 1].map((i) => (gazeAim[i] - gaze[i]) * (still ? 1 : 1 - Math.exp(-step * 6)));
  if (person && Math.abs(turn[0]) + Math.abs(turn[1]) > 0.0004) {
    gaze = gaze.map((value, i) => value + turn[i]);
    person.turn(...gaze);
    moving = true;
  }

  if (Math.abs(spinAim - spin) > 0.002) {
    spin += (spinAim - spin) * (still ? 1 : 1 - Math.exp(-step * 2));
    chair.rotation.y = spin;
    renderer.shadowMap.needsUpdate = true;
    moving = true;
  }
  look();
  renderer.render(scene, camera);
  if (visible && (moving || keysMoved)) frame = requestAnimationFrame(tick);
}
function wake() {
  if (!visible || !renderer || frame) return;
  last = performance.now() - 16;
  frame = requestAnimationFrame(tick);
}

function finish() {
  const result = ride.result();
  best = best ? Math.min(best, result.seconds) : result.seconds;
  self.postMessage({ type: "ride", ...result, best });
}
function hop() {
  if (ride.done) ride = createRide(face);
  else ride.hop();
  wake();
}

function type(character) {
  if (character === "Backspace") typed = typed.slice(0, -1);
  else if (character === "Enter") typed += "\n";
  else if (character.length === 1) typed += character;
  else return;
  typed = typed.slice(-400);
  on = true;
  editor.paintAgain();
}
function press(code, value) {
  const key = keys.find((item) => item.code === code);
  if (!key) return;
  key.target = value;
  wake();
}

const pictures = new Map();
let wanted = null;
function fetchPicture(address) {
  if (!pictures.has(address)) {
    const load = fetch(address).then((response) => response.blob()).then((blob) => createImageBitmap(blob));
    pictures.set(address, load.catch(() => {
      pictures.delete(address);
      return null;
    }));
  }
  return pictures.get(address);
}
/** Who is where at this hour: on the chair, at college, or in bed. */
function arrange() {
  const asleep = doing.id === "asleep";
  bed.visible = asleep;
  const away = doing.id === "college";
  chair.position.set(asleep || away ? 4.7 : -0.1, 0, away ? 6.6 : asleep ? 4.4 : 3.9);
  spin = spinAim = away ? FACING : asleep ? 0.12 : 0;
  chair.rotation.y = spin;
  footrest.visible = !asleep && !away;
  target.copy(asleep ? NIGHT_VIEW : away ? DAY_VIEW : WORK_VIEW);
  front = asleep || away ? -0.36 : -1.36;
  yaw = yawAim = front;
  person.whole.visible = !away;
  person.pose(asleep);
  if (asleep) {
    bed.add(person.whole);
    person.whole.scale.setScalar(1);
    person.whole.position.set(-2.75, BED.top + 0.05, 0);
    person.whole.rotation.y = 0;
  } else {
    chair.add(person.whole);
    person.whole.scale.setScalar(1.25);
    person.whole.position.set(0, 5.22, 1);
    person.whole.rotation.y = Math.PI;
  }
  gaze = asleep ? [0, 0] : [...SCREEN];
  gazeAim = [...gaze];
  if (still && !asleep) gaze = gazeAim = [0.7, 0.05];
  person.turn(...gaze);
  renderer.shadowMap.needsUpdate = true;
  clearTimeout(blink);
  clearTimeout(working);
  clearTimeout(glance);
  if (asleep || away || still) return;
  blinkSoon();
  workSoon(600);
}
/** He types for a while, then sometimes looks round at whoever is there. */
function workSoon(wait) {
  working = setTimeout(() => {
    if (visible && !ride && lean < 0.3) {
      typeALittle(9 + Math.floor(Math.random() * 9));
      if (Math.random() < 0.55) glance = setTimeout(() => lookRound(1700), 2300);
    }
    workSoon(3800 + Math.random() * 3200);
  }, wait);
}
function typeALittle(count) {
  busyUntil = performance.now() + count * 125;
  const letters = keys.filter((key) => /^(Key[A-Z]|Space)/.test(key.code));
  for (let i = 0; i < count; i += 1) {
    const { code } = letters[Math.floor(Math.random() * letters.length)];
    setTimeout(() => press(code, 1), i * 125);
    setTimeout(() => press(code, 0), i * 125 + 80);
  }
  wake();
}
function lookRound(time, by = [0, 0]) {
  clearTimeout(glance);
  gazeAim = VISITOR.map((value, i) => value + by[i]);
  glance = setTimeout(() => {
    gazeAim = [...SCREEN];
    wake();
  }, time);
  wake();
}
function blinkSoon() {
  blink = setTimeout(() => {
    person.eyes(false);
    wake();
    blink = setTimeout(() => {
      person.eyes(true);
      wake();
      blinkSoon();
    }, 130);
  }, 2400 + Math.random() * 4200);
}
/** Someone is poking him: he opens his eyes for a moment. */
function disturb() {
  clearTimeout(blink);
  person.eyes(true);
  blink = setTimeout(() => {
    person.eyes(false);
    wake();
  }, 3000);
}

const ray = new Raycaster();
const actions = {
  start({ canvas, width, height, ratio, reduced, night, face: address, day, record }) {
    still = reduced;
    doing = day;
    best = record;
    editor.paintAgain();
    dark = darkAim = night ? 1 : 0;
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    buildTable();
    buildChair();
    buildMonitor();
    buildLaptop();
    buildMouse();
    buildKeyboard();
    buildBed();
    buildFootrest();
    [chair, monitor, laptop].forEach(settle);
    person = createPerson({ add, settle, box });
    arrange();

    const floor = new Mesh(new PlaneGeometry(120, 120), new ShadowMaterial({ opacity: 0.22 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    const fill = new AmbientLight(0xffffff);
    const sky = new HemisphereLight(0xffffff, 0xb7a892);
    const glow = new PointLight(0xa8c8ff, 0, 30, 1.6);
    glow.position.set(-1.2, DESK + 3.4, 0.6);
    scene.add(floor, fill, sky, glow);
    const sun = new DirectionalLight(0xfff2df, 2.6);
    sun.position.set(-12, 24, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 60 });
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 4;
    scene.add(sun);
    lights = { sun, fill, sky, glow, floor: floor.material };
    light();
    // The game still uses his picture.
    fetchPicture(address).then((image) => { face = image; });
    renderer.shadowMap.needsUpdate = true;
    if (!still) yaw = front - 0.4;
    actions.size({ width, height, ratio });
    self.postMessage({ type: "ready" });
    wake();
  },
  size({ width, height, ratio }) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    distance = Math.max(36, 43 / camera.aspect);
    closeUp = Math.max(13.5, 16 / camera.aspect);
    camera.updateProjectionMatrix();
    look();
    renderer.render(scene, camera);
  },
  turn({ by }) {
    yawAim = front + wrap(yawAim + by - front, 0.95);
    wake();
  },
  tap({ x, y }) {
    ray.setFromCamera(new Vector2(x, y), camera);
    const [hit] = ray.intersectObjects([chair, monitor, laptop, keyboard, ...(bed.visible ? [bed] : [])], true);
    if (ride) {
      hop();
      return;
    }
    if (!hit) return;
    const inside = (group) => {
      for (let item = hit.object; item; item = item.parent) if (item === group) return true;
      return false;
    };
    if (hit.object === caps) {
      const { code } = keys[hit.instanceId];
      press(code, 1);
      setTimeout(() => press(code, 0), 110);
      type(SIGNS[code] ?? code.match(/^(?:Key|Digit)(.)$/)?.[1].toLowerCase() ?? "");
    } else if (inside(bed)) disturb();
    else if (inside(chair) && doing.id !== "college") {
      if (still) return;
      person.eyes(false);
      setTimeout(() => {
        person.eyes(true);
        wake();
      }, 140);
      lookRound(2600);
    } else if (inside(chair)) spinAim += Math.PI * 2;
    else if (inside(monitor)) {
      on = !on;
      editor.paintAgain();
    }
    wake();
  },
  key({ code, value, down }) {
    press(code, down ? 1 : 0);
    if (down && !still) busyUntil = performance.now() + 260;
    if (ride) {
      if (down && /^(Space|ArrowUp)$/.test(code)) hop();
    } else if (down) type(value);
    wake();
  },
  night({ value }) {
    darkAim = value ? 1 : 0;
    wake();
  },
  day({ value }) {
    const same = doing.id === value.id;
    doing = value;
    if (!same) arrange();
    editor.paintAgain();
    wake();
  },
  /** The pointer, from the middle of the scene: he looks at it. */
  gaze({ x, y }) {
    if (doing.id === "asleep" || doing.id === "college" || still || Math.abs(x) > 0.8 || Math.abs(y) > 0.7) return;
    lookRound(2200, [wrap(x * 0.3, 0.2), wrap(y * 0.35, 0.2)]);
  },
  ride({ value }) {
    ride = value ? createRide(face) : null;
    on = true;
    leanAim = ride || wanted ? 1 : 0;
    editor.paintAgain();
    wake();
  },
  async preview({ address }) {
    wanted = address;
    leanAim = ride || address ? 1 : 0;
    wake();
    const next = address ? await fetchPicture(address) : null;
    if (wanted !== address) return;
    picture = next;
    on = true;
    editor.paintAgain();
    wake();
  },
  visible({ value }) {
    visible = value;
    if (visible) wake();
  },
};
self.onmessage = ({ data }) => {
  try {
    actions[data.type](data);
  } catch (error) {
    self.postMessage({ type: "failed", reason: String(error) });
  }
};
