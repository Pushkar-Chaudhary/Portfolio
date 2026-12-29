/**
 * Draws the site's pixel icons on a 20 by 20 grid and writes them as paths.
 * Change a drawing here, then run: npm run icons
 */
import fs from "node:fs";

const COLORS = {
  K: "#1a1a1a", W: "#ffffff", G: "#c3c3c3", D: "#808080", Y: "#ffd866", O: "#e39a26", R: "#d9432f", M: "#8f2a1c", B: "#1f49b6", C: "#57a8f2",
  N: "#2f9e4f", L: "#3dff5a", P: "#ff8fb8", S: "#d29a6c", T: "#8a5a34", E: "#f7edd2", H: "#24292f", I: "#0a66c2", V: "#7a3bd0", F: "#e0397a", A: "#f58a34",
};
const SIZE = 20;
const icons = {};

function draw(name, paint) {
  const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const dot = (x, y, c) => { if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) grid[y][x] = c; };
  const rect = (x, y, w, h, c) => { for (let j = y; j < y + h; j += 1) for (let i = x; i < x + w; i += 1) dot(i, j, c); };
  /** A raised box, lit from the top left. */
  const box = (x, y, w, h, face, light = "W", shade = "D") => {
    rect(x, y, w, h, "K");
    rect(x + 1, y + 1, w - 2, h - 2, face);
    rect(x + 1, y + 1, w - 2, 1, light);
    rect(x + 1, y + 1, 1, h - 2, light);
    rect(x + 1, y + h - 2, w - 2, 1, shade);
    rect(x + w - 2, y + 1, 1, h - 2, shade);
  };
  const disc = (cx, cy, r, c) => {
    for (let j = 0; j < SIZE; j += 1) for (let i = 0; i < SIZE; i += 1) if ((i + 0.5 - cx) ** 2 + (j + 0.5 - cy) ** 2 <= r * r) dot(i, j, c);
  };
  const line = (x, y, dx, dy, n, c, thick = 1) => { for (let i = 0; i < n; i += 1) rect(x + dx * i, y + dy * i, thick, 1, c); };
  /** Rows of letters, one letter for each pixel; a dot leaves it as it was. */
  const rows = (x, y, text) => text.trim().split(/\s+/).forEach((row, j) => [...row].forEach((c, i) => c !== "." && dot(x + i, y + j, c)));
  paint({ dot, rect, box, disc, line, rows });

  const paths = {};
  grid.forEach((row, y) => {
    for (let x = 0; x < SIZE; x += 1) {
      const color = row[x];
      if (!color) continue;
      const start = x;
      while (row[x + 1] === color) x += 1;
      paths[color] = `${paths[color] ?? ""}M${start} ${y}h${x - start + 1}v1h-${x - start + 1}z`;
    }
  });
  icons[name] = Object.entries(paths).map(([color, d]) => [COLORS[color], d]);
}

/* ---------- pages ---------- */

