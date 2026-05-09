import { useEffect, useRef } from 'react';

/**
 * Returns a ref. Once the element enters the viewport the
 * 'revealed' class is added (and the observer disconnects so
 * the animation only fires once).
 *
 * Usage:
 *   const ref = useScrollReveal();
 *   <section ref={ref} className="reveal"> ... </section>
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px', ...options },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
