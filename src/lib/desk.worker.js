/**
 * Pushkar's desk: a table, a chair, a Dell monitor, an HP laptop on a stand,
 * a mechanical keyboard and a wireless mouse. One unit is ten centimetres.
 * It runs in a worker so that building it never holds up the page.
 */
import {
  AmbientLight, BufferGeometry, CanvasTexture, CapsuleGeometry, Color, CylinderGeometry, DirectionalLight, Group,
  HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, ShadowMaterial, SphereGeometry, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const DESK = 7.4; // height of the table top
const paint = (color, roughness = 0.7, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
const wood = paint(0xb9793f, 0.65);
const steel = paint(0x34363a, 0.5, 0.2);
const black = paint(0x1d1f22, 0.55);
const silver = paint(0xc3c7cb, 0.4, 0.25);
const fabric = new MeshLambertMaterial({ color: 0x2f343b });

const scene = new Scene();
const camera = new PerspectiveCamera(26, 1, 1, 200);
const chair = new Group();
const monitor = new Group();
const laptop = new Group();
const mouse = new Group();
const keyboard = new Group();
scene.add(chair, monitor, laptop, mouse, keyboard);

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
  chair.position.set(4.3, 0, 6.1);
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const [x, z] = [Math.cos(angle), Math.sin(angle)];
    add(chair, box(2.9, 0.26, 0.4, 0.12), black, [x * 1.45, 0.75, z * 1.45], [0, -angle, -0.07]);
    add(chair, new SphereGeometry(0.3, 16, 12), black, [x * 2.75, 0.3, z * 2.75]);
  }
  add(chair, rod(0.24, 3), silver, [0, 2.3, 0]);
  add(chair, rod(0.42, 1.4), black, [0, 1.5, 0]);
  add(chair, box(2.4, 0.3, 2.4), black, [0, 3.95, 0]);
  add(chair, box(4.9, 0.75, 4.7, 0.36), fabric, [0, 4.4, 0]);
  // The back leans away from the desk.
  add(chair, box(0.7, 3.4, 0.3, 0.12), black, [0, 5.4, 2.45], [0.12, 0, 0]);
  add(chair, box(4.4, 4.2, 0.5, 0.25), fabric, [0, 7.6, 2.7], [0.12, 0, 0]);
  add(chair, box(4, 0.12, 0.54, 0.05), black, [0, 6.6, 2.57], [0.12, 0, 0]);
  for (const x of [-2.65, 2.65]) {
    add(chair, box(0.28, 2.2, 0.5, 0.1), black, [x, 5.3, 0.3]);
    add(chair, box(0.6, 0.26, 2.7, 0.12), black, [x, 6.45, 0]);
  }
}

let typed = "";

let on = true;
const editor = drawn(960, 540, (context, width, height) => {
  context.fillStyle = on ? "#1b1f27" : "#0b0c0e";
  context.fillRect(0, 0, width, height);
  if (!on) return;
  context.font = "500 40px ui-monospace, Consolas, Menlo, monospace";
  context.textBaseline = "top";
  context.fillStyle = "#8b94a5";
  context.fillText("// type something", 56, 52);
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
let yaw = -0.5;
let yawAim = -0.5;
let spin = 0.85;
let spinSpeed = 0;
const target = new Vector3(0.7, 5.5, 1.6);
let distance = 40;

function look() {
  const lift = 0.44;
  camera.position.set(
    target.x + Math.sin(yaw) * Math.cos(lift) * distance,
    target.y + Math.sin(lift) * distance,
    target.z + Math.cos(yaw) * Math.cos(lift) * distance,
  );
  camera.lookAt(target);
}
function tick() {
  frame = 0;
  const now = performance.now();
  const step = Math.min((now - last) / 1000, 0.05);
  last = now;
  const ease = still ? 1 : 1 - Math.exp(-step * 7);
  yaw += (yawAim - yaw) * ease;
  let moving = Math.abs(yawAim - yaw) > 0.0005;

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

  if (Math.abs(spinSpeed) > 0.02) {
    spin += spinSpeed * step;
    spinSpeed *= Math.exp(-step * 1.5);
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

const ray = new Raycaster();
const actions = {
  start({ canvas, width, height, ratio, reduced }) {
    still = reduced;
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
    [chair, monitor, laptop].forEach(settle);
    chair.rotation.y = spin;

    const floor = new Mesh(new PlaneGeometry(120, 120), new ShadowMaterial({ opacity: 0.22 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor, new AmbientLight(0xffffff, 0.7), new HemisphereLight(0xffffff, 0xb7a892, 1.3));
    const sun = new DirectionalLight(0xfff2df, 2.6);
    sun.position.set(-12, 24, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 });
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 4;
    scene.add(sun);
    renderer.shadowMap.needsUpdate = true;
    if (!still) yaw = -1;
    actions.size({ width, height, ratio });
    self.postMessage({ type: "ready" });
    wake();
  },
  size({ width, height, ratio }) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    distance = Math.max(35, 47 / camera.aspect);
    camera.updateProjectionMatrix();
    look();
    renderer.render(scene, camera);
  },
  turn({ by }) {
    yawAim += by;
    wake();
  },
  tap({ x, y }) {
    ray.setFromCamera(new Vector2(x, y), camera);
    const [hit] = ray.intersectObjects([chair, monitor, laptop, keyboard], true);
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
    } else if (inside(chair)) {
      if (still) {
        spin += Math.PI / 4;
        chair.rotation.y = spin;
        renderer.shadowMap.needsUpdate = true;
      } else spinSpeed += 7;
    } else if (inside(monitor)) {
      on = !on;
      editor.paintAgain();
    }
    wake();
  },
  key({ code, value, down }) {
    press(code, down ? 1 : 0);
    if (down) type(value);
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
