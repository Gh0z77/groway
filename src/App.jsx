import { useEffect } from 'react';
import { About, Contact, Features, Footer, Gallery, Hero, How, Nav, Stats } from './sections.jsx';
import Configurator from './Configurator.jsx';

export default function App() {
  // fade blocks in as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Features />
        <Gallery />
        <How />
        <Configurator />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
