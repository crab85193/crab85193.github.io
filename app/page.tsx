import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import ReadingProgress from "./components/ReadingProgress";

export default function Home() {
  return (
    <main id="top">
      <a className="skip" href="#about">
        本文へ移動
      </a>
      <Hero />
      <ReadingProgress />
      <div className="folio">
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </div>
    </main>
  );
}
