'use client';

import { useEffect, useState } from 'react';

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const target = document.getElementById('article-reading-body');
      if (target) {
        const rect = target.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const startOffset = 120;
        const total = rect.height - viewportH * 0.45;
        const scrolled = startOffset - rect.top;

        if (total <= 0) {
          setProgress(scrolled > 0 ? 100 : 0);
          return;
        }
        const pct = Math.max(0, Math.min(100, (scrolled / total) * 100));
        setProgress(pct);
        return;
      }

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(
          Math.max(0, Math.min(100, (window.scrollY / docHeight) * 100))
        );
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-brand transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
