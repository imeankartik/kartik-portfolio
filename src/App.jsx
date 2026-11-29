import { useEffect } from 'react';
import './styles/index.css';
import { ScrollTrigger } from './lib/gsap';
import { site } from './data/site';
import { useCopy } from './hooks/useCopy';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandStrip from './components/BrandStrip';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Toast from './components/Toast';

export default function App() {
  const [copied, copy] = useCopy();
  const copyEmail = () => copy(site.email);

  /* Trigger positions depend on font metrics */
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header onCopyEmail={copyEmail} />
      <main id="main">
        <Hero />
        
        <SelectedWork />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Contact onCopyEmail={copyEmail} />
      </main>
      <Toast show={copied}>Email copied</Toast>
    </>
  );
}
