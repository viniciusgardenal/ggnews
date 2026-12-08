'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PRIMARY_NAV_ITEMS, PLATFORM_NAV_ITEMS } from '@/styles/design-tokens';

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className="hidden lg:flex items-center gap-1"
    >
      {PRIMARY_NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.slug}
            href={item.href}
            className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'text-ink font-semibold bg-surface-elevated'
                : 'text-ink-secondary hover:text-ink hover:bg-surface-elevated/60'
            }`}
          >
            {item.label}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-brand"
              />
            )}
          </Link>
        );
      })}

      <span
        aria-hidden="true"
        className="mx-2 h-4 w-[1px] bg-line hidden xl:inline-block"
      />

      <div className="hidden xl:flex items-center gap-0.5">
        {PLATFORM_NAV_ITEMS.map((plat) => {
          const isActive =
            pathname === plat.href || pathname.startsWith(`${plat.href}/`);
          return (
            <Link
              key={plat.slug}
              href={plat.href}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                isActive
                  ? 'text-brand-text bg-brand/10 font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {plat.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
