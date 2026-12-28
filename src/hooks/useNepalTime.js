import { useEffect, useState } from "react";

const MINUTE = 60_000;
const OFFSET = (5 * 60 + 45) * MINUTE; // Nepal keeps UTC+5:45 all year

function nepalTime() {
  const now = new Date(Date.now() + OFFSET);
  const hours = now.getUTCHours();
  return `${hours % 12 || 12}:${String(now.getUTCMinutes()).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

/** The time in Nepal. Empty until the page is live, so the HTML never lies. */
export default function useNepalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setTime(nepalTime());
      timer = window.setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  return time;
}
