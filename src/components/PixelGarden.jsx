import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./PixelGarden.css";

const GRID_W = 64;
const GRID_H = 34;

const SEASONS = [
  { id: "spring", label: "Spring" },
  { id: "summer", label: "Summer" },
  { id: "autumn", label: "Autumn" },
  { id: "winter", label: "Winter" },
];

const SEASON_DURATION_MS = 11000;

function getSeasonPalette(season, isDark) {
  const skyLight = {
    spring: ["#dde8df", "#eef4ec"],
    summer: ["#d9e7dc", "#eef4ea"],
    autumn: ["#e6e0d6", "#f4efe6"],
    winter: ["#dfe5e8", "#eef2f4"],
  };
  const skyDark = {
    spring: ["#111914", "#18231b"],
    summer: ["#101813", "#18241c"],
    autumn: ["#191512", "#231c16"],
    winter: ["#11161a", "#192026"],
  };

  const palettes = {
    spring: {
      sky: isDark ? skyDark.spring : skyLight.spring,
      celestial: isDark ? "#e5eedc" : "#f1d78a",
      trunk: isDark ? "#5c4637" : "#6a5140",
      barkLight: isDark ? "#755946" : "#82644f",
      canopy: ["#4d7c49", "#6ba15d", "#91c979"],
      blossom: ["#e9a8b8", "#f3cad5"],
      ground: isDark ? "#233524" : "#6b8f5e",
      groundDeep: isDark ? "#19261a" : "#517347",
      flowers: ["#f2bcc9", "#f5e39c", "#dce8d5", "#e79fb1"],
      particle: "#f3c1cd",
      swingRope: isDark ? "#9aa596" : "#706658",
      swingSeat: isDark ? "#a57c58" : "#8b6343",
    },
    summer: {
      sky: isDark ? skyDark.summer : skyLight.summer,
      celestial: isDark ? "#eef3df" : "#f2c968",
      trunk: isDark ? "#554032" : "#654d3c",
      barkLight: isDark ? "#6e5341" : "#7f614d",
      canopy: ["#2f5f35", "#437d44", "#5ea358"],
      blossom: ["#78bd6b", "#96cf7e"],
      ground: isDark ? "#203422" : "#5b864f",
      groundDeep: isDark ? "#152417" : "#446a3b",
      flowers: ["#f2cd5c", "#f5f2dc", "#84c475", "#e9966b"],
      particle: "#e8df82",
      swingRope: isDark ? "#9aa596" : "#6d6355",
      swingSeat: isDark ? "#a57c58" : "#8b6343",
    },
    autumn: {
      sky: isDark ? skyDark.autumn : skyLight.autumn,
      celestial: isDark ? "#ebd8bc" : "#e3a668",
      trunk: isDark ? "#4f3b2e" : "#5e4637",
      barkLight: isDark ? "#684e3d" : "#775946",
      canopy: ["#9c4b2c", "#c86d35", "#df9a42"],
      blossom: ["#e6b85c", "#b8452a"],
      ground: isDark ? "#332a1e" : "#997d50",
      groundDeep: isDark ? "#241d15" : "#785f3a",
      flowers: ["#d9783b", "#e5b557", "#b5492e", "#d6c59c"],
      particle: "#dc7e3c",
      swingRope: isDark ? "#9e9386" : "#6f6356",
      swingSeat: isDark ? "#9a714f" : "#835c3e",
    },
    winter: {
      sky: isDark ? skyDark.winter : skyLight.winter,
      celestial: isDark ? "#e2ebf2" : "#eef4f8",
      trunk: isDark ? "#4a433e" : "#59504a",
      barkLight: isDark ? "#635a53" : "#736860",
      canopy: ["#414d54", "#5c6c75", "#d8e3ea"],
      blossom: ["#eef4f8", "#c8d7e0"],
      ground: isDark ? "#aebec8" : "#dde7ed",
      groundDeep: isDark ? "#879aa6" : "#c1d0da",
      flowers: ["#dce7ee", "#eef5f9"],
      particle: "#eef5f9",
      swingRope: isDark ? "#8e9ba3" : "#6a757d",
      swingSeat: isDark ? "#7c6555" : "#6e5849",
    },
  };

  return palettes[season] || palettes.spring;
}

