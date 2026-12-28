import EnvelopeDemo from "./EnvelopeDemo.jsx";
import FallbackDemo from "./FallbackDemo.jsx";

export const demos = {
  envelope: {
    title: "Lock a message the server cannot open",
    text: "This is how Aafno Kura sends a private message. The keys are made in your browser and nothing you type here is sent anywhere.",
    project: { name: "Aafno Kura", path: "/projects/aafno-kura" },
    Component: EnvelopeDemo,
  },
  fallback: {
    title: "Break the AI and watch it recover",
    text: "Career Sathi’s fallback logic, running as a simulation. No model is really called, and the waits are shown at three times their real speed.",
    project: { name: "Career Sathi", path: "/projects/career-sathi" },
    Component: FallbackDemo,
  },
};
