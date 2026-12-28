/**
 * Turns Devanagari words into outlines for the 3D lettering.
 * Each syllable is shaped, flattened and merged on its own so it can swing
 * from the headline bar independently.
 *
 * Edit WORDS, then run: npm run letterforms
 */
import fs from "node:fs";
import * as fontkit from "fontkit";
import polygonClipping from "polygon-clipping";

const WORDS = {
  name: ["पु", "ष्क", "र"],
  greeting: ["न", "म", "स्ते"],
  notFound: ["४", "०", "४"],
};

const FONT = "node_modules/@fontsource-variable/anek-devanagari/files/anek-devanagari-devanagari-standard-normal.woff2";
const OUT = "src/data/letterforms.json";
const PLAN_OUT = "src/data/plan.json";
const CURVE_STEPS = 9;

const font = fontkit.create(fs.readFileSync(FONT)).getVariation({ wght: 800, wdth: 100 });
const round = (value) => Math.round(value) / 1000;

function flatten(path, dx, dy) {
  const contours = [];
  let points = [];
  let x = 0;
  let y = 0;
  const push = (px, py) => {
    points.push([px + dx, py + dy]);
    x = px;
    y = py;
  };
  for (const { command, args } of path.commands) {
    if (command === "moveTo") {
      points = [];
      contours.push(points);
      push(...args);
    } else if (command === "lineTo") {
      push(...args);
    } else if (command === "quadraticCurveTo") {
      const [x0, y0, [cx, cy, x1, y1]] = [x, y, args];
      for (let i = 1; i <= CURVE_STEPS; i += 1) {
        const t = i / CURVE_STEPS;
        const u = 1 - t;
        push(u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1);
      }
    } else if (command === "bezierCurveTo") {
      const [x0, y0, [ax, ay, bx, by, x1, y1]] = [x, y, args];
      for (let i = 1; i <= CURVE_STEPS; i += 1) {
        const t = i / CURVE_STEPS;
        const u = 1 - t;
        push(
          u ** 3 * x0 + 3 * u * u * t * ax + 3 * u * t * t * bx + t ** 3 * x1,
          u ** 3 * y0 + 3 * u * u * t * ay + 3 * u * t * t * by + t ** 3 * y1,
        );
      }
    }
  }
  return contours.filter((contour) => contour.length > 2);
}

const area = (ring) => ring.reduce((sum, [x, y], i) => {
  const [nx, ny] = ring[(i + 1) % ring.length];
  return sum + (x * ny - nx * y) / 2;
}, 0);

function contains(ring, [px, py]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Cut each counter out of the stroke that owns it, then merge the strokes. */
function merge(contours) {
  const solidSign = Math.sign(area(contours.reduce((a, b) => (Math.abs(area(a)) > Math.abs(area(b)) ? a : b))));
  const solids = contours.filter((c) => Math.sign(area(c)) === solidSign).map((outer) => [outer]);
  for (const hole of contours.filter((c) => Math.sign(area(c)) !== solidSign)) {
    solids
      .filter(([outer]) => contains(outer, hole[0]))
      .sort((a, b) => Math.abs(area(a[0])) - Math.abs(area(b[0])))[0]?.push(hole);
  }
  return polygonClipping.union(...solids);
}

/** Numerals have no headline of their own: drop them below the bar on two rods. */
function hangOnRods(shapes, top, bottom) {
  const points = shapes.flat(2);
  const xs = points.map(([x]) => x);
  const min = Math.min(...xs);
  const span = Math.max(...xs) - min;
  const shift = bottom - 170 - Math.max(...points.map(([, y]) => y));
  const lowered = shapes.map((rings) => rings.map((ring) => ring.map(([x, y]) => [x, y + shift])));
  const rods = [[0, 0.36], [0.64, 1]].map(([from, to]) => {
    const [x, y] = lowered.flat(2)
      .filter(([px]) => px >= min + span * from && px <= min + span * to)
      .reduce((a, b) => (b[1] > a[1] ? b : a));
    const center = Math.min(Math.max(x, min + 60), min + span - 60);
    return [[[center - 24, y - 70], [center + 24, y - 70], [center + 24, top - 60], [center - 24, top - 60]]];
  });
  return polygonClipping.union(lowered, ...rods);
}

/** The floor plan of the hero sculpture: one syllable with its headline intact. */
function buildPlan(text) {
  const run = font.layout(text, undefined, "dev2");
  let pen = 0;
  const contours = run.glyphs.flatMap((glyph, i) => {
    const { xAdvance, xOffset, yOffset } = run.positions[i];
    const flat = flatten(glyph.path, pen + xOffset, yOffset);
    pen += xAdvance;
    return flat;
  });
  const shapes = merge(contours);
  const points = shapes.flat(2);
  const middle = (axis) => {
    const values = points.map((point) => point[axis]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  };
  const [cx, cy] = [middle(0), middle(1)];
  return shapes.map((rings) => rings.map((ring) => ring.slice(0, -1).map(([x, y]) => [round(x - cx), round(y - cy)])));
}

const output = {};
for (const [key, syllables] of Object.entries(WORDS)) {
  let pen = 0;
  const parts = syllables.map((text) => {
    const run = font.layout(text, undefined, "dev2");
    const start = pen;
    const contours = run.glyphs.flatMap((glyph, i) => {
      const { xAdvance, xOffset, yOffset } = run.positions[i];
      const flat = flatten(glyph.path, pen + xOffset, yOffset);
      pen += xAdvance;
      return flat;
    });
    return { start, end: pen, shapes: merge(contours) };
  });

  // The bar's own top and bottom, read off the overhang left of the first letter.
  const points = parts[0].shapes.flat(2);
  const left = Math.min(...points.map(([x]) => x));
  const edge = points.filter(([x]) => x < Math.min(left + 90, 10)).map(([, y]) => y);
  const hasBar = key !== "notFound";
  const top = hasBar ? Math.max(...edge) : 1400;
  const bottom = hasBar ? Math.min(...edge) : 1190;

  // The 3D bar replaces the letters' own, so cut that band out of them.
  const band = [[[-1e4, bottom - 16], [1e4, bottom - 16], [1e4, top + 4], [-1e4, top + 4]]];

  output[key] = {
    width: round(pen),
    bar: round(top - bottom),
    syllables: parts.map(({ start, end, shapes }) => {
      const hung = hasBar ? polygonClipping.difference(shapes, band) : hangOnRods(shapes, top, bottom);
      return {
        start: round(start),
        end: round(end),
        shapes: hung.map((rings) => rings.map((ring) => ring.slice(0, -1).map(([x, y]) => [round(x), round(y - top)]))),
      };
    }),
  };
  console.log(key, "width", output[key].width, "bar", output[key].bar, "points", output[key].syllables.map((s) => s.shapes.flat(2).length));
}

fs.writeFileSync(OUT, `${JSON.stringify(output)}\n`);
console.log(`Wrote ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(1)} KB)`);

fs.writeFileSync(PLAN_OUT, `${JSON.stringify(buildPlan("पु"))}\n`);
console.log(`Wrote ${PLAN_OUT}`);
