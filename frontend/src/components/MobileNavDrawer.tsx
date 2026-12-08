'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Search, ChevronRight } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { Category } from '@/lib/api';
import {
  BRAND,
  PRIMARY_NAV_ITEMS,
  PLATFORM_NAV_ITEMS,
} from '@/styles/design-tokens';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  siteName?: string;
  onOpenSearch: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  siteName = BRAND.name,
  onOpenSearch,
}: MobileNavDrawerProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Mobile-First Ergonomic Drawer */}
      <div className="fixed inset-y-0 right-0 z-10 flex w-full max-w-sm flex-col justify-between border-l border-line bg-canvas p-5 shadow-2xl">
        <div className="space-y-6 overflow-y-auto pr-1">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white font-display text-xs font-extrabold">
                GG
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                {siteName === 'GG News' ? (
                  <>
                    GG<span className="text-brand">.</span>News
                  </>
                ) : (
                  siteName
                )}
              </span>
            </Link>

            <button
              onClick={onClose}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary hover:text-ink"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Thumb-friendly Search Button */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex min-h-[46px] w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-secondary hover:border-brand/50 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-brand" />
              <span>Buscar jogos, reviews, guias...</span>
            </span>
          </button>

          {/* Editorial Sections */}
          <div>
            <span className="mb-2 block px-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Editorias
            </span>
            <nav className="space-y-1">
              <Link
                href="/"
                onClick={onClose}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  pathname === '/'
                    ? 'bg-brand/12 text-brand-text'
                    : 'text-ink hover:bg-surface'
                }`}
              >
                <span>Início</span>
                <ChevronRight className="h-4 w-4 text-ink-muted" />
              </Link>
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    onClick={onClose}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-brand/12 text-brand-text'
                        : 'text-ink hover:bg-surface'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-ink-muted" />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Platforms 2x2 Grid */}
          <div>
            <span className="mb-2.5 block px-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Plataformas
            </span>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORM_NAV_ITEMS.map((plat) => {
                const active =
                  pathname === plat.href ||
                  pathname.startsWith(`${plat.href}/`);
                return (
                  <Link
                    key={plat.slug}
                    href={plat.href}
                    onClick={onClose}
                    className={`flex min-h-[44px] items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-brand/40 bg-brand/10 text-brand-text'
                        : 'border-line bg-surface text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {plat.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Ergonomic Theme Bar */}
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="text-xs font-medium text-ink-secondary">
            Aparência do portal
          </span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
