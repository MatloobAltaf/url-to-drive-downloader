import { useEffect } from 'react';

const NATIVE_SUPPORT = '(animation-timeline: view()) and (animation-range: entry)';

export default function useRevealFallback() {
  useEffect(() => {
    if (CSS.supports(NATIVE_SUPPORT)) return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    elements.forEach((element) => {
      element.classList.add('reveal-js');
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove('reveal-js', 'reveal-in'));
    };
  }, []);
}
