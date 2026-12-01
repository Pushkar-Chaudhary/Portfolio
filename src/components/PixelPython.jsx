import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./PixelPython.css";

const COLS = 28;
const ROWS = 11;
const MIN_LENGTH = 8;
const MAX_LENGTH = 15;
const TICK_MS = 135;

const INITIAL_SNAKE = [
  { x: 11, y: 5 },
  { x: 10, y: 5 },
  { x: 9, y: 5 },
  { x: 8, y: 5 },
  { x: 7, y: 5 },
  { x: 7, y: 6 },
  { x: 6, y: 6 },
  { x: 5, y: 6 },
];

const DIRECTIONS = [
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: -1 },
];

function sameCell(a, b) {
  return a && b && a.x === b.x && a.y === b.y;
}

function insideGrid(x, y) {
  return x >= 0 && x < COLS && y >= 0 && y < ROWS;
}

function spawnTarget(snake) {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const freeCells = [];
  for (let y = 1; y < ROWS - 1; y += 1) {
    for (let x = 1; x < COLS - 1; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        freeCells.push({ x, y });
      }
    }
  }
  if (freeCells.length === 0) return { x: 20, y: 5 };
  return freeCells[Math.floor(Math.random() * freeCells.length)];
}

function findNextStep(snake, target) {
  const head = snake[0];
  const body = snake.slice(0, -1);
  const blocked = new Set(body.map((segment) => `${segment.x},${segment.y}`));

  // Breadth-first search for shortest collision-free path to the target pixel.
  const queue = [[head]];
  const visited = new Set([`${head.x},${head.y}`]);

  while (queue.length > 0) {
    const path = queue.shift();
    const current = path[path.length - 1];

    if (sameCell(current, target) && path.length > 1) {
      return path[1];
    }

    for (const { dx, dy } of DIRECTIONS) {
      const nx = current.x + dx;
      const ny = current.y + dy;
      const key = `${nx},${ny}`;
      if (!insideGrid(nx, ny) || blocked.has(key) || visited.has(key)) continue;
      visited.add(key);
      queue.push([...path, { x: nx, y: ny }]);
    }
  }

  // Fallback: pick any safe neighbor so the snake never gets trapped.
  for (const { dx, dy } of DIRECTIONS) {
    const nx = head.x + dx;
    const ny = head.y + dy;
    if (insideGrid(nx, ny) && !blocked.has(`${nx},${ny}`)) {
      return { x: nx, y: ny };
    }
  }

  return null;
}

function getThemeColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    bg: styles.getPropertyValue("--bg").trim() || "#111310",
    surface: styles.getPropertyValue("--surface").trim() || "#161915",
    gridDot: styles.getPropertyValue("--border-subtle").trim() || "rgba(255,255,255,0.07)",
    border: styles.getPropertyValue("--border").trim() || "rgba(255,255,255,0.12)",
    accent: styles.getPropertyValue("--accent").trim() || "#91c979",
    primary: styles.getPropertyValue("--primary").trim() || "#f2f6ef",
    muted: styles.getPropertyValue("--muted").trim() || "#98a694",
  };
}

