import { motion } from 'framer-motion';
import { TiltCard } from './ITCourses.jsx';

const courses = [
  ['Language Courses', 'Confidence-first communication training for interviews, classrooms, and workplaces.', '🗣️', 'language'],
  ['Skilled Trade Courses', 'Practical skills for job-oriented growth with disciplined hands-on learning.', '🛠️', 'trade'],
  ['Computer Training', 'Custom learning tracks for school students, graduates, professionals, and business users.', '🖥️', 'monitor'],
];

export default function SkillCourses() {
  return (
    <section className="section-band skill-section">
      <div className="section-shell skill-layout">
        <motion.div
          className="skill-copy"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <p className="eyebrow">Skill development</p>
          <h2 className="section-title">Programs that turn effort into employable confidence.</h2>
          <p>
            Satyam Academy supports learners beyond certificates with communication polish,
            practical confidence, and course paths that match real career movement.
          </p>
        </motion.div>
        <motion.div
          className="skill-cards"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {courses.map(([title, description, icon, effect]) => (
            <TiltCard key={title} title={title} description={description} icon={icon} effect={effect} accent="violet" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
