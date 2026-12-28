import useNepalTime from "../hooks/useNepalTime.js";
import { learning } from "../data/site.js";

function Clock() {
  const time = useNepalTime();
  const [, hours, minutes] = time.match(/^(\d+):(\d+)/) ?? [null, 10, 10];
  const minute = Number(minutes) * 6;
  const hour = (Number(hours) % 12) * 30 + minute / 12;
  return (
    <div className="card card--time">
      <p>
        <strong>{time || "UTC+5:45"}</strong>
        in Itahari, Nepal
      </p>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="38" fill="#fff" />
        {[0, 90, 180, 270].map((turn) => <path key={turn} d="M40 7v5" stroke="#10293a" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${turn} 40 40)`} />)}
        <path d="M40 40V22" stroke="#10293a" strokeWidth="4" strokeLinecap="round" transform={`rotate(${hour} 40 40)`} />
        <path d="M40 40V14" stroke="#c0492f" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${minute} 40 40)`} />
        <circle cx="40" cy="40" r="3.5" fill="#10293a" />
      </svg>
    </div>
  );
}

/** A glass of milk tea, the way it is served at any shop here. */
function Chiya() {
  return (
    <svg viewBox="0 0 160 190" fill="none" aria-hidden="true">
      <g className="steam" stroke="#fff4e9" strokeOpacity="0.75" strokeWidth="4" strokeLinecap="round">
        <path d="M62 62c-12-13 12-22 0-36s8-16 4-24" />
        <path d="M94 62c-12-13 12-22 0-36s8-16 4-24" />
      </g>
      <path d="M34 76h92l-11 104a10 10 0 0 1-10 9H55a10 10 0 0 1-10-9L34 76Z" fill="#fff" fillOpacity="0.28" />
      <path d="M37 94h86l-9 84a7 7 0 0 1-7 6H53a7 7 0 0 1-7-6L37 94Z" fill="#d99a5b" />
      <path d="M37 94h86l-1 10c-8 6-15-2-23 2s-14 4-21 0-13 3-20 0-13 3-20-2l-1-10Z" fill="#f0c794" />
      <path d="M56 112l5 64M80 112v64M104 112l-5 64" stroke="#fff" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Tape() {
  const reel = (x) => (
    <g className="reel">
      <circle cx={x} cy="51" r="13" fill="#f4f1ea" />
      {[0, 60, 120, 180, 240, 300].map((turn) => <path key={turn} d={`M${x} 39v5`} stroke="#24221d" strokeWidth="3.5" transform={`rotate(${turn} ${x} 51)`} />)}
    </g>
  );
  return (
    <svg viewBox="0 0 180 108" aria-hidden="true">
      <rect width="180" height="108" rx="8" fill="#24221d" />
      <rect x="12" y="10" width="156" height="68" rx="4" fill="#e2603f" />
      <path d="M12 17h156M12 23h156" stroke="#f5cd58" strokeWidth="3" />
      <rect x="38" y="33" width="104" height="36" rx="18" fill="#24221d" />
      {reel(58)}
      {reel(122)}
      <path d="M40 108l7-20h86l7 20Z" fill="#45423a" />
    </svg>
  );
}

function Hills() {
  return (
    <svg viewBox="0 0 220 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="sun" cx="158" cy="42" r="22" fill="#f5b04c" />
      <path d="M0 84l38-40 22 20 34-46 34 42 24-22 68 62v30H0Z" fill="#dfe9f3" />
      <path d="M94 18l34 42-14 6-12-10-12 14-16-8-14 2Z" fill="#fff" />
      <path d="M0 98c40-22 74-20 112-4s72 4 108-8v44H0Z" fill="#4f8a68" />
      <path d="M0 114c50-14 92-6 130 0s62 0 90-6v22H0Z" fill="#2f6a4c" />
    </svg>
  );
}

/** Small true things about Pushkar, each with its own colour. */
export default function Cards() {
  return (
    <div className="cards">
      <div>
        <Clock />
        <a className="card card--chiya" href="/projects/getmechiya">
          <h3 className="hand">A glass of chiya became GetMeChiya</h3>
          <Chiya />
        </a>
      </div>
      <div>
        <a className="card card--role" href="/about">
          <h3>Full-stack developer and BCA student</h3>
          <p className="card-foot card-go">About me</p>
        </a>
        <a className="card card--tape" href="https://open.spotify.com/track/3nqqDo8CcCLke3ZoTgiOKf" target="_blank" rel="noreferrer">
          <p>On repeat</p>
          <h3>The Man Who Can’t Be Moved</h3>
          <Tape />
        </a>
        <a className="card card--hello" href="/contact">
          <h3 className="hand">Namaste! Come in, say hello.</h3>
          <p className="card-foot card-go">Write to me</p>
        </a>
      </div>
      <div>
        <div className="card card--learn">
          <h3>Learning now</h3>
          <ul>{learning.map((item) => <li key={item.name}>{item.name}</li>)}</ul>
        </div>
        <a className="card card--hills" href="/services">
          <h3>Building for shops, schools and people around Sunsari</h3>
          <p className="card-go">What I can build</p>
          <Hills />
        </a>
      </div>
    </div>
  );
}
