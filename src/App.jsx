import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  return (
    <div className="relative min-h-screen bg-[#050816] overflow-hidden text-white">

      <ParticlesBackground />

      <Navbar />

      <main className="relative z-10">

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Contact />

      </main>

    </div>
  );
}

export default App;