const FLOWER_SPOTS = [
  { x: 6, y: 27, stem: 2, variant: 0 },
  { x: 11, y: 28, stem: 1, variant: 1 },
  { x: 16, y: 27, stem: 2, variant: 2 },
  { x: 25, y: 28, stem: 1, variant: 3 },
  { x: 43, y: 27, stem: 2, variant: 1 },
  { x: 49, y: 28, stem: 1, variant: 0 },
  { x: 54, y: 27, stem: 2, variant: 2 },
  { x: 59, y: 28, stem: 1, variant: 3 },
];

const CANOPY_BLOBS = [
  { cx: 19, cy: 11, rx: 10, ry: 6, tone: 0 },
  { cx: 29, cy: 9, rx: 11, ry: 7, tone: 1 },
  { cx: 39, cy: 11, rx: 10, ry: 6, tone: 0 },
  { cx: 24, cy: 8, rx: 8, ry: 5, tone: 2 },
  { cx: 34, cy: 10, rx: 8, ry: 5, tone: 2 },
  { cx: 43, cy: 13, rx: 6, ry: 4, tone: 1 },
];

function createParticles() {
  return Array.from({ length: 14 }, (_, index) => ({
    x: (index * 4.7) % GRID_W,
    y: (index * 2.9) % 26,
    speedY: 0.045 + (index % 4) * 0.018,
    driftPhase: index * 0.85,
    size: index % 5 === 0 ? 1.5 : 1,
  }));
}

