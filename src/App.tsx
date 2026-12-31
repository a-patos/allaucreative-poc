import React from "react";
import "./global.css";
import AllauHeader from "./components/allau-header/allau-header";
import AllauFooter from "./components/allau-footer/allau-footer";
import { matchRoute } from "./routes";
import { normalizeRoute } from "./shared/paths";

export interface AppProps {
  routePath?: string;
}

export const App: React.FC<AppProps> = ({ routePath }) => {
  const normalized = normalizeRoute(
    routePath ?? (typeof window !== "undefined" ? window.location.pathname : "/")
  );
  const route = matchRoute(normalized);

  return (
    <>
      <AllauHeader currentPath={route.path} />
      <main>{route.render()}</main>
      <AllauFooter />
    </>
  );
};

export default App;
