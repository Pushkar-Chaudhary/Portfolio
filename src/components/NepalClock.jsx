import useNepalTime from "../hooks/useNepalTime.js";

export default function NepalClock() {
  const time = useNepalTime();
  return <span title="Asia/Kathmandu, UTC+5:45">{time ? `It is ${time} here` : "UTC+5:45"}</span>;
}
