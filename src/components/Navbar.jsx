import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { AnimatePresence, motion } from 'framer-motion';

const navItems = [
  ['home', 'Home'],
  ['about', 'About'],
  ['courses', 'Courses'],
  ['why-us', 'Why Us'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkProps = {
    smooth: true,
    duration: 650,
    offset: -82,
    onClick: () => setOpen(false),
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Link to="home" smooth duration={650} className="nav-logo" aria-label="Satyam Academy home">
        Satyam <span>Academy</span>
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map(([target, label]) => (
          <Link key={target} to={target} {...linkProps}>
            {label}
          </Link>
        ))}
      </nav>

      <Link to="contact" {...linkProps} className="magnetic-btn nav-cta paint-trail-btn">
        <span className="btn-content">Enroll Now</span>
      </Link>

      <button
        className={`nav-toggle ${open ? 'is-open' : ''}`}
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {navItems.map(([target, label]) => (
              <Link key={target} to={target} {...linkProps}>
                {label}
              </Link>
            ))}
            <Link to="contact" {...linkProps} className="nav-cta mobile-cta paint-trail-btn">
              <span className="btn-content">Enroll Now</span>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