export default function PixelPython({ compact = false }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [running, setRunning] = useState(() => !reducedMotion);
  const [bitsCollected, setBitsCollected] = useState(0);

  const stateRef = useRef({
    snake: INITIAL_SNAKE.map((cell) => ({ ...cell })),
    target: { x: 20, y: 5 },
    dir: { dx: 1, dy: 0 },
    hoverCell: null,
    bursts: [],
    tickCount: 0,
  });

  const colorsRef = useRef(null);

  const syncColors = useCallback(() => {
    if (typeof document === "undefined") return;
    colorsRef.current = getThemeColors();
  }, []);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!colorsRef.current) syncColors();
    const colors = colorsRef.current;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const cellW = w / COLS;
    const cellH = h / ROWS;
    const gap = Math.max(1.5, Math.min(cellW, cellH) * 0.14);

    ctx.clearRect(0, 0, w, h);

    // Subtle pixel matrix grid
    for (let y = 0; y < ROWS; y += 1) {
      for (let x = 0; x < COLS; x += 1) {
        ctx.fillStyle = colors.gridDot;
        ctx.fillRect(
          x * cellW + gap,
          y * cellH + gap,
          Math.max(1, cellW - gap * 2),
          Math.max(1, cellH - gap * 2),
        );
      }
    }

    const { snake, target, dir, hoverCell, bursts, tickCount } = stateRef.current;

    // Hovered grid preview pixel
    if (hoverCell && insideGrid(hoverCell.x, hoverCell.y)) {
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.strokeRect(
        hoverCell.x * cellW + gap,
        hoverCell.y * cellH + gap,
        cellW - gap * 2,
        cellH - gap * 2,
      );
      ctx.globalAlpha = 1;
    }

    // Target pixel bit with subtle pulsing pixel corners
    const pulseOn = tickCount % 4 < 2;
    const tx = target.x * cellW;
    const ty = target.y * cellH;
    const innerPad = gap * 1.4;
    ctx.fillStyle = colors.primary;
    ctx.fillRect(
      tx + innerPad,
      ty + innerPad,
      Math.max(2, cellW - innerPad * 2),
      Math.max(2, cellH - innerPad * 2),
    );

    if (pulseOn) {
      const pip = Math.max(1.5, Math.min(cellW, cellH) * 0.16);
      ctx.fillStyle = colors.accent;
      ctx.fillRect(tx + gap * 0.4, ty + gap * 0.4, pip, pip);
      ctx.fillRect(tx + cellW - gap * 0.4 - pip, ty + cellH - gap * 0.4 - pip, pip, pip);
    }

    // Pixel eat bursts
    for (const burst of bursts) {
      const alpha = Math.max(0, 1 - burst.age / 4);
      const offset = (burst.age + 0.6) * (Math.min(cellW, cellH) * 0.35);
      const bSize = Math.max(2, Math.min(cellW, cellH) * 0.24);
      const cx = (burst.x + 0.5) * cellW;
      const cy = (burst.y + 0.5) * cellH;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors.accent;
      ctx.fillRect(cx - offset - bSize / 2, cy - offset - bSize / 2, bSize, bSize);
      ctx.fillRect(cx + offset - bSize / 2, cy - offset - bSize / 2, bSize, bSize);
      ctx.fillRect(cx - offset - bSize / 2, cy + offset - bSize / 2, bSize, bSize);
      ctx.fillRect(cx + offset - bSize / 2, cy + offset - bSize / 2, bSize, bSize);
      ctx.globalAlpha = 1;
    }

    // Draw python from tail to head
    for (let i = snake.length - 1; i >= 0; i -= 1) {
      const seg = snake[i];
      const isHead = i === 0;
      const progress = 1 - i / snake.length;

      const x = seg.x * cellW + gap * 0.7;
      const y = seg.y * cellH + gap * 0.7;
      const sw = Math.max(2, cellW - gap * 1.4);
      const sh = Math.max(2, cellH - gap * 1.4);

      if (isHead) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.accent;
      } else if (i % 2 === 1) {
        ctx.globalAlpha = 0.45 + progress * 0.45;
        ctx.fillStyle = colors.accent;
      } else {
        ctx.globalAlpha = 0.38 + progress * 0.48;
        ctx.fillStyle = colors.primary;
      }

      ctx.fillRect(x, y, sw, sh);
      ctx.globalAlpha = 1;

      // Crisp 1-bit pixel eyes & subtle forked tongue on head
      if (isHead) {
        const eyeSize = Math.max(2, Math.min(sw, sh) * 0.22);
        ctx.fillStyle = colors.bg;

        if (dir.dx !== 0) {
          const ex = dir.dx > 0 ? x + sw - eyeSize * 1.7 : x + eyeSize * 0.7;
          ctx.fillRect(ex, y + sh * 0.22, eyeSize, eyeSize);
          ctx.fillRect(ex, y + sh * 0.78 - eyeSize, eyeSize, eyeSize);
        } else {
          const ey = dir.dy > 0 ? y + sh - eyeSize * 1.7 : y + eyeSize * 0.7;
          ctx.fillRect(x + sw * 0.22, ey, eyeSize, eyeSize);
          ctx.fillRect(x + sw * 0.78 - eyeSize, ey, eyeSize, eyeSize);
        }

        // Brief 2-pixel tongue flicker every few steps
        if (tickCount % 7 === 0) {
          const tSize = Math.max(1.5, Math.min(sw, sh) * 0.16);
          ctx.fillStyle = colors.primary;
          const tX = x + sw / 2 + dir.dx * (sw * 0.68) - tSize / 2;
          const tY = y + sh / 2 + dir.dy * (sh * 0.68) - tSize / 2;
          ctx.fillRect(tX, tY, tSize, tSize);
        }
      }
    }

    ctx.restore();
  }, [syncColors]);

  const stepSimulation = useCallback(() => {
    const state = stateRef.current;
    state.tickCount += 1;

    // Advance existing bursts
    state.bursts = state.bursts
      .map((burst) => ({ ...burst, age: burst.age + 1 }))
      .filter((burst) => burst.age < 4);

    let nextHead = findNextStep(state.snake, state.target);
    if (!nextHead) {
      // Gracefully reset if boxed in
      state.snake = INITIAL_SNAKE.map((cell) => ({ ...cell }));
      state.target = spawnTarget(state.snake);
      state.dir = { dx: 1, dy: 0 };
      drawFrame();
      return;
    }

    state.dir = {
      dx: nextHead.x - state.snake[0].x,
      dy: nextHead.y - state.snake[0].y,
    };

    const nextSnake = [nextHead, ...state.snake];

    if (sameCell(nextHead, state.target)) {
      state.bursts.push({ x: nextHead.x, y: nextHead.y, age: 0 });
      if (nextSnake.length > MAX_LENGTH) {
        nextSnake.length = MIN_LENGTH;
      }
      state.snake = nextSnake;
      state.target = spawnTarget(nextSnake);
      setBitsCollected((count) => count + 1);
    } else {
      nextSnake.pop();
      state.snake = nextSnake;
    }

    drawFrame();
  }, [drawFrame]);

  useEffect(() => {
    syncColors();
    drawFrame();

    const handleThemeUpdate = () => {
      syncColors();
      drawFrame();
    };

    const observer = new MutationObserver(handleThemeUpdate);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("portfolio-theme-change", handleThemeUpdate);
    window.addEventListener("resize", drawFrame);

    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio-theme-change", handleThemeUpdate);
      window.removeEventListener("resize", drawFrame);
    };
  }, [drawFrame, syncColors]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(stepSimulation, TICK_MS);
    return () => window.clearInterval(timer);
  }, [running, stepSimulation]);

  const getCellFromPointer = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((event.clientX - rect.left) / rect.width) * COLS);
    const y = Math.floor(((event.clientY - rect.top) / rect.height) * ROWS);
    return insideGrid(x, y) ? { x, y } : null;
  };

  const handleCanvasClick = (event) => {
    const cell = getCellFromPointer(event);
    if (!cell) return;
    const occupied = stateRef.current.snake.some((segment) => sameCell(segment, cell));
    if (!occupied) {
      stateRef.current.target = cell;
      drawFrame();
    }
  };

  return (
    <div className={`pixel-python${compact ? " pixel-python--compact" : ""}`}>
      <div className="pixel-python-bar">
        <div className="pixel-python-meta">
          <span className="pixel-python-dot" aria-hidden="true" />
          <span className="pixel-python-label">python_loop.py</span>
          <span className="pixel-python-bits" aria-live="polite">
            bits:{String(bitsCollected).padStart(2, "0")}
          </span>
        </div>

        <div className="pixel-python-controls">
          <button
            type="button"
            className="pixel-python-btn"
            onClick={stepSimulation}
            title="Advance one pixel step"
          >
            Step
          </button>
          <button
            type="button"
            className="pixel-python-btn"
            onClick={() => setRunning((isRunning) => !isRunning)}
            aria-pressed={!running}
          >
            {running ? "Pause" : "Run"}
          </button>
        </div>
      </div>

      <div className="pixel-python-stage">
        <canvas
          ref={canvasRef}
          className="pixel-python-canvas"
          onClick={handleCanvasClick}
          onPointerMove={(event) => {
            stateRef.current.hoverCell = getCellFromPointer(event);
            drawFrame();
          }}
          onPointerLeave={() => {
            stateRef.current.hoverCell = null;
            drawFrame();
          }}
          role="img"
          aria-label="Interactive pixel art Python animation. Click any cell on the grid to place a target bit."
        />
      </div>

      <p className="pixel-python-hint">
        Click any cell on the grid to steer the pixel python.
      </p>
    </div>
  );
}
