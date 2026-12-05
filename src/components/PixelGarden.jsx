import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./PixelGarden.css";

const seasons = ["spring", "summer", "autumn", "winter"];

export default function PixelGarden() {
  const reducedMotion = useReducedMotion();
  const [season, setSeason] = useState("spring");
  const [running, setRunning] = useState(() => !reducedMotion);
  const [autoCycle, setAutoCycle] = useState(() => !reducedMotion);
  const [pushed, setPushed] = useState(false);
  const pushTimerRef = useRef(null);
  const gradientId = useId().replaceAll(":", "");

  useEffect(() => {
    if (!running || !autoCycle) return undefined;
    const timer = window.setInterval(() => {
      setSeason((current) => seasons[(seasons.indexOf(current) + 1) % seasons.length]);
    }, 11000);
    return () => window.clearInterval(timer);
  }, [running, autoCycle]);

  useEffect(() => () => window.clearTimeout(pushTimerRef.current), []);

  const pushSwing = () => {
    if (!running) setRunning(true);
    setPushed(true);
    window.clearTimeout(pushTimerRef.current);
    pushTimerRef.current = window.setTimeout(() => setPushed(false), 700);
  };
  const changeSeason = (nextSeason) => {
    setSeason(nextSeason);
    setAutoCycle(false);
  };

  return (
    <div className="pixel-garden">
      <div className="pixel-garden-bar">
        <div className="pixel-garden-seasons" role="group" aria-label="Choose garden season">
          {seasons.map((item) => (
            <button
              key={item}
              type="button"
              className={`pixel-season-btn${season === item ? " is-active" : ""}`}
              onClick={() => changeSeason(item)}
              aria-pressed={season === item}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="pixel-garden-toggle"
          onClick={() => setRunning((value) => !value)}
          aria-pressed={!running}
        >
          {running ? "Pause" : "Play"}
        </button>
      </div>

      <button
        type="button"
        className={`garden-scene-stage${pushed ? " is-pushed" : ""}`}
        data-season={season}
        data-running={running}
        onClick={pushSwing}
        onPointerMove={(event) => {
          if (event.buttons !== 0) pushSwing();
        }}
        aria-label={`A garden in ${season}, with Pushkar on the swing and a cat walking through the grass. Click or drag to give the swing a push.`}
      >
        <svg className="garden-landscape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={`${gradientId}-sky`} x2="0" y2="1">
              <stop offset="0" stopColor="var(--garden-sky-top)" />
              <stop offset="1" stopColor="var(--garden-sky-bottom)" />
            </linearGradient>
            <linearGradient id={`${gradientId}-meadow`} x2="0" y2="1">
              <stop offset="0" stopColor="var(--garden-meadow-top)" />
              <stop offset="1" stopColor="var(--garden-meadow-bottom)" />
            </linearGradient>
            <linearGradient id={`${gradientId}-bark`} x2="1" y2="0">
              <stop offset="0" stopColor="#553b2f" />
              <stop offset=".45" stopColor="#946345" />
              <stop offset="1" stopColor="#50382c" />
            </linearGradient>
            <radialGradient id={`${gradientId}-leaves`} cx="35%" cy="28%">
              <stop offset="0" stopColor="var(--garden-leaf-light)" />
              <stop offset="1" stopColor="var(--garden-leaf-dark)" />
            </radialGradient>
            <filter id={`${gradientId}-soft-shadow`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          <rect width="1600" height="900" fill={`url(#${gradientId}-sky)`} />
          <circle className="garden-sun" cx="1320" cy="150" r="66" />
          <g className="garden-clouds" fill="white">
            <path d="M130 188c-35 0-58-19-58-46 0-25 20-43 47-45 9-35 39-59 77-59 43 0 75 30 80 70 26 3 45 20 45 42 0 23-21 38-52 38H130Z" />
            <path d="M1050 265c-29 0-48-15-48-37 0-19 16-35 39-37 8-28 31-47 62-47 34 0 60 23 64 55 21 3 37 17 37 35 0 19-17 31-42 31h-112Z" />
          </g>

          <path className="garden-hill garden-hill-back" d="M0 475c150-112 301-111 473-41 181 74 322 46 491-20 227-89 427-77 636 37v250H0V475Z" />
          <path className="garden-hill garden-hill-front" d="M0 563c175-74 332-56 498 22 156 73 320 69 479 10 220-81 404-68 623 48v257H0V563Z" />
          <path fill={`url(#${gradientId}-meadow)`} d="M0 675c182-75 376-61 559 11 173 68 344 61 516 3 200-67 370-56 525 5v206H0V675Z" />
          <ellipse className="garden-tree-shadow" cx="470" cy="782" rx="280" ry="38" filter={`url(#${gradientId}-soft-shadow)`} />

          <g className="garden-tree">
            <path className="garden-trunk" fill={`url(#${gradientId}-bark)`} d="M276 760c42-148 46-264 31-372-12-84-18-151 5-216 14-39 39-66 68-93-7 84 6 121 42 163 26 30 50 48 91 68-52 2-89-7-122-30 7 86 28 170 22 263-5 79-20 151-48 217H276Z" />
            <path className="garden-branch" fill="none" stroke="#674531" strokeWidth="52" strokeLinecap="round" d="M356 225c150 12 245 5 359-46 62-28 119-63 177-106" />
            <path fill="none" stroke="#a87954" strokeWidth="13" strokeLinecap="round" opacity=".55" d="M332 345c20 126 18 244-15 352" />
            <g className="garden-canopy" fill={`url(#${gradientId}-leaves)`}>
              <ellipse cx="340" cy="138" rx="192" ry="139" />
              <ellipse cx="498" cy="112" rx="206" ry="154" />
              <ellipse cx="685" cy="141" rx="205" ry="148" />
              <ellipse cx="818" cy="190" rx="146" ry="118" />
              <ellipse cx="487" cy="44" rx="162" ry="108" />
              <ellipse cx="664" cy="63" rx="160" ry="112" />
            </g>
            <g className="garden-blossoms" fill="var(--garden-blossom)">
              <circle cx="268" cy="142" r="11" /><circle cx="386" cy="68" r="9" />
              <circle cx="557" cy="172" r="10" /><circle cx="721" cy="91" r="9" />
              <circle cx="826" cy="194" r="11" /><circle cx="465" cy="31" r="8" />
            </g>
          </g>

          <g className="garden-swing">
            <path d="M900 196v505M965 188v513" fill="none" stroke="#68523f" strokeWidth="7" />
            <path d="M892 697h83l-8 29h-67l-8-29Z" fill="#8d6444" />
            <path d="M906 700v17m18-17v17m18-17v17m18-17v17" stroke="#bd9871" strokeWidth="4" />
          </g>

          <g className="garden-flowers">
            <g transform="translate(180 735)"><path d="M0 32v-25" stroke="#497d49" strokeWidth="5"/><circle cy="0" r="12" fill="#f8e6a5"/><circle cx="-12" cy="0" r="8" fill="#f49bb0"/><circle cx="12" cy="0" r="8" fill="#f49bb0"/><circle cy="-12" r="8" fill="#f49bb0"/><circle cy="12" r="8" fill="#f49bb0"/></g>
            <g transform="translate(360 790)"><path d="M0 31v-24" stroke="#497d49" strokeWidth="5"/><circle cy="0" r="11" fill="#f4d678"/><circle cx="-11" cy="0" r="7" fill="#fff4d4"/><circle cx="11" cy="0" r="7" fill="#fff4d4"/><circle cy="-11" r="7" fill="#fff4d4"/><circle cy="11" r="7" fill="#fff4d4"/></g>
            <g transform="translate(1210 758)"><path d="M0 34v-27" stroke="#497d49" strokeWidth="5"/><circle cy="0" r="11" fill="#f4d678"/><circle cx="-11" cy="0" r="7" fill="#f49bb0"/><circle cx="11" cy="0" r="7" fill="#f49bb0"/><circle cy="-11" r="7" fill="#f49bb0"/><circle cy="11" r="7" fill="#f49bb0"/></g>
            <g transform="translate(1410 806)"><path d="M0 30v-22" stroke="#497d49" strokeWidth="5"/><circle cy="0" r="10" fill="#f4d678"/><circle cx="-10" cy="0" r="6" fill="#fff4d4"/><circle cx="10" cy="0" r="6" fill="#fff4d4"/><circle cy="-10" r="6" fill="#fff4d4"/><circle cy="10" r="6" fill="#fff4d4"/></g>
          </g>
          <g className="garden-snow" fill="#f4fbff" opacity=".85">
            <circle cx="132" cy="145" r="5"/><circle cx="1095" cy="400" r="4"/><circle cx="1422" cy="280" r="5"/><circle cx="740" cy="330" r="4"/>
          </g>
        </svg>

        <img className="garden-character" src="/avatar.png" alt="" aria-hidden="true" draggable="false" />

        <div className="garden-cat" aria-hidden="true">
          <svg viewBox="0 0 170 120" className="garden-cat-svg">
            <defs>
              <linearGradient id={`${gradientId}-cat-fur`} x2="0" y2="1">
                <stop offset="0" stopColor="#f3d9ad" />
                <stop offset="1" stopColor="#ad7954" />
              </linearGradient>
            </defs>
            <path className="cat-tail" d="M34 70C6 66 14 35 36 40c12 3 7 18-1 16" fill="none" stroke="#c99468" strokeWidth="12" strokeLinecap="round" />
            <ellipse cx="82" cy="77" rx="48" ry="25" fill={`url(#${gradientId}-cat-fur)`} />
            <path d="M110 64c-2-19 5-36 22-36 20 0 28 16 23 33l-10 13-30 2Z" fill="#d8b58a" />
            <path d="m116 43 2-25 17 16m12 1 17-19 1 30" fill="#c59166" stroke="#a97955" strokeWidth="4" strokeLinejoin="round" />
            <path d="m121 40 1-12 8 8m20 0 10-12 1 16" fill="#d88b88" />
            <ellipse cx="145" cy="59" rx="18" ry="13" fill="#f1dfc8" />
            <circle cx="135" cy="52" r="2.6" fill="#27312d" /><circle cx="153" cy="52" r="2.6" fill="#27312d" />
            <path d="m143 59 4 2-4 3-4-3Z" fill="#b87679" />
            <path d="M117 65c9 6 18 7 29 5" fill="none" stroke="#8f6045" strokeWidth="2" strokeLinecap="round" />
            <path className="cat-leg cat-leg-a" d="M51 92v14m17-14v14m34-14v14m16-16v16" fill="none" stroke="#b7825b" strokeWidth="10" strokeLinecap="round" />
            <path d="M36 61c20 8 29 7 42 1m40-10 8-3m19 6 11 4" fill="none" stroke="#f8ead4" strokeWidth="3" opacity=".8" />
          </svg>
        </div>
      </button>

      <p className="pixel-garden-caption">Choose a season, give the swing a push, and watch a cat wander through the garden.</p>
    </div>
  );
}
