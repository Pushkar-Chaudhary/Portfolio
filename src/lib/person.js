/**
 * Pushkar's avatar as a real 3D figure, built from simple shapes after the
 * picture in assets/avatar-original.png. One unit is ten centimetres, he faces
 * +z, and the origin is where he sits.
 */
import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Group, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector3,
} from "three";

const paint = (color, roughness = 0.75) => new MeshStandardMaterial({ color, roughness });
const skin = paint(0xc4865c, 0.7);
const blush = paint(0xdc7a80, 0.8);
const nose = paint(0xc87c5a, 0.75);
const hair = paint(0x25211f, 0.6);
const ink = paint(0x151414, 0.35);
const lips = paint(0x8f3f45, 0.7);
const moustache = paint(0x9a6a48, 0.8);
const shirt = paint(0xe9e9ea, 0.8);
const trousers = paint(0x37312f, 0.85);
const shoe = paint(0xf0f0ef, 0.6);

/** A soft tube through `points`, as thick as `radii` says, with round ends. */
export function limb(points, radii, { around = 16, along = 22, open = false } = {}) {
  const curve = new CatmullRomCurve3(points.map((point) => new Vector3(...point)));
  const length = curve.getLength();
  const steps = Array.from({ length: along + 1 }, (_, i) => (1 - Math.cos((i / along) * Math.PI)) / 2);
  const frames = curve.computeFrenetFrames(200);
  const position = [];
  const index = [];
  steps.forEach((t, ring) => {
    const at = t * (radii.length - 1);
    const from = Math.min(Math.floor(at), radii.length - 2);
    let radius = radii[from] + (radii[from + 1] - radii[from]) * (at - from);
    const end = Math.min(t, open ? 1 : 1 - t) * length;
    if (end < radius) radius = Math.sqrt(Math.max(1e-5, radius ** 2 - (radius - end) ** 2));
    const centre = curve.getPointAt(t);
    const frame = Math.round(t * 200);
    for (let i = 0; i < around; i += 1) {
      const angle = (i / around) * Math.PI * 2;
      position.push(...centre.clone()
        .addScaledVector(frames.normals[frame], Math.cos(angle) * radius)
        .addScaledVector(frames.binormals[frame], Math.sin(angle) * radius).toArray());
      if (ring === along) continue;
      const [a, b] = [ring * around + i, ring * around + ((i + 1) % around)];
      index.push(a, b, a + around, b, b + around, a + around);
    }
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

export default function createPerson({ add, settle, box }) {
  const ball = (parent, material, position, [x, y, z], rotation) => {
    const mesh = add(parent, new SphereGeometry(1, 28, 20), material, position, rotation);
    mesh.scale.set(x, y, z);
    return mesh;
  };

  /* ---------- head ---------- */
  const [HX, HY, HZ] = [0.88, 0.96, 0.86];
  const head = new Group();
  const still = new Group();
  head.add(still);
  /** A place on the face, and the way the face points there. */
  const onFace = (x, y, lift = 0) => {
    const z = HZ * Math.sqrt(Math.max(0, 1 - (x / HX) ** 2 - (y / HY) ** 2));
    const out = new Vector3(x / HX ** 2, y / HY ** 2, z / HZ ** 2).normalize();
    return [[x + out.x * lift, y + out.y * lift, z + out.z * lift], [Math.atan2(-out.y, out.z), Math.asin(out.x), 0]];
  };
  ball(still, skin, [0, 0, 0], [HX, HY, HZ]);
  for (const side of [-1, 1]) {
    ball(still, skin, [side * 0.93, -0.03, -0.02], [0.17, 0.27, 0.22], [0, side * -0.3, 0]);
    ball(still, nose, [side * 0.99, -0.03, 0.09], [0.09, 0.16, 0.12], [0, side * -0.3, 0]);
    const [cheek, cheekTurn] = onFace(side * 0.45, -0.13, -0.005);
    ball(still, blush, cheek, [0.145, 0.105, 0.035], cheekTurn);
    const brow = [[0.2, 0.325], [0.31, 0.365], [0.46, 0.3]].map(([x, y]) => onFace(side * x, y, 0.02)[0]);
    add(still, limb(brow, [0.034, 0.042, 0.018], { around: 10, along: 12 }), hair, [0, 0, 0]);
    const lip = [[0.03, -0.165], [0.12, -0.165], [0.22, -0.195]].map(([x, y]) => onFace(side * x, y, 0.005)[0]);
    add(still, limb(lip, [0.018, 0.026, 0.01], { around: 8, along: 10 }), moustache, [0, 0, 0]);
  }
  ball(still, nose, onFace(0, 0.0, 0.05)[0], [0.095, 0.115, 0.1]);
  add(still, limb([[-0.14, -0.255], [0, -0.32], [0.15, -0.24]].map(([x, y]) => onFace(x, y, 0.004)[0]), [0.014, 0.026, 0.014], { around: 8, along: 12 }), lips, [0, 0, 0]);

  // Hair: a cap, then locks laid over the skull from the crown, in three layers.
  const cap = add(still, new SphereGeometry(1, 32, 18, 0, Math.PI * 2, 0, 1.42), hair, [0, 0.03, -0.02], [-0.72, 0, 0]);
  cap.scale.set(HX * 1.05, HY * 1.05, HZ * 1.07);
  const lock = (angle, from, to, out, thick, flick, swirl) => {
    const path = [0, 0.3, 0.62, 0.86, 1].map((t) => {
      const down = from + (to - from) * t;
      const turn = angle + swirl * (t - 0.6);
      const r = out + (t === 1 ? flick : 0);
      return [Math.sin(down) * Math.sin(turn) * HX * r, Math.cos(down) * HY * r, Math.sin(down) * Math.cos(turn) * HZ * r];
    });
    add(still, limb(path, [thick * 0.6, thick, thick * 1.05, thick * 0.6, 0.012], { around: 10, along: 14 }), hair, [0, 0.02, 0]);
  };
  const vary = (i, size) => Math.sin(i * 12.9898) * size;
  const LOW = 19;
  for (let i = 0; i < LOW; i += 1) {
    const angle = (i / LOW) * Math.PI * 2;
    const front = (1 + Math.cos(angle)) / 2;
    lock(angle, 0.25, 1.98 - front * 1.06 + vary(i, 0.07), 1.06, 0.175, 0.03 + (1 - front) * 0.06, 0.3 + vary(i + 3, 0.12));
  }
  for (let i = 0; i < 14; i += 1) {
    const angle = (i / 14) * Math.PI * 2 + 0.2;
    const front = (1 + Math.cos(angle)) / 2;
    lock(angle, 0.12, 1.28 - front * 0.42 + vary(i, 0.09), 1.15, 0.17, 0.12, 0.45 + vary(i + 5, 0.2));
  }
  for (let i = 0; i < 7; i += 1) lock((i / 7) * Math.PI * 2 + 0.5, 0.02, 0.72 + vary(i, 0.12), 1.23, 0.15, 0.12, 0.7);
  for (const side of [-1, 1]) add(still, limb([[side * 0.84, 0.45, 0.2], [side * 0.885, 0.15, 0.17], [side * 0.875, -0.12, 0.14]], [0.1, 0.09, 0.03], { around: 10, along: 10 }), hair, [0, 0, 0]);
  settle(still);

  const open = new Group();
  const shut = new Group();
  head.add(open, shut);
  for (const side of [-1, 1]) {
    const [eye, turn] = onFace(side * 0.34, 0.1, -0.005);
    ball(open, ink, eye, [0.088, 0.122, 0.045], turn);
    const lid = [[0.25, 0.11], [0.34, 0.065], [0.43, 0.11]].map(([x, y]) => onFace(side * x, y, 0.004)[0]);
    add(shut, limb(lid, [0.012, 0.024, 0.012], { around: 8, along: 10 }), ink, [0, 0, 0]);
  }
  settle(open);
  settle(shut);
  shut.visible = false;
  // Shadows are only drawn when furniture moves, so a turning head must not carry old ones.
  head.traverse((part) => { part.receiveShadow = false; });

  /* ---------- at the desk: left hand on the keyboard, right hand on the mouse ---------- */
  const sitting = new Group();
  const body = new Group();
  const [left, right] = [new Group(), new Group()]; // his hands
  sitting.add(body, left, right);
  const torso = add(body, limb([[0, 0.35, 0], [0, 1.3, 0.02], [0, 2.3, 0], [0, 3.05, -0.02], [0, 3.62, -0.02]], [0.95, 0.88, 0.85, 0.78, 0.4], { around: 28 }), shirt, [0, 0, 0]);
  torso.scale.z = 0.8;
  ball(body, trousers, [0, 0.5, 0.1], [1.02, 0.55, 0.85]);
  add(body, limb([[0, 3.2, 0], [0, 3.95, 0.02]], [0.31, 0.31]), skin, [0, 0, 0]);
  const collar = add(body, new TorusGeometry(0.36, 0.07, 12, 28), shirt, [0, 3.46, 0], [Math.PI / 2 - 0.12, 0, 0]);
  collar.scale.set(1, 0.95, 1.3);
  add(body, box(0.17, 0.5, 0.05, 0.02), shirt, [0, 2.93, 0.665], [-0.06, 0, 0]);
  add(body, limb([[0.42, 2.72, 0.6], [0.43, 2.6, 0.62], [0.41, 2.47, 0.62]], [0.035, 0.05, 0.025], { around: 8, along: 8 }), ink, [0, 0, 0]);
  for (const [side, hand, at] of [[1, left, [1.12, 2.3, 2.36]], [-1, right, [-1.8, 2.2, 2.42]]]) {
    add(body, box(0.42, 0.52, 0.09, 0.04), shirt, [side * 0.27, 3.26, 0.53], [-0.42, side * 0.42, side * 0.42]);
    const elbow = [side < 0 ? -1.42 : 1.3, 2.14, 0.72];
    const cuff = [side * 1.12, 2.58, 0.36];
    add(body, limb([[side * 0.42, 3.2, 0], [side * 0.8, 2.98, 0.08], cuff], [0.3, 0.38, 0.41], { open: true }), shirt, [0, 0, 0]);
    add(body, limb([[side * 0.9, 2.85, 0.15], elbow, [(elbow[0] + at[0]) / 2, 2.2, 1.55], [at[0], at[1], at[2] - 0.12]], [0.31, 0.31, 0.25, 0.17]), skin, [0, 0, 0]);
    hand.position.set(...at);
    ball(hand, skin, [0, 0, 0.05], [0.23, 0.14, 0.24]);
    for (let i = 0; i < 4; i += 1) {
      const x = (i - 1.5) * 0.115;
      add(hand, limb([[x, 0.03, 0.18], [x * 1.1, 0.05, 0.36], [x * 1.15, -0.1, 0.47]], [0.055, 0.055, 0.045], { around: 8, along: 8 }), skin, [0, 0, 0]);
    }
    add(hand, limb([[side * -0.17, -0.02, 0.05], [side * -0.3, -0.04, 0.22]], [0.06, 0.055], { around: 8, along: 8 }), skin, [0, 0, 0]);
    settle(hand);
    // Thigh forward under the table, shin down to the footrest.
    add(body, limb([[side * 0.42, 0.55, 0.1], [side * 0.55, 0.62, 1.2], [side * 0.6, 0.5, 2.25], [side * 0.58, -0.7, 2.75], [side * 0.56, -2.35, 3.3]], [0.56, 0.56, 0.5, 0.42, 0.36], { around: 22, along: 34 }), trousers, [0, 0, 0]);
    add(body, new TorusGeometry(0.33, 0.075, 10, 24), trousers, [side * 0.56, -2.32, 3.29], [Math.PI / 2 - 0.3, 0, 0]);
    add(body, limb([[side * 0.56, -2.66, 3.12], [side * 0.58, -2.68, 3.6], [side * 0.6, -2.74, 4.02]], [0.27, 0.31, 0.28], { around: 18 }), shoe, [0, 0, 0]);
    for (const z of [0, 0.15]) add(body, box(0.28, 0.035, 0.05, 0.015), ink, [side * 0.58, -2.37, 3.62 + z], [0.12, 0, 0.1]);
  }
  settle(body);

  /* ---------- lying on his side, head towards -x ---------- */
  const lying = new Group();
  add(lying, limb([[-1.2, 0.8, -0.1], [0, 0.85, -0.1], [1.6, 0.8, -0.1]], [0.5, 0.84, 0.8], { around: 24 }), shirt, [0, 0, 0]);
  add(lying, limb([[-1.75, 0.95, 0], [-0.9, 0.9, -0.05]], [0.3, 0.32]), skin, [0, 0, 0]);
  add(lying, limb([[-0.55, 1.25, 0.2], [-0.35, 1.2, 0.75], [-0.4, 0.75, 1.15]], [0.4, 0.42, 0.42], { open: true }), shirt, [0, 0, 0]);
  add(lying, limb([[-0.38, 0.85, 1.05], [-0.55, 0.42, 1.45], [-1.25, 0.32, 1.4], [-1.85, 0.36, 1.25]], [0.29, 0.29, 0.23, 0.17]), skin, [0, 0, 0]);
  ball(lying, skin, [-2.0, 0.36, 1.2], [0.26, 0.17, 0.2]);
  settle(lying);

  const whole = new Group();
  whole.add(sitting, lying, head);
  let asleep = false;
  const eyes = (value) => {
    open.visible = value;
    shut.visible = !value;
  };
  return {
    whole,
    eyes,
    /** Fingers on the keys; `beat` runs on while he types, and 0 is still. */
    typing(beat) {
      left.position.y = 2.3 + Math.abs(Math.sin(beat)) * 0.07;
      left.position.x = 1.12 + Math.sin(beat * 0.31) * 0.16;
    },
    pose(value) {
      asleep = value;
      sitting.visible = !asleep;
      lying.visible = asleep;
      eyes(!asleep);
      if (asleep) head.position.set(-2.55, 1.12, 0.12);
      else head.position.set(0, 4.6, 0.16);
      this.turn(0, 0);
    },
    /** Turn the head: left and right, up and down. */
    turn(aside, up) {
      head.rotation.order = "YXZ";
      if (asleep) {
        head.rotation.order = "XYZ";
        head.rotation.set(-0.5, 0, Math.PI / 2 - 0.1);
      } else head.rotation.set(up, aside, 0);
    },
  };
}
