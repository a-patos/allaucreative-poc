import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import { normalizeRoute } from "./shared/paths";

const container = document.getElementById("root")!;
const current = normalizeRoute(window.location.pathname);

if (container.innerHTML.trim() && !container.innerHTML.includes("<!--app-html-->")) {
  hydrateRoot(container, <App routePath={current} />);
} else {
  createRoot(container).render(<App routePath={current} />);
}
