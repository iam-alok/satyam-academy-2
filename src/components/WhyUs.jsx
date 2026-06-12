import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { DotField } from '../three/ParticleBackground.jsx';

gsap.registerPlugin(ScrollTrigger);

const features = [
  ['Government Recognised', 'Trusted training pathways with certificate-focused academic structure.', '✅'],
  ['Modern Lab', 'Updated computer systems and practice-first sessions for hands-on fluency.', '🧪'],
  ['Expert Faculty', 'Patient mentors who simplify concepts and keep students accountable.', '👨‍🏫'],
  ['Certified Courses', 'Clear completion milestones that support career and education goals.', '🏅'],
  ['Placement Help', 'Interview readiness, guidance, and practical support for next steps.', '🚀'],
  ['Online + Offline', 'Flexible learning access for students with different schedules.', '🌐'],
];

export default function WhyUs() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.feature-box', {
        opacity: 0,
        y: 46,
        scale: 0.96,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" className="section-band why-section" ref={ref}>
      <div className="why-dots" aria-hidden="true">
        <DotField />
      </div>
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Why choose us</p>
          <h2 className="section-title">A sharper institute experience from the first class.</h2>
        </div>
        <div className="feature-grid">
          {features.map(([title, description, icon]) => (
            <article className="glass-panel feature-box" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
