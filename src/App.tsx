import { ThemeProvider } from './context/ThemeContext';
import { ScrollProvider } from './context/ScrollContext';
import LoadingScreen from './components/effects/LoadingScreen';
import ParticleBackground from './components/effects/ParticleBackground';
import CustomCursor from './components/effects/CustomCursor';
import ScrollProgress from './components/effects/ScrollProgress';
import ChatBot from './components/effects/ChatBot';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <ScrollProvider>
        <div className="relative min-h-screen bg-dark-950 text-white overflow-x-hidden">
          <LoadingScreen />
          <ParticleBackground />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Services />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <ChatBot />
        </div>
      </ScrollProvider>
    </ThemeProvider>
  );
}
