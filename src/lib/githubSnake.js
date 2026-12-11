const DIRECTIONS = [
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: -1 },
];

const MAX_SNAKE_LENGTH = 14;
const BASE_SNAKE_LENGTH = 5;

export function cellKey(x, y) {
  return `${x},${y}`;
}

export function createInitialSnakeState(weeks) {
  if (!Array.isArray(weeks) || weeks.length === 0) {
    return {
      segments: [],
      eaten: new Set(),
      totalActive: 0,
      cooldown: 0,
    };
  }

  let totalActive = 0;
  for (let x = 0; x < weeks.length; x += 1) {
    const col = weeks[x] || [];
    for (let y = 0; y < col.length; y += 1) {
      if ((col[y]?.count || 0) > 0) totalActive += 1;
    }
  }

  const segments = [];
  for (let x = Math.min(3, weeks.length - 1); x >= 0; x -= 1) {
    if (weeks[x]?.[0]) {
      segments.push({ x, y: 0 });
    }
  }

  if (segments.length === 0 && weeks[0]?.[0]) {
    segments.push({ x: 0, y: 0 });
  }

  return {
    segments,
    eaten: new Set(),
    totalActive,
    cooldown: 0,
  };
}

function findNextStepToContribution(weeks, segments, eaten) {
  if (segments.length === 0) return null;

  const head = segments[0];
  const blocked = new Set(segments.slice(0, -1).map((seg) => cellKey(seg.x, seg.y)));
  const queue = [[head]];
  const visited = new Set([cellKey(head.x, head.y)]);

  while (queue.length > 0) {
    const path = queue.shift();
    const current = path[path.length - 1];
    const currentKey = cellKey(current.x, current.y);
    const day = weeks[current.x]?.[current.y];

    if (path.length > 1 && day && (day.count || 0) > 0 && !eaten.has(currentKey)) {
      return path[1];
    }

    for (const { dx, dy } of DIRECTIONS) {
      const nx = current.x + dx;
      const ny = current.y + dy;
      const key = cellKey(nx, ny);
      if (!weeks[nx]?.[ny] || blocked.has(key) || visited.has(key)) continue;
      visited.add(key);
      queue.push([...path, { x: nx, y: ny }]);
    }
  }

  // Fallback: move to any open adjacent cell if boxed in or finished.
  for (const { dx, dy } of DIRECTIONS) {
    const nx = head.x + dx;
    const ny = head.y + dy;
    const key = cellKey(nx, ny);
    if (weeks[nx]?.[ny] && !blocked.has(key)) {
      return { x: nx, y: ny };
    }
  }

  return null;
}

export function stepGitHubSnake(weeks, state) {
  if (!Array.isArray(weeks) || weeks.length === 0) return state;

  if (state.segments.length === 0) {
    return createInitialSnakeState(weeks);
  }

  if (state.totalActive > 0 && state.eaten.size >= state.totalActive) {
    if (state.cooldown < 10) {
      return { ...state, cooldown: state.cooldown + 1 };
    }
    return createInitialSnakeState(weeks);
  }

  const nextHead = findNextStepToContribution(weeks, state.segments, state.eaten);
  if (!nextHead) {
    return createInitialSnakeState(weeks);
  }

  const nextKey = cellKey(nextHead.x, nextHead.y);
  const targetDay = weeks[nextHead.x]?.[nextHead.y];
  const ateContribution = Boolean(targetDay && (targetDay.count || 0) > 0 && !state.eaten.has(nextKey));

  const nextEaten = ateContribution ? new Set(state.eaten).add(nextKey) : state.eaten;
  const nextSegments = [nextHead, ...state.segments];

  if (!ateContribution) {
    nextSegments.pop();
  } else if (nextSegments.length > MAX_SNAKE_LENGTH) {
    nextSegments.length = BASE_SNAKE_LENGTH;
  }

  return {
    segments: nextSegments,
    eaten: nextEaten,
    totalActive: state.totalActive,
    cooldown: 0,
  };
}
