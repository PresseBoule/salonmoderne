import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simule le chargement initial
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div style={{ width: '100%', margin: 0, padding: 0 }} className="bg-[#F5F1E8]">
        <Nav />
        <main style={{ width: '100%', margin: 0, padding: 0 }}>
          <Hero />
          <Services />
          <Gallery />
          <Pricing />
          <Contact />
        </main>
        <Footer />
        <Toaster position="top-center" />
      </div>
    </>
  );
}
