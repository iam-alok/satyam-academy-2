import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 48,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: options.start || 'top 82%',
        },
        ...options.animation,
      });
    }, ref);

    return () => ctx.revert();
  }, [options.start, options.animation]);

  return ref;
}
