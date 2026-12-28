import {
  Color,
  CylinderGeometry,
  DataTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HalfFloatType,
  InstancedMesh,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  NoToneMapping,
  PCFShadowMap,
  PMREMGenerator,
  Path,
  Raycaster,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  Scene,
  ShadowMaterial,
  Shape,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer,
} from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import plan from "../data/plan.json";

/*
 * A building whose floor plan is पु, the first syllable of पुष्कर.
 * Six storeys, top to bottom: interface, server, identity, intelligence,
 * data, ground. It stands closed in the hero and comes apart on scroll.
 */

/** Hands the main thread back, so scrolling and taps never wait for the building. */
const pause = () => new Promise((resolve) => { setTimeout(resolve, 0); });

const FOV = 22;
const YAW = -0.5;
const SEAM = 0.022; // gap between storeys while the building is closed
const GAP = 0.36; // gap once it is open

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

const PALETTE = {
  light: {
    interface: "#eceae2", plate: "#c9ccc8", column: "#e4e6e2", identity: "#1b1d19",
    glass: "#f0b400", node: "#fff8dc", data: "#cdd1c8", core: "#23251f", ground: "#b4b6af",
    shadow: 0.2, key: 2.15, env: 0.5,
  },
  dark: {
    interface: "#f4f5f0", plate: "#6d716b", column: "#8d918a", identity: "#33362f",
    glass: "#f2bd0a", node: "#fff6cf", data: "#85897f", core: "#1b1d19", ground: "#4a4d46",
    shadow: 0.6, key: 2.1, env: 0.4,
  },
};

const vectors = (ring) => ring.map(([x, y]) => new Vector2(x, y));

function planShapes() {
  return plan.map(([outer, ...holes]) => {
    const shape = new Shape(vectors(outer));
    shape.holes = holes.map((hole) => new Path(vectors(hole)));
    return shape;
  });
}

