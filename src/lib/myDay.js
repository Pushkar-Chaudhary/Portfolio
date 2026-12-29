export const MINUTE = 60_000;
export const NEPAL_OFFSET = (5 * 60 + 45) * MINUTE; // Nepal keeps UTC+5:45 all year

/** Pushkar's usual day, by the hour it starts in Nepal. */
const DAY = [
  { from: 0, id: "asleep", line: "asleep until 5", screen: "asleep until 5" },
  { from: 5, id: "up", line: "up, and off to college at 6", screen: "off to college at 6" },
  { from: 6, id: "college", line: "at college until 11", screen: "at college, back after 11" },
  { from: 11, id: "desk", line: "probably studying or working", screen: "type something" },
  { from: 22, id: "asleep", line: "asleep until 5", screen: "asleep until 5" },
];

export function nepalNow() {
  const now = new Date(Date.now() + NEPAL_OFFSET);
  const hours = now.getUTCHours();
  return {
    year: now.getUTCFullYear(),
    time: `${hours % 12 || 12}:${String(now.getUTCMinutes()).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`,
    doing: DAY.findLast((part) => hours >= part.from),
  };
}
