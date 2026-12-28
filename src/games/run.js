import { WIDTH } from "./screen.js";

const GROUND = 122;
const HERO = { x: 22, width: 12, height: 20 };
// The avatar, very small: black hair, polo shirt, dark trousers.
const TOP = [
  "  33333333  ",
  " 3333333333 ",
  " 3333333333 ",
  " 3111111113 ",
  " 1131111311 ",
  " 1111111111 ",
  "  11111111  ",
  "   111111   ",
  "  22222222  ",
  " 2222222222 ",
  " 2222222222 ",
  " 1222222221 ",
  "  22222222  ",
  "  33333333  ",
  "  33333333  ",
];
const LEGS = [
  ["  333  333  ", "  333  333  ", "  33    33  ", "  33    333 ", "  333       "],
  ["   333333   ", "    33333   ", "    33 33   ", "    333 33  ", "        33  "],
];

export default function run({ beep }) {
  let y = GROUND;
  let vy = 0;
  let speed = 1.5;
  let travelled = 0;
  let next = 90;
  let hurdles = [];
  const game = { score: 0, over: false };

  return Object.assign(game, {
    update({ held, pressed }) {
      const jump = held.has("a") || held.has("up");
      if (y === GROUND && (pressed.has("a") || pressed.has("up"))) {
        vy = -3.7;
        beep(440);
      }
      // Holding the button makes a longer jump.
      vy += jump && vy < 0 ? 0.125 : 0.27;
      y = Math.min(GROUND, y + vy);
      if (y === GROUND) vy = 0;

      speed = Math.min(3, speed + 0.0005);
      travelled += speed;
      game.score = Math.floor(travelled / 40);
      next -= speed;
      if (next <= 0) {
        hurdles.push({ x: WIDTH, width: 7 + Math.floor(Math.random() * 2) * 7, height: 11 + Math.floor(Math.random() * 3) * 4 });
        next = 78 + speed * 14 + Math.random() * 90;
      }
      hurdles = hurdles.filter((hurdle) => {
        hurdle.x -= speed;
        return hurdle.x > -20;
      });
      game.over = hurdles.some((hurdle) => hurdle.x < HERO.x + HERO.width - 3 && hurdle.x + hurdle.width > HERO.x + 3 && y > GROUND - hurdle.height + 1);
    },
    draw(screen) {
      // Hills far away move slowly, the path moves with him.
      for (let i = 0; i < 6; i += 1) {
        const x = (((i * 40 - travelled * 0.2) % 240) + 240) % 240 - 40;
        for (let step = 0; step < 5; step += 1) screen.rect(x + step * 4, GROUND - 14 - step * 5 - (i % 2) * 8, 40 - step * 8, 40, 1);
      }
      screen.rect(0, GROUND, WIDTH, 40, 0);
      screen.rect(0, GROUND, WIDTH, 2);
      for (let i = 0; i < 9; i += 1) screen.rect((((i * 20 - travelled) % 180) + 180) % 180 - 10, GROUND + 6 + (i % 3) * 4, 5, 1, 2);
      hurdles.forEach((hurdle) => {
        screen.rect(hurdle.x, GROUND - hurdle.height, hurdle.width, hurdle.height);
        screen.rect(hurdle.x + 2, GROUND - hurdle.height + 2, hurdle.width - 4, 2, 0);
      });
      const stride = y < GROUND ? 0 : Math.floor(travelled / 9) % 2;
      screen.sprite([...TOP, ...LEGS[stride]], HERO.x, y - HERO.height);
    },
  });
}
