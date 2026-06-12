import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { TypeAnimation } from 'react-type-animation';
import ParticleBackground from '../three/ParticleBackground.jsx';

const words = ['Computer Courses', 1300, 'Railway Exam Prep', 1300, 'UPSC Coaching', 1300, 'IT Training', 1300, 'Skill Development', 1300];

export default function Hero() {
  return (
    <section id="home" className="hero section-full">
      <div className="hero-canvas" aria-hidden="true">
        <ParticleBackground />
      </div>
      <div className="nebula-layer" aria-hidden="true" />
      <motion.div
        className="hero-content"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
        }}
      >
        <motion.p className="eyebrow" variants={fadeUp}>
          Computer Education. Coaching. Career Momentum.
        </motion.p>
        <motion.h1 className="hero-title" variants={fadeUp}>
          Satyam Academy
        </motion.h1>
        <motion.div className="typing-line" variants={fadeUp}>
          Premium training for{' '}
          <TypeAnimation sequence={words} wrapper="span" speed={42} repeat={Infinity} />
        </motion.div>
        <motion.p className="hero-copy" variants={fadeUp}>
          An ultra-modern learning campus for computer courses, government exam preparation,
          certified skill programs, and confident career growth.
        </motion.p>
        <motion.div className="hero-actions" variants={fadeUp}>
          <Link to="courses" smooth duration={700} offset={-70} className="magnetic-btn btn btn-primary">
            Explore Courses
          </Link>
          <Link to="contact" smooth duration={800} offset={-80} className="magnetic-btn btn btn-ghost paint-trail-btn">
            <span className="btn-content">Enroll Now</span>
          </Link>
        </motion.div>
      </motion.div>
      <Link to="about" smooth duration={850} offset={-80} className="scroll-indicator" aria-label="Scroll to about">
        <span />
      </Link>
    </section>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