export default function PixelGarden() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [seasonIndex, setSeasonIndex] = useState(0);
  const [running, setRunning] = useState(() => !reducedMotion);
  const [autoCycle, setAutoCycle] = useState(() => !reducedMotion);

  const simRef = useRef({
    time: 0,
    pushBoost: 0,
    particles: createParticles(),
  });

  const season = SEASONS[seasonIndex].id;

  const drawScene = useCallback((currentSeason) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const isDark = document.documentElement.dataset.theme === "dark";
    const pal = getSeasonPalette(currentSeason, isDark);
    const { time, pushBoost, particles } = simRef.current;

    const pxW = rect.width / GRID_W;
    const pxH = rect.height / GRID_H;

    const px = (gx, gy, gw = 1, gh = 1, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.floor(gx * pxW),
        Math.floor(gy * pxH),
        Math.ceil(gw * pxW),
        Math.ceil(gh * pxH),
      );
    };

    ctx.save();
    ctx.scale(dpr, dpr);

    // Banded pixel sky
    const skyBands = 6;
    for (let b = 0; b < skyBands; b += 1) {
      const bandColor = b < 3 ? pal.sky[0] : pal.sky[1];
      const bandTop = Math.floor((b / skyBands) * 28);
      const bandHeight = Math.ceil(28 / skyBands) + 1;
      px(0, bandTop, GRID_W, bandHeight, bandColor);
    }

    // Pixel sun or crescent moon
    if (isDark) {
      px(54, 4, 4, 4, pal.celestial);
      px(56, 4, 2, 2, pal.sky[0]);
      // Quiet pixel stars
      const twinkle = Math.sin(time * 2.1) > 0;
      px(9, 5, 1, 1, pal.celestial);
      px(48, 7, 1, 1, twinkle ? pal.celestial : pal.sky[1]);
      px(14, 9, 1, 1, twinkle ? pal.sky[1] : pal.celestial);
    } else {
      px(54, 4, 4, 4, pal.celestial);
      px(53, 5, 1, 2, pal.celestial);
      px(58, 5, 1, 2, pal.celestial);
      px(55, 3, 2, 1, pal.celestial);
      px(55, 8, 2, 1, pal.celestial);
    }

    // Soft pixel meadow horizon
    px(0, 27, GRID_W, 3, pal.ground);
    px(0, 30, GRID_W, 4, pal.groundDeep);

    // Subtle grass tufts swaying lightly
    const wind = Math.sin(time * 1.4) > 0.35 ? 1 : 0;
    for (let x = 2; x < GRID_W; x += 5) {
      const tuftShift = x % 2 === 0 ? wind : 0;
      px(x + tuftShift, 26, 1, 1, pal.ground);
    }

    // Tree trunk & sturdy branch extending right for the swing
    px(22, 13, 4, 15, pal.trunk);
    px(21, 26, 6, 2, pal.trunk);
    px(23, 14, 1, 12, pal.barkLight);
    // Horizontal swing branch
    px(25, 13, 19, 2, pal.trunk);
    px(26, 12, 15, 1, pal.barkLight);

    // Tree foliage (bare snow-dusted branches in winter, layered canopy otherwise)
    if (currentSeason === "winter") {
      px(16, 11, 8, 1, pal.trunk);
      px(19, 9, 5, 1, pal.trunk);
      px(29, 9, 9, 1, pal.trunk);
      px(36, 11, 7, 1, pal.trunk);
      // Snow resting cleanly on top of branches
      px(16, 10, 7, 1, pal.canopy[2]);
      px(19, 8, 5, 1, pal.canopy[2]);
      px(26, 12, 16, 1, pal.canopy[2]);
      px(29, 8, 8, 1, pal.canopy[2]);
      px(36, 10, 6, 1, pal.canopy[2]);
    } else {
      for (const blob of CANOPY_BLOBS) {
        const toneColor = pal.canopy[blob.tone];
        for (let dy = -blob.ry; dy <= blob.ry; dy += 1) {
          for (let dx = -blob.rx; dx <= blob.rx; dx += 1) {
            const norm = (dx * dx) / (blob.rx * blob.rx) + (dy * dy) / (blob.ry * blob.ry);
            if (norm <= 1) {
              px(blob.cx + dx, blob.cy + dy, 1, 1, toneColor);
            }
          }
        }
      }
      // Subtle blossoms / highlights in canopy
      px(18, 9, 1, 1, pal.blossom[0]);
      px(25, 6, 1, 1, pal.blossom[1]);
      px(32, 8, 1, 1, pal.blossom[0]);
      px(38, 10, 1, 1, pal.blossom[1]);
      px(28, 12, 1, 1, pal.blossom[0]);
      px(41, 11, 1, 1, pal.blossom[1]);
    }

    // Swinging rope + wooden seat hanging from branch (x: 34..38, anchor y: 15)
    const amplitude = 2.4 + pushBoost * 2.2;
    const swingOffset = Math.round(Math.sin(time * 2.15) * amplitude);
    const anchorL = 34;
    const anchorR = 39;
    const seatY = 24 - Math.floor(Math.abs(swingOffset) * 0.25);

    for (let y = 15; y < seatY; y += 1) {
      const progress = (y - 14) / (seatY - 14);
      const swayX = Math.round(swingOffset * progress);
      px(anchorL + swayX, y, 1, 1, pal.swingRope);
      px(anchorR + swayX, y, 1, 1, pal.swingRope);
    }

    // Swing seat + winter snow cap on seat
    const seatX = anchorL + swingOffset - 1;
    px(seatX, seatY, 8, 1, pal.swingSeat);
    if (currentSeason === "winter") {
      px(seatX + 1, seatY - 1, 6, 1, pal.canopy[2]);
    }

    // Meadow flowers (or frost crystals in winter)
    for (let i = 0; i < FLOWER_SPOTS.length; i += 1) {
      const flower = FLOWER_SPOTS[i];
      const sway = (Math.sin(time * 1.6 + i) > 0.55 ? 1 : 0);
      if (currentSeason === "winter") {
        if (i % 2 === 0) {
          px(flower.x, 27, 1, 1, pal.flowers[0]);
        }
      } else {
        for (let s = 0; s < flower.stem; s += 1) {
          px(flower.x, 27 - s, 1, 1, pal.groundDeep);
        }
        const bloomY = 27 - flower.stem;
        const bloomColor = pal.flowers[flower.variant % pal.flowers.length];
        px(flower.x + sway, bloomY, 1, 1, bloomColor);
        if (currentSeason === "spring" || currentSeason === "summer") {
          px(flower.x + sway - 1, bloomY, 1, 1, bloomColor);
          px(flower.x + sway + 1, bloomY, 1, 1, bloomColor);
          px(flower.x + sway, bloomY - 1, 1, 1, bloomColor);
          px(flower.x + sway, bloomY, 1, 1, pal.celestial);
        }
      }
    }

    // Drifting seasonal particles (petals, fireflies, autumn leaves, snowflakes)
    for (const part of particles) {
      const pxX = Math.floor(part.x + Math.sin(time * 1.2 + part.driftPhase) * 1.4);
      const pxY = Math.floor(part.y);
      if (pxX >= 0 && pxX < GRID_W && pxY >= 2 && pxY < 28) {
        if (currentSeason === "summer" && isDark) {
          // Firefly pulse
          if (Math.sin(time * 3 + part.driftPhase) > -0.1) {
            px(pxX, pxY, 1, 1, pal.particle);
          }
        } else {
          px(pxX, pxY, 1, 1, pal.particle);
        }
      }
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const frame = (now) => {
      const dt = Math.min((now - lastTs) / 1000, 0.08);
      lastTs = now;

      if (running) {
        const sim = simRef.current;
        sim.time += dt;
        sim.pushBoost = Math.max(0, sim.pushBoost - dt * 0.45);

        for (const part of sim.particles) {
          if (season === "summer") {
            part.y += Math.sin(sim.time + part.driftPhase) * 0.025;
            part.x = (part.x + dt * 0.9) % GRID_W;
          } else {
            part.y += part.speedY * (dt * 60);
            part.x = (part.x + Math.sin(sim.time + part.driftPhase) * 0.02 + GRID_W) % GRID_W;
            if (part.y >= 27) {
              part.y = 3 + Math.random() * 5;
              part.x = Math.random() * GRID_W;
            }
          }
        }
      }

      drawScene(season);
      if (running) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    drawScene(season);
    if (running) {
      rafId = window.requestAnimationFrame(frame);
    }

    const handleThemeOrResize = () => drawScene(season);
    const observer = new MutationObserver(handleThemeOrResize);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("portfolio-theme-change", handleThemeOrResize);
    window.addEventListener("resize", handleThemeOrResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("portfolio-theme-change", handleThemeOrResize);
      window.removeEventListener("resize", handleThemeOrResize);
    };
  }, [drawScene, running, season]);

  useEffect(() => {
    if (!running || !autoCycle) return undefined;
    const timer = window.setInterval(() => {
      setSeasonIndex((idx) => (idx + 1) % SEASONS.length);
    }, SEASON_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [running, autoCycle]);

  const handleCanvasPush = () => {
    simRef.current.pushBoost = 1;
    if (!running) {
      simRef.current.time += 0.35;
      drawScene(season);
    }
  };

  return (
    <div className="pixel-garden">
      <div className="pixel-garden-bar">
        <div className="pixel-garden-seasons" role="tablist" aria-label="Choose season">
          {SEASONS.map((item, index) => {
            const isActive = index === seasonIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`pixel-season-btn${isActive ? " is-active" : ""}`}
                onClick={() => {
                  setSeasonIndex(index);
                  setAutoCycle(false);
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="pixel-garden-toggle"
          onClick={() => setRunning((prev) => !prev)}
          aria-pressed={!running}
        >
          {running ? "Pause" : "Play"}
        </button>
      </div>

      <button
        type="button"
        className="pixel-garden-stage"
        onClick={handleCanvasPush}
        aria-label={`Pixel garden scene in ${SEASONS[seasonIndex].label} with a swinging tree swing and flowers. Click to push the swing.`}
      >
        <canvas ref={canvasRef} className="pixel-garden-canvas" />
      </button>

      <p className="pixel-garden-caption">
        Click the garden to push the swing, or switch between seasons above.
      </p>
    </div>
  );
}
