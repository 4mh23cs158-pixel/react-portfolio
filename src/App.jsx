import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickySocials from './components/StickySocials';

function App() {
  return (
    <div className="bg-[var(--bg-dark)] text-[var(--text-main)] min-h-screen">
      <Navbar />
      <StickySocials />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
