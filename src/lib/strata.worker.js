import createStrata from "./strata.js";

let ready;

self.onmessage = async ({ data: [method, value] }) => {
  if (method === "start") {
    ready = createStrata({ ...value, onMarks: (points) => self.postMessage(["marks", points]), onPick: (index) => self.postMessage(["pick", index]) });
    ready.then(() => self.postMessage(["ready"]), () => self.postMessage(["failed"]));
    return;
  }
  const strata = await ready.catch(() => null);
  strata?.[method](value);
};