/** Extrudes the plan upwards into a slab whose underside sits at y = 0. */
function slab(shapes, thickness, { bevel = 0.009, inset = 0 } = {}) {
  const geometry = new ExtrudeGeometry(shapes, {
    depth: thickness - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel - inset,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geometry.translate(0, 0, bevel);
  geometry.rotateX(-Math.PI / 2);
  const creased = toCreasedNormals(geometry, 0.55);
  geometry.dispose();

  // Smoothing also bends the light across the flat faces; set those straight.
  const { position, normal } = creased.attributes;
  for (let i = 0; i < position.count; i += 3) {
    const y = position.getY(i);
    if (Math.abs(position.getY(i + 1) - y) > 1e-5 || Math.abs(position.getY(i + 2) - y) > 1e-5) continue;
    for (let j = i; j < i + 3; j += 1) normal.setXYZ(j, 0, y > thickness / 2 ? 1 : -1, 0);
  }
  return creased;
}

function insideRing(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const insidePlan = (x, y) => plan.some(([outer, ...holes]) =>
  insideRing(outer, x, y) && !holes.some((hole) => insideRing(hole, x, y)));

/** Points on a square grid that keep `margin` clear of the walls. */
function gridPoints(step, margin) {
  const points = [];
  for (let x = -0.72; x <= 0.72; x += step) {
    for (let y = -1; y <= 1; y += step) {
      const clear = [[0, 0], [margin, 0], [-margin, 0], [0, margin], [0, -margin]]
        .every(([dx, dy]) => insidePlan(x + dx, y + dy));
      if (clear) points.push([x, y]);
    }
  }
  return points;
}

function instanced(geometry, material, transforms) {
  const mesh = new InstancedMesh(geometry, material, transforms.length);
  const matrix = new Matrix4();
  transforms.forEach(([x, y, z], index) => mesh.setMatrixAt(index, matrix.makeTranslation(x, y, z)));
  return mesh;
}

function concreteTexture() {
  const size = 256;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < pixels.length; i += 4) {
    const value = 222 + random() * 33 - (random() > 0.992 ? 70 : 0);
    pixels.set([value, value, value, 255], i);
  }
  const texture = new DataTexture(pixels, size, size);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(1.5, 1.5);
  return texture;
}

/**
 * Draws the building. Touches no page APIs, so it runs in a worker as well.
 * @param {object} options
 * @param {HTMLCanvasElement|OffscreenCanvas} options.canvas
 * @param {boolean} options.still      Reduced motion: poses change, nothing travels.
 * @param {{width: number, height: number, ratio: number}} options.size
 * @param {"light"|"dark"} options.theme
 * @param {(marks: {y: number, x: number}[]) => void} options.onMarks
 *        Called with each storey's right-hand edge in pixels, top storey first.
 * @param {(index: number) => void} options.onPick  Answers pick(): a storey from the top, or -1.
 */
export default async function createStrata({ canvas, still, size, theme, onMarks, onPick }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  // Compile the light room's shaders in the background, in the state PMREM draws them in.
  const probe = new WebGLRenderTarget(1, 1, { type: HalfFloatType });
  renderer.toneMapping = NoToneMapping;
  renderer.setRenderTarget(probe);
  const roomReady = renderer.compileAsync(room, camera);
  renderer.setRenderTarget(null);
  await roomReady;
  probe.dispose();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  renderer.toneMapping = NeutralToneMapping;
  await pause();

  const concrete = concreteTexture();
  const material = {
    interface: new MeshPhysicalMaterial({ roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.12 }),
    plate: new MeshStandardMaterial({ roughness: 0.32, metalness: 0.85 }),
    column: new MeshStandardMaterial({ roughness: 0.28, metalness: 0.9 }),
    identity: new MeshPhysicalMaterial({ roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
    glass: new MeshPhysicalMaterial({ roughness: 0.07, clearcoat: 1, transparent: true, opacity: 0.76 }),
    node: new MeshStandardMaterial({ roughness: 0.4 }),
    data: new MeshStandardMaterial({ roughness: 0.5 }),
    core: new MeshStandardMaterial({ roughness: 0.7 }),
    ground: new MeshStandardMaterial({ roughness: 0.95, map: concrete }),
  };
  const floorShadow = new ShadowMaterial();

  const shapes = planShapes();
  const building = new Group();
  scene.add(building);

  const ink = (mesh, y = 0, cast = true) => {
    mesh.position.y = y;
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Bottom to top: this is the order they are stacked in.
  const storeys = [
    {
      height: 0.13,
      parts: () => {
        const plinth = new RoundedBoxGeometry(1.6, 0.13, 2.14, 2, 0.012);
        plinth.translate(0, 0.065, 0);
        return [ink(new Mesh(plinth, material.ground))];
      },
    },
    {
      height: 0.32,
      parts: () => {
        const sheet = slab(shapes, 0.034, { bevel: 0.005 });
        const sheets = [0, 1, 2, 3, 4, 5].map((i) => ink(new Mesh(sheet, material.data), i * 0.0572));
        return [...sheets, ink(new Mesh(slab(shapes, 0.31, { bevel: 0.002, inset: 0.035 }), material.core), 0.004)];
      },
    },
    {
      height: 0.24,
      parts: () => {
        const nodes = gridPoints(0.105, 0.05).map(([x, y], i) => [x, 0.06 + ((i * 7) % 5) * 0.03, -y]);
        const glass = ink(new Mesh(slab(shapes, 0.24, { bevel: 0.014 }), material.glass));
        glass.renderOrder = 2;
        return [ink(instanced(new SphereGeometry(0.017, 10, 8), material.node, nodes), 0, false), glass];
      },
    },
    { height: 0.27, parts: () => [ink(new Mesh(slab(shapes, 0.27), material.identity))] },
    {
      height: 0.36,
      parts: () => {
        const sheet = slab(shapes, 0.036, { bevel: 0.006 });
        const columns = gridPoints(0.088, 0.03).map(([x, y]) => [x, 0.18, -y]);
        return [
          ink(new Mesh(sheet, material.plate)),
          ink(new Mesh(sheet, material.plate), 0.324),
          ink(instanced(new CylinderGeometry(0.0125, 0.0125, 0.29, 8), material.column, columns)),
        ];
      },
    },
    { height: 0.15, parts: () => [ink(new Mesh(slab(shapes, 0.15, { bevel: 0.012 }), material.interface))] },
  ];

  const last = storeys.length - 1;
  let elevation = 0;
  const floors = [];
  for (const [index, { height, parts }] of storeys.entries()) {
    await pause();
    const group = new Group();
    group.add(...parts());
    building.add(group);
    const base = elevation;
    elevation += height + SEAM;
    floors.push({
      group,
      base,
      height,
      index,
      // Everything starts lifted and lands from the ground up.
      y: still ? base : base + 0.5 + index * 0.55,
      vy: 0,
      turn: 0,
      vturn: 0,
      slide: 0,
      vslide: 0,
      delay: still ? 0 : index * 0.07,
    });
  }
  const closedHeight = elevation;

  const receiver = new Mesh(new PlaneGeometry(30, 30), floorShadow);
  receiver.rotation.x = -Math.PI / 2;
  receiver.receiveShadow = true;
  scene.add(receiver);

  const key = new DirectionalLight(0xffffff, 3);
  key.position.set(-3.6, 6.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 4;
  key.shadow.normalBias = 0.012;
  key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 });
  key.target.position.set(0, 0.9, 0);
  scene.add(key, key.target);

  const state = { open: 0, openTarget: 0, active: -1, leanX: 0, leanY: 0, aimX: 0, aimY: 0, spin: 0, spinV: 0, spinAim: 0 };
  let { width, height, ratio } = size;
  let narrow = false;

  function paint(name) {
    const colors = PALETTE[name];
    for (const part of Object.keys(material)) material[part].color = new Color(colors[part]);
    floorShadow.opacity = colors.shadow;
    key.intensity = colors.key;
    scene.environmentIntensity = colors.env;
  }

  function layout() {
    if (!width || !height) return;
    narrow = width < 860;
    renderer.setPixelRatio(Math.min(ratio, narrow ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
  }

  const targetY = (floor) => floor.base + state.open * GAP * floor.index;
  const point = new Vector3();
  const ray = new Raycaster();
  const aim = new Vector2();

  function draw() {
    const t = smooth(clamp(state.open));
    const closed = narrow
      ? { x: 0.5, y: 0.495, scale: Math.min(width * 0.3, height * 0.13) }
      : { x: 0.7, y: 0.52, scale: Math.min(width * 0.17, height * 0.255) };
    const opened = narrow
      ? { x: 0.5, y: 0.24, scale: Math.min(width * 0.26, height * 0.1) }
      : { x: 0.7, y: 0.5, scale: Math.min(width * 0.16, height * 0.212) };
    const scale = mix(closed.scale, opened.scale, t);
    const pitch = mix(0.66, 0.36, t) + state.leanY * 0.06;
    const middle = (closedHeight + state.open * GAP * last) / 2;
    const distance = height / scale / (2 * Math.tan((FOV * Math.PI) / 360));

    camera.position.set(0, middle + Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    camera.lookAt(0, middle, 0);
    camera.aspect = width / height;
    camera.setViewOffset(
      width, height,
      width * (0.5 - mix(closed.x, opened.x, t)), height * (0.5 - mix(closed.y, opened.y, t)),
      width, height,
    );
    building.rotation.y = YAW + mix(0, -0.16, t) + state.leanX * 0.16 + state.spin;
    receiver.position.y = floors[0].y - 0.001;

    for (const floor of floors) {
      floor.group.position.set(floor.slide, floor.y, floor.slide * 0.35);
      floor.group.rotation.y = floor.turn;
    }
    renderer.render(scene, camera);

    if (onMarks) {
      onMarks(floors.map((floor) => {
        point.set(floor.index ? 0.7 : 0.8, floor.height / 2, floor.index ? -0.8 : -0.5);
        floor.group.localToWorld(point).project(camera);
        return { x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height };
      }).reverse());
    }
  }

  const spring = (value, velocity, target, stiffness, damping, dt) => {
    const next = velocity + ((target - value) * stiffness - velocity * damping) * dt;
    return [value + next * dt, next];
  };

  /** Advances one step and returns how much is still moving. */
  function step(dt) {
    const ease = 1 - Math.exp(-dt * 7);
    state.open += (state.openTarget - state.open) * ease;
    state.leanX += (state.aimX - state.leanX) * (1 - Math.exp(-dt * 5));
    state.leanY += (state.aimY - state.leanY) * (1 - Math.exp(-dt * 5));
    let energy = Math.abs(state.openTarget - state.open)
      + Math.abs(state.aimX - state.leanX) + Math.abs(state.aimY - state.leanY);

    [state.spin, state.spinV] = spring(state.spin, state.spinV, state.spinAim, 60, 9, dt);
    energy += Math.abs(state.spinV) + Math.abs(state.spinAim - state.spin);

    for (const floor of floors) {
      if (floor.delay > 0) {
        floor.delay -= dt;
        energy += 1;
        continue;
      }
      const isActive = state.active === last - floor.index;
      // The tower wrings itself towards the cursor; the plinth stays put.
      const turn = state.aimX * 0.05 * floor.index * (1 - state.open * 0.75);
      const slide = isActive ? -0.3 : 0;
      [floor.y, floor.vy] = spring(floor.y, floor.vy, targetY(floor), 95, 15.5, dt);
      [floor.turn, floor.vturn] = spring(floor.turn, floor.vturn, turn, 46 - floor.index * 4, 7.5, dt);
      [floor.slide, floor.vslide] = spring(floor.slide, floor.vslide, slide, 70, 13, dt);
      energy += Math.abs(floor.vy) + Math.abs(floor.vturn) + Math.abs(floor.vslide)
        + Math.abs(targetY(floor) - floor.y) + Math.abs(turn - floor.turn) + Math.abs(slide - floor.slide);
    }
    return energy;
  }

  function settle() {
    state.open = state.openTarget;
    for (const floor of floors) {
      floor.y = targetY(floor);
      floor.slide = state.active === last - floor.index ? -0.3 : 0;
    }
  }

  paint(theme);
  layout();
  await pause();
  await renderer.compileAsync(scene, camera);

  // Frames are only drawn while something moves and the canvas is on screen.
  let request = 0;
  let previous = 0;
  let visible = true;
  let slowFrames = 0;
  function tick(now) {
    request = 0;
    const elapsed = (now - previous) / 1000;
    previous = now;
    // A device that cannot keep up gets fewer pixels, not a slower building.
    slowFrames = elapsed > 0.045 ? slowFrames + 1 : 0;
    if (slowFrames === 12 && renderer.getPixelRatio() > 0.75) {
      renderer.setPixelRatio(0.75);
      renderer.setSize(width, height, false);
    }
    let remaining = Math.min(elapsed, 0.25);
    let energy = Infinity;
    while (remaining > 0) {
      const dt = Math.min(remaining, 1 / 120);
      energy = step(dt);
      remaining -= dt;
    }
    draw();
    if (energy > 0.0025) wake();
  }
  function wake() {
    if (!visible || !width) return;
    if (still) {
      settle();
      draw();
      return;
    }
    if (request) return;
    if (performance.now() - previous > 100) previous = performance.now() - 16;
    request = requestAnimationFrame(tick);
  }

  wake();

  return {
    /** open: 0 closed to 1 apart. active: storey index from the top, or -1. */
    pose({ open, active }) {
      if (open === state.openTarget && active === state.active) return;
      state.openTarget = open;
      state.active = active;
      wake();
    },
    /** Which storey is at this point? x and y from -1 to 1. */
    pick({ x, y }) {
      if (!width) return;
      ray.setFromCamera(aim.set(x, y), camera);
      const [hit] = ray.intersectObject(building, true);
      const floor = hit && floors.find(({ group }) => group === hit.object.parent);
      onPick(floor ? last - floor.index : -1);
    },
    /** Radians away from rest. Springs back when set to 0. */
    turn(angle) {
      if (still) return;
      state.spinAim = angle;
      wake();
    },
    /** x and y from -1 to 1. */
    lean({ x, y }) {
      if (still) return;
      state.aimX = x;
      state.aimY = y;
      wake();
    },
    resize(next) {
      ({ width, height, ratio } = next);
      layout();
      if (!width) return;
      if (still) settle();
      draw();
      wake();
    },
    theme(name) {
      paint(name);
      if (width) draw();
    },
    show(value) {
      visible = value;
      if (visible) wake();
    },
    dispose() {
      cancelAnimationFrame(request);
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (object.isInstancedMesh) object.dispose();
      });
      Object.values(material).forEach((item) => item.dispose());
      floorShadow.dispose();
      concrete.dispose();
      environment.dispose();
      key.dispose();
      renderer.dispose();
    },
  };
}
