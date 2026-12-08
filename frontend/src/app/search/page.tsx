import Link from 'next/link';
import { api } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import { BRAND } from '@/styles/design-tokens';
import { Search, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';

interface SearchPageProps {
  searchParams?: {
    q?: string;
    page?: string;
  };
}

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const query = searchParams?.q || '';
  return {
    title: query ? `Busca: "${query}"` : 'Pesquisar',
    description: `Resultados de pesquisa editorial em ${BRAND.name}.`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams?.q || '';
  const currentPage = Number(searchParams?.page || '1');
  let searchResults = null;

  if (query.trim()) {
    try {
      searchResults = await api.getArticles({
        q: query,
        page: currentPage,
        per_page: 9,
      });
      if (searchResults) {
        searchResults.data = (searchResults.data || []).filter(
          (a: any) =>
            !['hardware', 'tecnologia', 'esports'].includes(a.category?.slug)
        );
      }
    } catch {
      // Graceful offline fallback
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <header className="rounded-2xl border border-line bg-surface p-6 sm:p-9 space-y-4">
        <nav className="flex items-center gap-1.5 text-xs text-ink-muted">
          <Link href="/" className="hover:text-brand-text transition-colors">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-ink">Busca</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-brand/10 border border-brand/25 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-text">
              <Search className="h-3.5 w-3.5" />
              <span>Pesquisa Editorial</span>
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              {query ? (
                <>
                  Resultados para:{' '}
                  <span className="text-brand-text">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                'Pesquisar no Portal'
              )}
            </h1>
          </div>

          {searchResults && (
            <div className="rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                Encontrados
              </span>
              <span className="font-display text-base font-bold text-ink">
                {searchResults.data.length}{' '}
                {searchResults.data.length === 1 ? 'matéria' : 'matérias'}
              </span>
            </div>
          )}
        </div>
      </header>

      {searchResults && searchResults.data.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.data.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {searchResults.last_page > 1 && (
            <nav className="flex items-center justify-center gap-3 border-t border-line pt-8 text-xs">
              {searchResults.prev_page_url ? (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}&page=${currentPage - 1}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-surface hover:border-brand/50 px-4 py-2 font-semibold text-ink transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Anterior</span>
                </Link>
              ) : null}

              <span className="rounded-xl border border-line bg-surface px-4 py-2.5 text-ink-secondary">
                Página{' '}
                <strong className="text-brand-text">
                  {searchResults.current_page}
                </strong>{' '}
                de {searchResults.last_page}
              </span>

              {searchResults.next_page_url ? (
                <Link
                  href={`/search?q=${encodeURIComponent(query)}&page=${currentPage + 1}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-surface hover:border-brand/50 px-4 py-2 font-semibold text-ink transition-colors"
                >
                  <span>Próxima</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </nav>
          )}
        </>
      ) : query.trim() ? (
        <div className="rounded-2xl border border-line bg-surface py-16 px-6 text-center space-y-2">
          <p className="font-display text-lg font-bold text-ink">
            Nenhuma matéria encontrada para &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-ink-secondary">
            Tente termos como GTA VI, Astro Bot, Black Myth, Elden Ring ou PS5
            Pro.
          </p>
        </div>
      ) : null}
    </div>
  );
}