draw("home", ({ rect, box, dot }) => {
  rect(14, 2, 3, 6, "K"); rect(15, 3, 1, 5, "D");
  box(3, 9, 14, 10, "E", "E", "O");
  for (let i = 0; i < 9; i += 1) { rect(9 - i, 1 + i, 2 + i * 2, 1, "R"); dot(9 - i, 1 + i, "K"); dot(10 + i, 1 + i, "K"); if (i > 1) dot(10 - i, 1 + i, "P"); }
  rect(0, 10, 20, 1, "K");
  rect(5, 12, 4, 4, "K"); rect(6, 13, 2, 2, "C");
  rect(11, 12, 4, 7, "K"); rect(12, 13, 2, 6, "T"); dot(13, 16, "Y");
});
draw("folder", ({ rect, box }) => {
  box(1, 3, 9, 5, "O", "Y", "O");
  rect(4, 4, 13, 8, "K"); rect(5, 5, 11, 7, "W"); rect(6, 6, 8, 1, "G");
  box(1, 7, 18, 11, "Y", "E", "O");
  rect(2, 18, 18, 1, "D");
});
draw("badge", ({ rect, box, disc }) => {
  rect(8, 0, 4, 4, "K"); rect(9, 0, 2, 3, "G");
  box(3, 3, 14, 16, "W", "W", "G");
  rect(4, 4, 12, 9, "C"); rect(8, 4, 4, 1, "K");
  disc(10, 9, 3, "S"); rect(7, 6, 6, 2, "K"); rect(8, 5, 4, 1, "K"); rect(8, 9, 1, 1, "K"); rect(11, 9, 1, 1, "K");
  rect(6, 12, 8, 1, "W"); rect(5, 14, 10, 1, "K"); rect(6, 16, 8, 1, "D");
});
draw("monitor", ({ rect, box, dot }) => {
  box(2, 0, 16, 13, "G"); rect(4, 2, 12, 8, "K");
  rect(4, 6, 3, 1, "L"); [[7, 5], [8, 3], [8, 4], [9, 5], [9, 6], [10, 7], [10, 8], [11, 7], [12, 6]].forEach(([x, y]) => dot(x, y, "L")); rect(13, 6, 3, 1, "L");
  rect(7, 13, 6, 1, "D"); box(0, 14, 20, 5, "G"); rect(2, 16, 2, 1, "N"); rect(11, 16, 6, 1, "K");
});
draw("notepad", ({ rect, box, dot }) => {
  box(2, 2, 14, 17, "W", "W", "G");
  for (let x = 3; x < 15; x += 2) { dot(x, 1, "K"); dot(x, 2, "G"); dot(x, 3, "K"); }
  for (let y = 6; y < 16; y += 2) rect(4, y, 9, 1, "C");
  for (let i = 0; i < 8; i += 1) { rect(17 - i, 6 + i, 3, 1, "K"); dot(18 - i, 6 + i, i < 2 ? "P" : "Y"); }
  rect(9, 14, 3, 1, "K"); rect(9, 15, 1, 1, "K"); dot(10, 14, "S");
});
draw("mail", ({ box, dot, rows }) => {
  box(1, 4, 18, 13, "W", "W", "G");
  for (let i = 0; i < 8; i += 1) { dot(2 + i, 5 + i, "K"); dot(17 - i, 5 + i, "K"); if (i < 7) { dot(3 + i, 5 + i, "G"); dot(16 - i, 5 + i, "G"); } }
  for (let i = 0; i < 4; i += 1) { dot(2 + i, 15 - i, "D"); dot(17 - i, 15 - i, "D"); }
  rows(7, 9, "KRKKRK RRRRRR KRRRRK .KRRK. ..KK..");
});
draw("toolbox", ({ rect, box }) => {
  rect(6, 2, 8, 5, "K"); rect(8, 4, 4, 3, null);
  box(1, 6, 18, 5, "R", "P", "M"); box(1, 10, 18, 9, "R", "P", "M");
  box(8, 9, 4, 4, "Y", "E", "O");
});
draw("floppy", ({ rect, box }) => {
  box(5, 0, 15, 15, "D", "G", "K"); rect(9, 1, 7, 4, "G");
  box(0, 4, 16, 16, "B", "C", "H"); rect(4, 5, 8, 5, "G"); rect(9, 6, 2, 3, "K");
  rect(3, 12, 10, 7, "W"); rect(4, 14, 8, 1, "D"); rect(4, 16, 8, 1, "D");
});
draw("flask", ({ rect, dot }) => {
  rect(6, 0, 8, 3, "K"); rect(7, 1, 6, 1, "G"); rect(7, 3, 6, 5, "K"); rect(8, 3, 4, 5, "W");
  for (let i = 0; i < 10; i += 1) { const x = Math.max(1, 6 - Math.floor(i * 0.7)); rect(x, 8 + i, 20 - 2 * x, 1, "K"); rect(x + 1, 8 + i, 18 - 2 * x, 1, i < 3 ? "W" : "N"); if (i > 2) dot(x + 2, 8 + i, "L"); }
  rect(2, 18, 16, 1, "K"); rect(9, 12, 2, 2, "L"); dot(12, 15, "L"); dot(7, 15, "L"); dot(11, 5, "G");
});

/* ---------- places ---------- */

