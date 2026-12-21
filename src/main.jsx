import "./style.css";
import { createRoot } from "react-dom/client";
import { useLayoutEffect, useState } from "react";
import { Route } from "./routing";
import { Nav } from "./components/ui/nav";
import { MotionProvider } from "./components/ui/motion-provider";
import Home from "./Home";
import { Subpage } from "./sections";
import d from "./portfolio.json";
function App() {
  const [hash, set] = useState(location.hash);
  const path = hash.startsWith("#/") ? hash.slice(1) : "/";
  useLayoutEffect(() => {
    const change = () => set(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useLayoutEffect(() => {
    const title =
      d.projects.find((x) => path === "/projects/" + x.slug)?.title ||
      path.slice(1);
    document.title =
      (title ? title[0].toUpperCase() + title.slice(1) + " · " : "") +
      "Rasadhi Sanchala · Full-Stack Developer";
    if (!hash || hash.startsWith("#/"))
      window.scrollTo({ top: 0, behavior: "instant" });
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <MotionProvider>
      <Route.Provider value={path}>
        <Nav />
        {path === "/" ? <Home /> : <Subpage key={path} path={path} />}
      </Route.Provider>
    </MotionProvider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
