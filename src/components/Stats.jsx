import { useInView } from 'react-intersection-observer';
import AnimatedCount from './AnimatedCount.jsx';

const stats = [
  [5000, '+', 'Learners Trained'],
  [95, '%', 'Result Focus'],
  [20, '+', 'Programs'],
  [10, '+', 'Years of Excellence'],
];

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });

  return (
    <section className="stats-ribbon" ref={ref}>
      <div className="stats-overlay" />
      <div className="section-shell stats-grid">
        {stats.map(([value, suffix, label]) => (
          <div className="stat-large" key={label}>
            <strong>
              <AnimatedCount end={value} active={inView} duration={2600} />
              {suffix}
            </strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
