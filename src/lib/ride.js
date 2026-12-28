/**
 * "Late for college": a one-button ride, drawn on the monitor. Hop over what
 * is lying on the road and get there before class starts at 6:00.
 */
const W = 960;
const GROUND = 430;
const RIDER = 210;
const LENGTH = 15_500; // pixels from home to the gate
const SECONDS_A_MINUTE = 4.4;
const START = 5 * 60 + 50;

const clock = (seconds) => {
  const minutes = START + Math.floor(seconds / SECONDS_A_MINUTE);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

function layRoad() {
  const things = [];
  const kinds = ["dog", "bricks", "puddle"];
  for (let x = 1300; x < LENGTH - 900; x += 520 + Math.random() * 420) {
    things.push({ x, kind: kinds[Math.floor(Math.random() * kinds.length)], hit: false });
  }
  return things;
}
const WIDTH = { dog: 92, bricks: 58, puddle: 104 };

export default function createRide(face) {
  let at = 0;
  let time = 0;
  let speed = 0;
  let height = 0;
  let rise = 0;
  let wobble = 0;
  let buffered = 0;
  let done = false;
  const things = layRoad();

  const oval = (context, x, y, rx, ry, color) => {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    context.fill();
  };
  const line = (context, points, color, width) => {
    context.strokeStyle = color;
    context.lineWidth = width;
    context.lineJoin = context.lineCap = "round";
    context.beginPath();
    points.forEach(([x, y], index) => (index ? context.lineTo(x, y) : context.moveTo(x, y)));
    context.stroke();
  };
  const hills = (context, drift, top, size, color) => {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(0, GROUND);
    for (let x = 0; x <= W; x += 12) {
      const far = (x + at * drift) / size;
      context.lineTo(x, top - Math.sin(far) * 34 - Math.sin(far * 2.3 + 1) * 18);
    }
    context.lineTo(W, GROUND);
    context.fill();
  };
  const obstacle = (context, kind, x) => {
    if (kind === "puddle") {
      oval(context, x, GROUND + 16, 52, 9, "#7fa3b8");
    } else if (kind === "bricks") {
      context.fillStyle = "#b0502f";
      for (const [dx, dy] of [[-29, 0], [1, 0], [-14, -17]]) context.fillRect(x + dx, GROUND - 4 + dy, 28, 15);
    } else { // a street dog, asleep on the warm road
      oval(context, x, GROUND - 6, 44, 18, "#8a5a34");
      oval(context, x - 36, GROUND, 17, 13, "#8a5a34");
      oval(context, x - 30, GROUND - 9, 7, 10, "#5d3b20");
      line(context, [[x - 46, GROUND], [x - 41, GROUND + 1]], "#2a1c12", 3);
    }
  };
  const gate = (context, x) => {
    context.fillStyle = "#e9e2d0";
    context.fillRect(x + 40, GROUND - 210, 420, 210);
    context.fillStyle = "#53715f";
    for (let i = 0; i < 6; i += 1) for (const y of [180, 105]) context.fillRect(x + 76 + i * 62, GROUND - y, 34, 42);
    context.fillStyle = "#974813";
    context.fillRect(x - 70, GROUND - 170, 20, 180);
    context.fillRect(x + 70, GROUND - 170, 20, 180);
    context.fillRect(x - 90, GROUND - 206, 200, 44);
    context.fillStyle = "#fff";
    context.font = "600 26px Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("COLLEGE", x + 10, GROUND - 196);
    context.textAlign = "left";
  };
  const rider = (context) => {
    context.save();
    context.translate(RIDER, GROUND - height);
    context.rotate(wobble > 0 ? Math.sin(wobble * 26) * 0.14 : -rise / 5200);
    const turn = at / 30;
    for (const x of [-48, 50]) {
      context.strokeStyle = "#17211c";
      context.lineWidth = 6;
      context.beginPath();
      context.arc(x, -20, 30, 0, Math.PI * 2);
      context.stroke();
      const [dx, dy] = [Math.cos(turn) * 28, Math.sin(turn) * 28];
      line(context, [[x - dx, -20 - dy], [x + dx, -20 + dy]], "#17211c", 2);
      line(context, [[x + dy, -20 - dx], [x - dy, -20 + dx]], "#17211c", 2);
    }
    line(context, [[-48, -20], [-20, -66], [34, -66], [2, -20], [-48, -20]], "#c2562c", 7);
    line(context, [[-20, -66], [2, -20]], "#c2562c", 7);
    line(context, [[50, -20], [32, -84], [48, -90]], "#17211c", 6);
    const pedal = [2 + Math.cos(turn * 0.45) * 13, -20 + Math.sin(turn * 0.45) * 13];
    line(context, [[-20, -80], [14 + (pedal[0] - 2) * 0.4, -56 + (pedal[1] + 20) * 0.4], pedal], "#34322f", 15);
    line(context, [[-20, -82], [-2, -126]], "#f4f4f1", 34);
    line(context, [[0, -122], [22, -98], [44, -92]], "#d99a6c", 10);
    if (face) context.drawImage(face, face.width * 0.27, face.height * 0.03, face.width * 0.46, face.height * 0.385, -50, -232, 104, 104 * ((face.height * 0.385) / (face.width * 0.46)));
    context.restore();
  };

  return {
    get done() { return done; },
    /** Seconds taken, and the time on the college clock. */
    result: () => ({ seconds: time, clock: clock(time), late: time >= SECONDS_A_MINUTE * 10 }),
    hop() { buffered = 0.14; },
    step(dt) {
      if (done) return;
      time += dt;
      wobble = Math.max(0, wobble - dt);
      buffered = Math.max(0, buffered - dt);
      speed += ((wobble > 0 ? 130 : 430 + (at / LENGTH) * 90) - speed) * (1 - Math.exp(-dt * 5));
      at += speed * dt;
      if (height === 0 && buffered > 0) {
        rise = 640;
        buffered = 0;
      }
      if (rise || height) {
        height += rise * dt;
        rise -= 2300 * dt;
        if (height <= 0) height = rise = 0;
      }
      for (const thing of things) {
        const gap = Math.abs(thing.x - at - RIDER);
        if (!thing.hit && gap < WIDTH[thing.kind] / 2 + 22 && height < 24) {
          thing.hit = true;
          wobble = 1.1;
        }
      }
      if (at + RIDER >= LENGTH) done = true;
    },
    draw(context, height_, best) {
      context.fillStyle = "#f3d9b4";
      context.fillRect(0, 0, W, height_);
      oval(context, 700, 250 - (at / LENGTH) * 90, 46, 46, "#ee9a55");
      hills(context, 0.06, 290, 170, "#d9c3a4");
      hills(context, 0.16, 350, 120, "#a9b995");
      context.fillStyle = "#6f7a70";
      context.fillRect(0, GROUND, W, height_ - GROUND);
      context.fillStyle = "#c9cfc6";
      for (let x = -(at % 120); x < W; x += 120) context.fillRect(x, GROUND + 58, 56, 5);
      gate(context, LENGTH - at + 60);
      for (const thing of things) {
        const x = thing.x - at;
        if (x > -120 && x < W + 120) obstacle(context, thing.kind, x);
      }
      rider(context);

      const { late, seconds } = this.result();
      const title = done ? `${clock(time)}, ${late ? "the door is shut" : "made it"}` : clock(time);
      const record = best ? `, best ${best.toFixed(1)}` : "";
      const note = done ? `${seconds.toFixed(1)} seconds${record}. Hop to ride again.` : "Class starts at 6:00";
      context.textBaseline = "top";
      context.fillStyle = "#17211c";
      context.font = "600 44px Arial, sans-serif";
      context.fillText(title, 44, 34);
      context.font = "400 24px Arial, sans-serif";
      context.fillText(note, 44, 88);
      if (done) return;
      context.fillStyle = "rgb(23 33 28 / 0.18)";
      context.fillRect(600, 58, 316, 6);
      context.fillStyle = "#974813";
      context.fillRect(600, 58, 316 * Math.min(1, at / (LENGTH - RIDER)), 6);
    },
  };
}
