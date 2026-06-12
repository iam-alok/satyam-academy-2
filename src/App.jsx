import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import ITCourses from './components/ITCourses.jsx';
import GovtCourses from './components/GovtCourses.jsx';
import SkillCourses from './components/SkillCourses.jsx';
import WhyUs from './components/WhyUs.jsx';
import Stats from './components/Stats.jsx';
import Testimonials from './components/Testimonials.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.16,
      smoothWheel: true,
      wheelMultiplier: 0.85,
    });

    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const glow = document.querySelector('.cursor-glow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return undefined;

    const move = (event) => {
      glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    const magnetize = (event) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      target.style.transform = `translate(${x * 0.16}px, ${y * 0.16}px)`;
    };

    const resetMagnet = (event) => {
      event.currentTarget.style.transform = 'translate(0, 0)';
      window.dispatchEvent(new CustomEvent('ui-sound-intent', { detail: { type: 'soft-release' } }));
    };

    window.addEventListener('pointermove', move);
    const buttons = document.querySelectorAll('.magnetic-btn');
    buttons.forEach((button) => {
      button.addEventListener('pointermove', magnetize);
      button.addEventListener('pointerleave', resetMagnet);
    });

    return () => {
      window.removeEventListener('pointermove', move);
      buttons.forEach((button) => {
        button.removeEventListener('pointermove', magnetize);
        button.removeEventListener('pointerleave', resetMagnet);
      });
    };
  }, [loading]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const colors = ['#00d4ff', '#7c3aed', '#ff4fd8', '#7ff0ff'];
    let lastParticleAt = 0;

    const paintTrail = (event) => {
      const button = event.target.closest?.('.paint-trail-btn');
      if (!button) return;

      const now = performance.now();
      if (now - lastParticleAt < 18) return;
      lastParticleAt = now;

      const rect = button.getBoundingClientRect();
      const particle = document.createElement('span');
      const size = 5 + Math.random() * 8;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const driftX = `${(Math.random() - 0.5) * 34}px`;
      const driftY = `${(Math.random() - 0.5) * 26}px`;

      particle.className = 'paint-particle';
      particle.style.left = `${event.clientX - rect.left}px`;
      particle.style.top = `${event.clientY - rect.top}px`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = color;
      particle.style.boxShadow = `0 0 ${size * 2.4}px ${color}`;
      particle.style.setProperty('--drift-x', driftX);
      particle.style.setProperty('--drift-y', driftY);

      button.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });

      const particles = button.querySelectorAll('.paint-particle');
      if (particles.length > 34) particles[0].remove();
    };

    document.addEventListener('pointermove', paintTrail);
    return () => document.removeEventListener('pointermove', paintTrail);
  }, []);

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
          >
            <motion.div
              className="loader-mark"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              Satyam
              <span>Academy</span>
            </motion.div>
            <div className="loader-line" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.7 }}
      >
        <Navbar />
        <Hero />
        <Marquee />
        <About />
        <ITCourses />
        <GovtCourses />
        <SkillCourses />
        <WhyUs />
        <Stats />
        <Testimonials />
        <Gallery />
        <Contact />
        <Footer />
      </motion.main>

      <Toaster
        position="top-right"
        toastOptions={{
          className: 'toast-glass',
          duration: 3200,
        }}
      />
    </>
  );
}