draw("GitHub", ({ box, disc, rect, dot }) => {
  box(0, 0, 20, 20, "H", "D", "K"); disc(10, 9.5, 5.4, "W"); rect(5, 4, 2, 3, "W"); rect(13, 4, 2, 3, "W"); dot(5, 3, "W"); dot(14, 3, "W");
  rect(7, 9, 2, 2, "H"); rect(11, 9, 2, 2, "H"); rect(7, 14, 6, 4, "W"); rect(4, 14, 1, 1, "W"); rect(5, 15, 2, 1, "W"); rect(9, 16, 2, 2, "H");
});
draw("LinkedIn", ({ box, rect }) => {
  box(0, 0, 20, 20, "I", "C", "B"); rect(4, 4, 3, 2, "W"); rect(4, 7, 3, 9, "W"); rect(9, 7, 3, 9, "W"); rect(11, 7, 4, 2, "W"); rect(13, 8, 3, 8, "W");
});
draw("X", ({ box, line }) => {
  box(0, 0, 20, 20, "K", "D", "K"); line(4, 4, 1, 1, 12, "W", 3); line(15, 4, -1, 1, 5, "W"); line(8, 11, -1, 1, 5, "W");
});
draw("Instagram", ({ box, rect, disc, dot }) => {
  box(0, 0, 20, 20, "F", "V", "A"); rect(2, 2, 16, 4, "V"); rect(2, 14, 16, 4, "A");
  rect(5, 4, 10, 1, "W"); rect(5, 15, 10, 1, "W"); rect(4, 5, 1, 10, "W"); rect(15, 5, 1, 10, "W");
  disc(10, 10, 3.2, "W"); disc(10, 10, 1.6, "F"); dot(13, 6, "W");
});
draw("daily.dev", ({ box, line }) => {
  box(0, 0, 20, 20, "H", "D", "K"); line(6, 6, -1, 1, 4, "W", 2); line(3, 10, 1, 1, 4, "W", 2); line(12, 5, -1, 1, 10, "P", 2); line(12, 6, 1, 1, 4, "W", 2); line(15, 10, -1, 1, 4, "W", 2);
});
draw("Google", ({ box, rows }) => {
  box(0, 0, 20, 20, "W", "W", "G"); rows(4, 4, "...RRRRRR... ..RRRRRRRR.. .RRR....RR.. YYR......... YY.......... YY....BBBBBB YY....BBBBBB YYN......BB. .NNN....NBB. ..NNNNNNNN.. ...NNNNNN...");
});

/* ---------- controls and signs ---------- */

draw("menu", ({ box }) => { for (const y of [2, 8, 14]) box(1, y, 18, 5, "G"); });
draw("close", ({ box, line }) => { box(1, 1, 18, 18, "G"); line(5, 5, 1, 1, 9, "K", 2); line(13, 5, -1, 1, 9, "K", 2); });
draw("send", ({ rect, box, dot }) => {
  box(0, 7, 15, 11, "W", "W", "G"); for (let i = 0; i < 6; i += 1) { dot(1 + i, 8 + i, "K"); dot(13 - i, 8 + i, "K"); } rect(7, 13, 1, 1, "K");
  rect(9, 3, 7, 3, "K"); rect(10, 4, 6, 1, "L"); for (let i = 0; i < 4; i += 1) { rect(15 + i, 1 + i, 1, 7 - 2 * i, "K"); if (i < 3) rect(15 + i, 2 + i, 1, 5 - 2 * i, "L"); }
});
draw("door", ({ rect, box, dot }) => {
  box(1, 1, 11, 18, "T", "S", "M"); rect(3, 4, 6, 5, "M"); rect(3, 11, 6, 5, "M"); dot(9, 10, "Y");
  rect(13, 9, 4, 3, "K"); rect(12, 10, 5, 1, "R"); for (let i = 0; i < 4; i += 1) { rect(16 + i, 7 + i, 1, 7 - 2 * i, "K"); if (i < 3) rect(16 + i, 8 + i, 1, 5 - 2 * i, "R"); }
});
draw("trash", ({ rect, box }) => {
  rect(7, 1, 6, 2, "K"); rect(8, 2, 4, 1, "G"); box(2, 3, 16, 4, "G"); box(3, 6, 14, 13, "G"); for (const x of [6, 9, 12]) { rect(x, 8, 1, 9, "K"); rect(x + 1, 8, 1, 9, "W"); }
});
draw("clock", ({ disc, rect, dot }) => {
  disc(10, 10, 9.6, "K"); disc(10, 10, 8.5, "G"); disc(10, 10, 7.2, "W"); rect(9, 5, 2, 6, "K"); rect(9, 10, 5, 2, "K"); [[10, 3], [16, 10], [10, 16], [3, 10]].forEach(([x, y]) => dot(x, y, "R"));
});
draw("fire", ({ rows }) => rows(3, 1, `
  ......KK...... .....KRRK..... .....KRRRK.... ....KRRRRK..K. .K..KRRRRRKKRK KRKKRRRARRRRRK KRRRRRAARRRRRK KRRRRAAAARRARK KRRRAAAAAAAARK
  KRRAAAYYAAAARK KRRAAYYYYAAARK KRRAAYYYYYAARK .KRAAYEEYYARK. .KRRAYEEYAARK. ..KRRAYYAARK.. ...KKRRRRKK... .....KKKK.....`));
