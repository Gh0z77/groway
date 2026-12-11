import { AppControl, Contact, Equipment, Footer, Hero, Nav, Steps } from './sections.jsx';
import Configurator from './Configurator.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Steps />
        <Equipment />
        <AppControl />
        <Configurator />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
