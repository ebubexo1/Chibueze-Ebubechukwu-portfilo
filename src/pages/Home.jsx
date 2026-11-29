import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Work from '../components/Work';
import About from '../components/About';
import Stack from '../components/Stack';
import Contact from '../components/Contact';
import { registerVisit } from '../lib/api';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    registerVisit();
  }, []);

  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Stack />
      <Contact />
    </>
  );
}
