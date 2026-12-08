import Link from 'next/link';
import { api } from '@/lib/api';
import HeaderActions from '@/components/HeaderActions';
import NavLinks from '@/components/NavLinks';
import { BRAND } from '@/styles/design-tokens';

export default async function Header() {
  let categories: any[] = [];
  let settings: any = { site_name: BRAND.name, logo_url: null };

  try {
    const [fetchedCategories, fetchedSettings] = await Promise.all([
      api.getCategories().catch(() => []),
      api.getSettings().catch(() => ({ site_name: BRAND.name })),
    ]);
    categories = fetchedCategories;
    settings = fetchedSettings;
  } catch {
    // Graceful offline / build fallback
  }

  if (!categories || categories.length === 0) {
    categories = [
      { id: 1, name: 'Notícias', slug: 'games' },
      { id: 2, name: 'Reviews', slug: 'reviews' },
      { id: 3, name: 'Guias', slug: 'guias' },
      { id: 4, name: 'Lançamentos', slug: 'lancamentos' },
      { id: 5, name: 'Vídeos', slug: 'videos' },
      { id: 6, name: 'PlayStation', slug: 'playstation' },
      { id: 7, name: 'Xbox', slug: 'xbox' },
      { id: 8, name: 'Nintendo', slug: 'nintendo' },
      { id: 9, name: 'PC Gaming', slug: 'pc-gaming' },
    ];
  }

  const rawName = settings?.site_name;
  const siteName = rawName && rawName !== 'NEXUS' ? rawName : BRAND.name;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-canvas/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none shrink-0"
          aria-label={`${siteName} — Página inicial`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white font-display text-sm font-extrabold tracking-tight shadow-sm transition-transform duration-200 group-hover:scale-105">
            GG
          </span>
          <div className="flex items-baseline gap-1">
            <span className="font-display text-xl font-extrabold tracking-tight text-ink">
              {siteName === 'GG News' ? (
                <>
                  GG<span className="text-brand">.</span>News
                </>
              ) : (
                siteName
              )}
            </span>
          </div>
        </Link>

        {/* Center: Editorial Categories + Platforms */}
        <NavLinks />

        {/* Right: Instant Search Trigger, Theme Toggle & Mobile Drawer */}
        <HeaderActions categories={categories} siteName={siteName} />
      </div>
    </header>
  );
}
