import { motion } from 'framer-motion';
import { TiltCard } from './ITCourses.jsx';

const courses = [
  ['Railway (RRB)', 'Exam strategy, practice sets, reasoning, maths, and current affairs for railway careers.', '🚂', 'train'],
  ['SSC', 'Tier-wise preparation with speed-building drills, mock tests, and concept clarity.', '🏛️', 'stamp'],
  ['UPSC', 'Foundation coaching, answer-writing discipline, polity, history, geography, and awareness.', '🇮🇳', 'map'],
  ['MPSC', 'State exam preparation with structured notes, test practice, and local relevance.', '📚', 'books'],
  ['Vyapam', 'Focused exam support for state-level opportunities with practical question practice.', '📝', 'paper'],
];

export default function GovtCourses() {
  return (
    <section className="section-band courses-section govt-section">
      <div className="section-shell">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow gold-text">Government exam coaching</p>
            <h2 className="section-title">Disciplined preparation for high-stakes exams.</h2>
          </div>
          <p>
            Smart routines, repeatable test practice, and mentoring that helps students stay calm,
            consistent, and exam-ready.
          </p>
        </div>
        <motion.div
          className="course-grid govt-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {courses.map(([title, description, icon, effect]) => (
            <TiltCard key={title} title={title} description={description} icon={icon} effect={effect} accent="gold" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
