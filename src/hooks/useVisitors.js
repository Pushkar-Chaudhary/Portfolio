import { useEffect, useState } from "react";
import { visitorId } from "../lib/visit.js";

const EVERY = 20_000;

/**
 * Live visitor figures, asked for only while `ref` is on screen in a tab
 * that is open. The status is "loading", "live", "failed" or "off" (not set up).
 */
export default function useVisitors(ref) {
  const [result, setResult] = useState({ status: "loading", data: null });

  useEffect(() => {
    let timer;
    let onScreen = false;
    let asking = false;
    let off = false;
    let last = 0;
    const abort = new AbortController();

    const plan = () => {
      window.clearTimeout(timer);
      if (off || asking || !onScreen || document.hidden) return;
      timer = window.setTimeout(ask, Math.max(0, last + EVERY - Date.now()));
    };
    const ask = async () => {
      asking = true;
      try {
        const response = await fetch("/api/visitors", { headers: { "X-Visitor": visitorId() }, signal: abort.signal });
        const body = await response.json();
        off = body.code === "not_ready";
        if (off) setResult({ status: "off", data: null });
        else if (!response.ok) throw new Error(body.error);
        else setResult({ status: "live", data: body });
      } catch {
        if (abort.signal.aborted) return;
        setResult((before) => ({ ...before, status: "failed" }));
      }
      asking = false;
      last = Date.now();
      plan();
    };

    const sight = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      plan();
    });
    sight.observe(ref.current);
    document.addEventListener("visibilitychange", plan);
    return () => {
      abort.abort();
      window.clearTimeout(timer);
      sight.disconnect();
      document.removeEventListener("visibilitychange", plan);
    };
  }, [ref]);

  return result;
}
