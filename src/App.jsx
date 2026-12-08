import { useEffect, useRef, useState } from "react";
import Hero from "./Hero.jsx";
import Projects from "./Projects.jsx";
import About from "./About.jsx";
import Circolife from "./Circolife.jsx";
import JustGoFix from "./JustGoFix.jsx";

export default function App() {
  const [study, setStudy] = useState(null);
  const returnTo = useRef(null);

  useEffect(() => {
    if (study) {
      window.scrollTo(0, 0);
      return;
    }
    const id = returnTo.current;
    if (!id) return;
    returnTo.current = null;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "center" });
    });
  }, [study]);

  const openStudy = (id) => {
    returnTo.current = id;
    setStudy(id);
  };

  if (study === "circolife") {
    return <Circolife onBack={() => setStudy(null)} />;
  }

  if (study === "justgofix") {
    return <JustGoFix onBack={() => setStudy(null)} />;
  }

  return (
    <main>
      <Hero />
      <Projects onOpen={openStudy} />
      <About />
    </main>
  );
}
