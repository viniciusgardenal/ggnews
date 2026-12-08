'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { BRAND } from '@/styles/design-tokens';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem(BRAND.themeStorageKey) as
      | 'light'
      | 'dark'
      | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);

    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem(BRAND.themeStorageKey, nextTheme);

    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-10 w-10 rounded-xl bg-surface border border-line"
      />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface hover:bg-surface-elevated border border-line hover:border-line-strong text-ink-secondary hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      aria-label={
        theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
      }
      title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
    >
      {theme === 'dark' ? (
        <Sun className="h-[18px] w-[18px] text-amber-400 transition-transform duration-200 hover:rotate-12" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-ink-secondary transition-transform duration-200 hover:-rotate-12" />
      )}
    </button>
  );
}
