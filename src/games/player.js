import bricks from "./bricks.js";
import run from "./run.js";
import createScreen from "./screen.js";
import snake from "./snake.js";

const GAMES = [
  { id: "run", title: "Run", create: run },
  { id: "snake", title: "Snake", create: snake },
  { id: "bricks", title: "Bricks", create: bricks },
];
const STEP = 1000 / 60;
const STORE = "arcade-best";
const ROW = { top: 62, height: 20 };

function readBest() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? {};
  } catch {
    return {};
  }
}

/** The machine inside the console: a menu, three games, pause and best scores. */
export default function createPlayer({ canvas, onMessage }) {
  const screen = createScreen(canvas);
  const held = new Set();
  const pressed = new Set();
  let best = readBest();
  let mode = "menu"; // menu, play, pause, over
  let choice = 0;
  let game = null;
  let record = false;
  let frame = 0;
  let last = 0;
  let owed = 0;
  let sound = null;
  let endedAt = 0;

  const beep = (pitch, length = 0.06) => {
    if (!sound) return;
    const tone = sound.createOscillator();
    const volume = sound.createGain();
    tone.type = "square";
    tone.frequency.value = pitch;
    volume.gain.setValueAtTime(0.04, sound.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.0001, sound.currentTime + length);
    tone.connect(volume).connect(sound.destination);
    tone.start();
    tone.stop(sound.currentTime + length);
  };

  function draw() {
    screen.clear();
    if (mode === "menu") {
      screen.text("Pick a game", 0, 24, { align: "center" });
      GAMES.forEach(({ title, id }, index) => {
        const y = ROW.top + index * ROW.height;
        if (index === choice) screen.rect(12, y - 5, 136, 20);
        const tone = index === choice ? 0 : 3;
        screen.text(title, 20, y, { tone });
        if (best[id]) screen.text(best[id], 140, y, { tone, align: "right" });
      });
      return;
    }
    game.draw(screen);
    screen.rect(0, 0, 160, 15, 0);
    screen.rect(0, 15, 160, 1);
    screen.text(game.score, 4, 3);
    screen.text(GAMES[choice].title, 156, 3, { align: "right" });
    if (GAMES[choice].id === "bricks") game.draw(screen); // its lives sit in the bar
    if (mode === "play") return;
    screen.rect(16, 44, 128, 60);
    screen.text(mode === "pause" ? "Paused" : record ? "New best!" : "Game over", 0, 54, { align: "center", tone: 0 });
    screen.text(mode === "pause" ? "A to go on" : "A to retry", 0, 72, { align: "center", tone: 0 });
    screen.text("B for menu", 0, 88, { align: "center", tone: 0 });
  }

  function tick(now) {
    frame = 0;
    if (mode !== "play") return;
    owed = Math.min(owed + now - last, 100);
    last = now;
    while (owed >= STEP && mode === "play") {
      owed -= STEP;
      game.update({ held, pressed });
      pressed.clear();
      if (game.over) finish();
    }
    draw();
    if (mode === "play") frame = requestAnimationFrame(tick);
  }
  function play() {
    mode = "play";
    pressed.clear();
    last = performance.now();
    owed = 0;
    frame ||= requestAnimationFrame(tick);
  }
  function start() {
    game = GAMES[choice].create({ beep });
    onMessage(`${GAMES[choice].title} started`);
    play();
  }
  function finish() {
    const { id, title } = GAMES[choice];
    mode = "over";
    endedAt = performance.now();
    held.clear();
    record = game.score > (best[id] ?? 0);
    if (record) {
      best = { ...best, [id]: game.score };
      try {
        localStorage.setItem(STORE, JSON.stringify(best));
      } catch { /* Private windows may refuse; the score still shows. */ }
    }
    beep(110, 0.3);
    onMessage(`${title} over. Score ${game.score}. Best ${best[id] ?? 0}.`);
  }
  function pause() {
    if (mode !== "play") return;
    mode = "pause";
    held.clear();
    onMessage("Paused");
    draw();
  }
  function menu() {
    mode = "menu";
    game = null;
    onMessage(`Menu. ${GAMES[choice].title} selected`);
    draw();
  }

  draw();
  return {
    press(button) {
      if (mode === "play") {
        if (button === "b") pause();
        else if (!held.has(button)) {
          held.add(button);
          pressed.add(button);
        }
        return;
      }
      if (mode === "menu") {
        if (button === "up" || button === "down") {
          choice = (choice + (button === "up" ? GAMES.length - 1 : 1)) % GAMES.length;
          onMessage(`${GAMES[choice].title} selected`);
          beep(300);
          draw();
        } else if (button === "a") start();
        return;
      }
      // A thumb still jumping should not skip past the score.
      if (mode === "over" && performance.now() - endedAt < 500) return;
      if (button === "b") menu();
      else if (button === "a") {
        if (mode === "pause") {
          onMessage("Playing");
          play();
        } else start();
      }
    },
    release: (button) => held.delete(button),
    /** A tap on the screen itself; y runs from 0 to 1. */
    tap(y) {
      if (mode === "menu") {
        const row = Math.floor((y * 144 - ROW.top + 5) / ROW.height);
        if (!GAMES[row]) return;
        choice = row;
      }
      this.press("a");
    },
    pause,
    isMenu: () => mode === "menu",
    sound(on) {
      sound?.close();
      sound = on ? new AudioContext() : null;
      beep(660);
    },
    dispose() {
      cancelAnimationFrame(frame);
      mode = "off";
      sound?.close();
    },
  };
}
