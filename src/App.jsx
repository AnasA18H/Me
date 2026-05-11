import StarCanvas from './components/StarCanvas';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <>
      <Cursor />
      <StarCanvas />
      <Nav />
      <main>
        <Hero />
        <Expertise />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
