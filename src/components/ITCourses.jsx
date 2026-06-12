import { motion } from 'framer-motion';

export const allCourses = [
  'Basic Computers',
  'DCA',
  'PGDCA',
  'Computer Science',
  'C++',
  'Java',
  'Tally GST',
  'PG Diploma in HRM',
  'Certificate Courses',
  'Railway (RRB)',
  'SSC',
  'UPSC',
  'MPSC',
  'Vyapam',
  'Language Courses',
  'Skilled Trade Courses',
  'Computer Training',
];

const courses = [
  ['Basic Computers', 'Keyboard confidence, Windows, internet, office tools, and daily digital skills.', '⌨️', 'keyboard'],
  ['DCA', 'A complete diploma path for office productivity, databases, basics, and employability.', '📜', 'diploma'],
  ['PGDCA', 'Advanced computer applications for graduates who want a stronger professional edge.', '🎓', 'cap'],
  ['Computer Science', 'Programming concepts, logic building, binary foundations, and modern computing basics.', '💻', 'binary'],
  ['C++', 'Object-oriented programming, syntax mastery, problem solving, and practical coding drills.', '<cpp/>', 'cpp'],
  ['Java', 'Core Java, OOP, app logic, patterns, and practical project-oriented learning.', '☕', 'java'],
  ['Tally GST', 'Accounting entries, GST workflows, invoicing, reports, and business-ready practice.', '₹', 'money'],
  ['PG Diploma in HRM', 'Recruitment, HR operations, workplace communication, and people-management basics.', '👥', 'people'],
  ['Certificate Courses', 'Short, focused credentials for practical upskilling and quick career progress.', '🏅', 'certificate'],
];

export default function ITCourses() {
  return (
    <section id="courses" className="section-band courses-section it-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">IT and computer programs</p>
          <h2 className="section-title">Digital skills with real classroom energy.</h2>
        </div>
        <motion.div
          className="course-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {courses.map(([title, description, icon, effect]) => (
            <TiltCard key={title} title={title} description={description} icon={icon} effect={effect} accent="blue" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function TiltCard({ title, description, icon, effect, accent = 'blue' }) {
  const handleMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 13;
    const rotateX = ((y / rect.height) - 0.5) * -13;
    card.style.setProperty('--rx', `${rotateX}deg`);
    card.style.setProperty('--ry', `${rotateY}deg`);
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
  };

  const reset = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <motion.article
      className={`glass-panel tilt-card tilt-card--${accent} effect-${effect}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      variants={{
        hidden: { opacity: 0, y: 34 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
      }}
    >
      <div className="tilt-shine" />
      <div className="course-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href="#contact" className="magnetic-btn mini-btn paint-trail-btn">
        <span className="btn-content">Enroll Now</span>
      </a>
      <span className="hover-stage" aria-hidden="true" />
    </motion.article>
  );
}
