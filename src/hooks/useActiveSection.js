import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (visibleMap.size === 0) {
          if (window.scrollY < 160) setActiveId('');
          return;
        }

        let bestId = '';
        let bestRatio = -1;
        visibleMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const onScroll = () => {
      if (window.scrollY < 160) setActiveId('');
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds, enabled]);

  return enabled ? activeId : 'work';
}
