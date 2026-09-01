import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Certificates from '@/components/Certificates';
import CareerGoal from '@/components/CareerGoal';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useScrollReveal, useActiveSection } from '@/hooks/useScrollReveal';
import { navLinks } from '@/data/content';

function App() {
  useScrollReveal();
  useActiveSection(navLinks.map((l) => l.id));

  return (
    <div className="min-h-screen bg-[#060a14] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <CareerGoal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
