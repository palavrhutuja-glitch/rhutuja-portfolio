import { useEffect, useRef, useState } from "react";
import Hero from "./Hero.jsx";
import Projects from "./Projects.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Circolife from "./Circolife.jsx";
import JustGoFix from "./JustGoFix.jsx";
import AirExpert from "./AirExpert.jsx";
import { CASE_STUDY_IDS } from "./projects.js";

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
    if (CASE_STUDY_IDS.has(id)) {
      setStudy(id);
    } else {
      setStudy(null);
    }
  };

  if (study === "circolife") {
    return <Circolife onBack={() => setStudy(null)} onOpen={openStudy} />;
  }

  if (study === "justgofix") {
    return <JustGoFix onBack={() => setStudy(null)} onOpen={openStudy} />;
  }

  if (study === "airexpert") {
    return <AirExpert onBack={() => setStudy(null)} onOpen={openStudy} />;
  }

  return (
    <main>
      <Hero />
      <Projects onOpen={openStudy} />
      <About />
      <Contact />
    </main>
  );
}
