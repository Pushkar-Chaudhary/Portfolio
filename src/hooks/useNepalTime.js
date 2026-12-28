import { useEffect, useState } from "react";
import { MINUTE, nepalNow } from "../lib/myDay.js";

/**
 * The time in Nepal and what Pushkar is likely doing. Null until the page is
 * live, so the finished HTML never lies.
 */
export default function useNepalTime() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      window.clearTimeout(timer);
      setNow(nepalNow());
      timer = window.setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50);
    };
    const onShow = () => !document.hidden && tick(); // a sleeping laptop stops timers
    tick();
    document.addEventListener("visibilitychange", onShow);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);
  return now;
}
