import useNepalTime from "../hooks/useNepalTime.js";

export default function NepalClock() {
  const now = useNepalTime();
  return <span title="Asia/Kathmandu, UTC+5:45">{now ? `It is ${now.time} here` : "UTC+5:45"}</span>;
}
