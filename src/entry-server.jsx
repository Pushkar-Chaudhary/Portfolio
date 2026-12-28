import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { headFor, resolveRoute, routePaths, unlistedPaths } from "./routes.js";

export { routePaths, unlistedPaths };

export async function render(path) {
  const route = resolveRoute(path);
  const { default: View } = await route.load();
  return {
    head: headFor(route),
    html: renderToString(<StrictMode><App route={route} View={View} /></StrictMode>),
  };
}
