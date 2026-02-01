import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import CastShowcase from './components/CastShowcase';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollToCast = () => {
    const element = document.getElementById('cast-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      <div className="grain" />
      <Hero onMeetCharacters={scrollToCast} />
      <CastShowcase />
    </main>
  );
}

export default App;