draw("calendar", ({ rect, box }) => {
  box(1, 3, 18, 16, "W", "W", "G"); rect(2, 4, 16, 4, "R"); for (const x of [5, 13]) { rect(x, 1, 2, 5, "K"); }
  for (let y = 10; y < 17; y += 3) for (let x = 4; x < 16; x += 3) rect(x, y, 2, 2, x === 10 && y === 13 ? "R" : "D");
});
draw("laptop", ({ rect, box }) => {
  box(3, 2, 14, 11, "G"); rect(5, 4, 10, 7, "B"); rect(6, 5, 4, 1, "W"); rect(6, 7, 6, 1, "L"); rect(6, 9, 3, 1, "Y"); box(0, 13, 20, 5, "G"); rect(3, 15, 14, 1, "K");
});
draw("refresh", ({ rect, disc }) => {
  disc(10, 10, 8.6, "K"); disc(10, 10, 7.6, "N"); disc(10, 10, 4.6, "K"); disc(10, 10, 3.6, null); rect(12, 8, 8, 2, null); rect(0, 10, 8, 2, null);
  for (let i = 0; i < 5; i += 1) { rect(12 + i, 4 + i, 8 - i, 1, "K"); rect(0, 15 - i, 8 - i, 1, "K"); } rect(15, 5, 4, 1, "N"); rect(16, 6, 3, 1, "N"); rect(1, 14, 4, 1, "N"); rect(1, 13, 3, 1, "N");
});
draw("info", ({ disc, rect }) => { disc(10, 10, 9.6, "K"); disc(10, 10, 8.6, "B"); disc(9, 9, 6, "I"); rect(9, 4, 2, 2, "W"); rect(8, 8, 3, 2, "W"); rect(9, 8, 2, 7, "W"); rect(7, 14, 6, 2, "W"); });
draw("alert", ({ rect, dot }) => {
  for (let i = 0; i < 18; i += 1) { const h = Math.floor(i / 2); rect(9 - h, 1 + i, 2 + 2 * h, 1, "Y"); dot(9 - h, 1 + i, "K"); dot(10 + h, 1 + i, "K"); }
  rect(0, 18, 20, 1, "K"); rect(9, 6, 2, 7, "K"); rect(9, 15, 2, 2, "K");
});
draw("window", ({ rect, box, line }) => {
  box(0, 4, 16, 15, "G"); rect(2, 6, 12, 3, "B"); rect(2, 10, 12, 7, "W"); line(17, 2, -1, 1, 9, "K", 2); rect(12, 0, 8, 2, "K"); rect(18, 0, 2, 8, "K");
});

const body = Object.entries(icons).map(([name, paths]) => `  ${JSON.stringify(name)}: ${JSON.stringify(paths)},`).join("\n");
fs.writeFileSync("src/data/icons.js", `// Written by scripts/build-icons.js\nexport default {\n${body}\n};\n`);
console.log(`Drew ${Object.keys(icons).length} icons`);
