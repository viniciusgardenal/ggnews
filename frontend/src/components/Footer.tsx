import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import { api } from '@/lib/api';
import {
  BRAND,
  PRIMARY_NAV_ITEMS,
  PLATFORM_NAV_ITEMS,
} from '@/styles/design-tokens';

export default async function Footer() {
  let settings: any = {
    site_name: BRAND.name,
    site_description: BRAND.description,
    footer_links: [],
  };

  try {
    settings = await api.getSettings().catch(() => settings);
  } catch {
    // Graceful offline fallback
  }

  const currentYear = new Date().getFullYear();
  const rawName = settings?.site_name;
  const siteName = rawName && rawName !== 'NEXUS' ? rawName : BRAND.name;
  const siteDesc =
    settings?.site_description && !settings.site_description.includes('NEXUS')
      ? settings.site_description
      : BRAND.description;

  const defaultFooterLinks = [
    { title: 'Sobre Nós', url: '/sobre' },
    { title: 'Contato', url: '/contato' },
    { title: 'Anuncie Conosco', url: '/anuncie' },
    { title: 'Política de Privacidade', url: '/politica-de-privacidade' },
    { title: 'Termos de Uso', url: '/termos' },
  ];

  const institutionalLinks =
    settings?.footer_links && settings.footer_links.length > 0
      ? settings.footer_links
      : defaultFooterLinks;

  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-line">
          {/* Col 1-4: Brand & Editorial Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white font-display text-sm font-extrabold">
                GG
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-ink">
                {siteName === 'GG News' ? (
                  <>
                    GG<span className="text-brand">.</span>News
                  </>
                ) : (
                  siteName
                )}
              </span>
            </Link>

            <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
              {siteDesc}
            </p>
          </div>

          {/* Col 5-6: Editorias */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
              Editorias
            </h3>
            <ul className="space-y-2 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="text-ink-secondary hover:text-brand-text transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 7-8: Plataformas & Institucional */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
              Institucional
            </h3>
            <ul className="space-y-2 text-sm">
              {institutionalLinks.map((link: any, idx: number) => (
                <li key={idx}>
                  <Link
                    href={link.url}
                    className="text-ink-secondary hover:text-brand-text transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 9-12: Newsletter Editorial */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" />
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
                Resumo Editorial Semanal
              </h3>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Receba toda sexta-feira as principais análises, notas da semana e
              calendário de lançamentos direto no seu e-mail.
            </p>
            <form
              action="/contato"
              method="get"
              className="flex flex-col sm:flex-row gap-2 pt-1"
            >
              <label htmlFor="footer-email" className="sr-only">
                Seu melhor e-mail
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                className="min-h-[42px] flex-1 rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder-ink-muted focus:border-brand focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-brand hover:bg-brand-hover px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors shrink-0"
              >
                <span>Inscrever</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            © {currentYear} {siteName}. Jornalismo independente de videogames.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {PLATFORM_NAV_ITEMS.map((plat) => (
              <Link
                key={plat.slug}
                href={plat.href}
                className="hover:text-ink transition-colors"
              >
                {plat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
