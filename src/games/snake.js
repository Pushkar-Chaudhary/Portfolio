const CELL = 8;
const COLUMNS = 20;
const ROWS = 16;
const TOP = 16;
const TURNS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export default function snake({ beep }) {
  let body = [[8, 8], [7, 8], [6, 8]];
  let heading = "right";
  let queue = [];
  let food = [14, 8];
  let wait = 0;
  const game = { score: 0, over: false };

  const same = ([ax, ay], [bx, by]) => ax === bx && ay === by;
  const placeFood = () => {
    const free = [];
    for (let x = 0; x < COLUMNS; x += 1) {
      for (let y = 0; y < ROWS; y += 1) {
        if (!body.some((part) => same(part, [x, y]))) free.push([x, y]);
      }
    }
    food = free[Math.floor(Math.random() * free.length)];
    if (!food) game.over = true;
  };

  return Object.assign(game, {
    update({ pressed }) {
      for (const turn of Object.keys(TURNS)) {
        if (!pressed.has(turn) || queue.length > 1) continue;
        const from = TURNS[queue.at(-1) ?? heading];
        // Straight back is not a turn.
        if (from[0] + TURNS[turn][0] || from[1] + TURNS[turn][1]) queue.push(turn);
      }
      wait += 1;
      if (wait < Math.max(4, 9 - Math.floor(game.score / 5))) return;
      wait = 0;
      heading = queue.shift() ?? heading;
      const [dx, dy] = TURNS[heading];
      const head = [(body[0][0] + dx + COLUMNS) % COLUMNS, (body[0][1] + dy + ROWS) % ROWS];
      const eats = same(head, food);
      if (body.slice(0, eats ? undefined : -1).some((part) => same(part, head))) {
        game.over = true;
        return;
      }
      body = [head, ...(eats ? body : body.slice(0, -1))];
      if (eats) {
        game.score += 1;
        beep(660);
        placeFood();
      }
    },
    draw(screen) {
      body.forEach(([x, y], index) => screen.rect(x * CELL + 1, TOP + y * CELL + 1, 6, 6, index ? 2 : 3));
      if (food) {
        screen.sprite(["    33", "   3  ", " 33333", "333333", "333333", " 3333 "], food[0] * CELL + 1, TOP + food[1] * CELL + 1);
      }
    },
  });
}
