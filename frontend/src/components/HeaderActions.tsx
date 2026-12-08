'use client';

import { useState, useEffect } from 'react';
import { Search, Menu } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import SearchModal from '@/components/SearchModal';
import MobileNavDrawer from '@/components/MobileNavDrawer';
import { Category } from '@/lib/api';
import { BRAND } from '@/styles/design-tokens';

interface HeaderActionsProps {
  categories: Category[];
  siteName?: string;
}

export default function HeaderActions({
  categories,
  siteName = BRAND.name,
}: HeaderActionsProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div className="flex items-center gap-2">
        {/* Instant Search Trigger Bar with Keyboard Shortcut */}
        <button
          onClick={() => setSearchOpen(true)}
          type="button"
          className="group inline-flex h-10 items-center gap-2.5 rounded-xl bg-surface hover:bg-surface-elevated border border-line hover:border-line-strong px-3 sm:px-3.5 text-ink-secondary hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          aria-label="Pesquisar notícias, reviews e guias (Ctrl+K)"
        >
          <Search className="h-4 w-4 text-ink-muted group-hover:text-brand transition-colors shrink-0" />
          <span className="hidden md:inline text-xs text-ink-muted group-hover:text-ink-secondary pr-2">
            Buscar no portal...
          </span>
          <kbd className="hidden sm:inline-flex items-center rounded-md bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted border border-line">
            Ctrl K
          </kbd>
        </button>

        {/* Smooth Dark/Light Theme Switcher */}
        <ThemeToggle />

        {/* Mobile Drawer Button (44x44 ergonomic tap target on mobile) */}
        <button
          onClick={() => setDrawerOpen(true)}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface hover:bg-surface-elevated border border-line text-ink-secondary hover:text-ink lg:hidden transition-colors"
          aria-label="Abrir menu de navegação"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        siteName={siteName}
      />
      <MobileNavDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        categories={categories}
        siteName={siteName}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </>
  );
}
