import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { countVisit } from "./lib/visit.js";
import { resolveRoute } from "./routes.js";
import { initClickSound } from "./lib/clickSound.js";
import "./styles/base.css";
import "./styles/pages.css";

initClickSound();

const root = document.getElementById("root");
const route = resolveRoute(window.location.pathname);

route.load().then(({ default: View }) => {
  const app = <StrictMode><App route={route} View={View} /></StrictMode>;
  if (root.childElementCount) {
    hydrateRoot(root, app);
  } else {
    // Only in development: built pages arrive as finished HTML.
    document.title = route.title;
    createRoot(root).render(app);
  }
});

countVisit();
