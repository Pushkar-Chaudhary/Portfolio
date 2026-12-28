/** A 160 by 144 screen with four tones and a 3 by 5 pixel alphabet. */
export const WIDTH = 160;
export const HEIGHT = 144;
const TONES = ["#f0b400", "#d19a00", "#7a5a00", "#171812"];

// Five rows per letter, three bits per row.
const GLYPHS = Object.fromEntries((
  "A25755 B65656 C34443 D65556 E74647 F74644 G34553 H55755 I72227 J11152 K55655 L44447 M57755 "
  + "N65555 O25552 P65644 Q25563 R65655 S34216 T72222 U55557 V55552 W55775 X55255 Y55222 Z71247 "
  + "075557 126227 271747 371717 455711 574717 674757 771222 875757 975717 -00700 !22202 >42124"
).split(" ").map((entry) => [entry[0], [...entry.slice(1)].map(Number)]));

export default function createScreen(canvas) {
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d", { alpha: false });

  const rect = (x, y, w, h, tone = 3) => {
    context.fillStyle = TONES[tone];
    context.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const measure = (text, size) => String(text).length * 4 * size - size;
  const text = (value, x, y, { size = 2, tone = 3, align = "left" } = {}) => {
    let pen = align === "center" ? Math.round((WIDTH - measure(value, size)) / 2) : align === "right" ? x - measure(value, size) : x;
    for (const letter of String(value).toUpperCase()) {
      GLYPHS[letter]?.forEach((row, line) => {
        for (let bit = 0; bit < 3; bit += 1) {
          if (row & (4 >> bit)) rect(pen + bit * size, y + line * size, size, size, tone);
        }
      });
      pen += 4 * size;
    }
  };
  /** Rows of characters: a digit is a tone, a space is see-through. */
  const sprite = (rows, x, y, size = 1) => {
    rows.forEach((row, line) => [...row].forEach((tone, column) => {
      if (tone !== " ") rect(x + column * size, y + line * size, size, size, Number(tone));
    }));
  };
  return { rect, text, sprite, clear: () => rect(0, 0, WIDTH, HEIGHT, 0) };
}
