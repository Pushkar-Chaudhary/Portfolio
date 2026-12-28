import { HEIGHT, WIDTH } from "./screen.js";

const PADDLE = { width: 28, y: 134 };
const BALL = 4;
const BRICK = { width: 16, height: 7, top: 24, rows: 5, columns: 10 };

export default function bricks({ beep }) {
  let paddle = (WIDTH - PADDLE.width) / 2;
  let ball = null;
  let lives = 3;
  let round = 0;
  let wall = [];
  const game = { score: 0, over: false };

  const build = () => {
    wall = Array.from({ length: BRICK.rows * BRICK.columns }, (_, i) => ({
      x: (i % BRICK.columns) * BRICK.width,
      y: BRICK.top + Math.floor(i / BRICK.columns) * BRICK.height,
      tone: 3 - (Math.floor(i / BRICK.columns) % 3 ? 1 : 0),
    }));
  };
  build();

  const move = () => {
    ball.x += ball.vx;
    if (ball.x < 0 || ball.x > WIDTH - BALL) {
      ball.vx *= -1;
      ball.x = Math.min(WIDTH - BALL, Math.max(0, ball.x));
    }
    let hit = strike();
    if (hit) ball.vx *= -1;
    ball.y += ball.vy;
    if (ball.y < 16) {
      ball.vy = Math.abs(ball.vy);
      ball.y = 16;
    }
    hit = strike();
    if (hit) ball.vy *= -1;
  };
  const strike = () => {
    const index = wall.findIndex((brick) => ball.x + BALL > brick.x && ball.x < brick.x + BRICK.width
      && ball.y + BALL > brick.y && ball.y < brick.y + BRICK.height);
    if (index < 0) return false;
    wall.splice(index, 1);
    game.score += 1;
    beep(520);
    return true;
  };

  return Object.assign(game, {
    update({ held, pressed }) {
      paddle += ((held.has("right") ? 1 : 0) - (held.has("left") ? 1 : 0)) * 2.4;
      paddle = Math.min(WIDTH - PADDLE.width, Math.max(0, paddle));
      if (!ball) {
        if (pressed.has("a") || pressed.has("up")) {
          const speed = 1.35 + round * 0.2;
          ball = { x: paddle + PADDLE.width / 2 - 2, y: PADDLE.y - BALL - 1, vx: speed * 0.6, vy: -speed };
        }
        return;
      }
      move();
      if (ball.vy > 0 && ball.y + BALL >= PADDLE.y && ball.y < PADDLE.y + 5 && ball.x + BALL > paddle && ball.x < paddle + PADDLE.width) {
        // Where it lands on the bat decides where it goes.
        const offset = (ball.x + BALL / 2 - paddle) / PADDLE.width - 0.5;
        const speed = Math.min(2.6, Math.hypot(ball.vx, ball.vy) * 1.015);
        ball.vx = speed * Math.sin(offset * 2);
        ball.vy = -speed * Math.cos(offset * 2);
        beep(330);
      }
      if (ball.y > HEIGHT) {
        ball = null;
        lives -= 1;
        beep(140);
        game.over = lives === 0;
      } else if (!wall.length) {
        round += 1;
        ball = null;
        build();
      }
    },
    draw(screen) {
      wall.forEach((brick) => screen.rect(brick.x + 1, brick.y + 1, BRICK.width - 2, BRICK.height - 2, brick.tone));
      screen.rect(paddle, PADDLE.y, PADDLE.width, 4);
      const rest = ball ?? { x: paddle + PADDLE.width / 2 - 2, y: PADDLE.y - BALL - 1 };
      screen.rect(rest.x, rest.y, BALL, BALL);
      for (let i = 0; i < lives; i += 1) screen.rect(74 + i * 7, 6, 4, 4);
      if (!ball) screen.text("Press A", 0, 92, { align: "center" });
    },
  });
}
