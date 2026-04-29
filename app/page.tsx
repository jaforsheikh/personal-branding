import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Skills from "./components/Skills";
import Qualification from "./components/Qualification";
import Projects from "./components/Projects";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Skills/>
      <Qualification />
      <Projects />
    </main>
  );
}