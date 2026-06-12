import { useInView } from 'react-intersection-observer';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import AnimatedCount from './AnimatedCount.jsx';

const stats = [
  [5000, '+', 'Students Enrolled'],
  [20, '+', 'Career Courses'],
  [10, '+', 'Years Excellence'],
  [95, '%', 'Success Rate'],
];

export default function About() {
  const sectionRef = useScrollAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });

  return (
    <section id="about" className="about section-band parallax-band" ref={sectionRef}>
      <div className="section-shell about-grid">
        <div className="glass-panel about-card">
          <p className="eyebrow">About the institute</p>
          <h2 className="section-title">Built for students who want modern skills and exam-ready confidence.</h2>
          <p>
            Satyam Academy blends computer education, IT training, government exam coaching, and
            practical skill development into one focused learning experience. Students get structured
            guidance, hands-on lab time, clear doubt support, and career-minded mentoring.
          </p>
          <p>
            From first-time learners to competitive exam aspirants, the academy is designed to make
            professional learning feel sharp, current, and deeply achievable.
          </p>
        </div>

        <div className="stat-grid" ref={ref}>
          {stats.map(([value, suffix, label]) => (
            <div className="glass-panel stat-box" key={label}>
              <strong>
                <AnimatedCount end={value} active={inView} duration={2400} />
                {suffix}
              </strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
