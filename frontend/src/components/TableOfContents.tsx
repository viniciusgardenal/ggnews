'use client';

import { useEffect, useState } from 'react';
import { List, ChevronDown } from 'lucide-react';
import { TocHeading } from '@/lib/sanitize';

interface TableOfContentsProps {
  headings: TocHeading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (headings.length < 2) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Índice rápido da matéria"
      className="my-7 rounded-2xl border border-line bg-surface p-4 sm:p-5"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-ink">
          <List className="h-4 w-4 text-brand" />
          <span>Índice Rápido ({headings.length} tópicos)</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ol className="mt-3.5 space-y-1.5 border-t border-line pt-3.5 text-sm">
          {headings.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <li
                key={item.id}
                className={item.level === 3 ? 'pl-4' : undefined}
              >
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`flex items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors ${
                    isActive
                      ? 'bg-brand/10 text-brand-text font-semibold'
                      : 'text-ink-secondary hover:bg-surface-elevated hover:text-ink'
                  }`}
                >
                  <span className="font-mono text-xs text-ink-muted shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="leading-snug">{item.text}</span>
                </a>
              </li>
            );
          })}
        </ol>
      )}
    </nav>
  );
}
