import { useEffect } from 'react';

// Scrolls to top on mount (unless an anchor hash is present) and animates
// elements with the .reveal class as they enter the viewport.
export default function useReveal() {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
