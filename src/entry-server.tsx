import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { ROUTES } from "./routes";

export function render(routePath: string): string {
  return renderToString(<App routePath={routePath} />);
}

export { ROUTES };
