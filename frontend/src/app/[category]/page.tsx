import Link from 'next/link';
import { api } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import ReviewCard from '@/components/ReviewCard';
import { BRAND, getCategoryEditorialStyle } from '@/styles/design-tokens';
import { ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';

interface CategoryPageProps {
  params: {
    category: string;
  };
  searchParams?: {
    page?: string;
  };
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  games:
    'Últimas notícias, bastidores da indústria, atualizações e cobertura diária dos principais lançamentos.',
  reviews:
    'Análises aprofundadas, testes técnicos de desempenho e vereditos com nota editorial da redação GG News.',
  guias:
    'Detonados, preparação de builds, localização de itens secretos e dicas passo a passo.',
  lancamentos:
    'Calendário atualizado de estreias, janelas confirmadas e novidades chegando aos consoles e PC.',
  videos:
    'Trailers oficiais, showcases completos e capturas comentadas de gameplay.',
  playstation:
    'Cobertura completa de PlayStation 5, PS5 Pro, PlayStation Studios e novidades da PS Plus.',
  xbox: 'Novidades de Xbox Series X|S, estreias Day One no Xbox Game Pass e Xbox Game Studios.',
  nintendo:
    'Tudo sobre o ecossistema Nintendo Switch, sucessor da Big N e franquias exclusivas.',
  'pc-gaming':
    'Lançamentos na Steam, otimização no PC, placas gráficas, mods e grandes RPGs.',
};

export async function generateMetadata({ params }: CategoryPageProps) {
  try {
    const data = await api.getCategoryBySlug(params.category);
    return {
      title: data.category.name,
      description:
        CATEGORY_DESCRIPTIONS[params.category] ||
        `Notícias, análises e cobertura completa sobre ${data.category.name} no ${BRAND.name}.`,
    };
  } catch {
    const fallbackLabel = getCategoryEditorialStyle(params.category).label;
    return {
      title: `${fallbackLabel} | ${BRAND.name}`,
    };
  }
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const currentPage = Number(searchParams?.page || '1');
  let categoryData: any = null;

  try {
    categoryData = await api.getCategoryBySlug(params.category, currentPage);
  } catch {
    // Graceful offline fallback
  }

  if (!categoryData) {
    const defaultCategories: Record<string, string> = {
      games: 'Notícias',
      reviews: 'Reviews',
      guias: 'Guias',
      lancamentos: 'Lançamentos',
      videos: 'Vídeos',
      playstation: 'PlayStation',
      xbox: 'Xbox',
      nintendo: 'Nintendo',
      'pc-gaming': 'PC Gaming',
    };

    const catName = defaultCategories[params.category] || params.category;
    categoryData = {
      category: { id: 1, name: catName, slug: params.category },
      articles: {
        current_page: 1,
        last_page: 1,
        total: 1,
        data: [
          {
            id: 1,
            title: `${catName}: Destaques e Cobertura Editorial ${BRAND.name}`,
            slug: 'gta-6-gameplay-trailer-analise',
            excerpt:
              'Confira as últimas novidades, análises e matérias selecionadas pela nossa redação.',
            cover_image: '/images/cover-04.jpg',
            published_at: new Date().toISOString(),
            views_count: 12500,
            author: { name: `Redação ${BRAND.name}` },
            category: { name: catName, slug: params.category },
          },
        ],
        prev_page_url: null,
        next_page_url: null,
      },
    };
  }

  const { category, articles } = categoryData;
  const isReviewsCategory = category.slug === 'reviews';
  const catStyle = getCategoryEditorialStyle(category.slug, category.name);
  const featuredCategoryArticle = !isReviewsCategory ? articles.data[0] : null;
  const listCategoryArticles = isReviewsCategory
    ? articles.data
    : articles.data.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Clean Editorial Section Header */}
      <header className="rounded-2xl border border-line bg-surface p-6 sm:p-9 space-y-4">
        <nav
          aria-label="Trilha de navegação"
          className="flex items-center gap-1.5 text-xs text-ink-muted"
        >
          <Link href="/" className="hover:text-brand-text transition-colors">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-ink">{category.name}</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span
              className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${catStyle.pillClass}`}
            >
              Editoria
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {CATEGORY_DESCRIPTIONS[category.slug] ||
                `Acompanhe todas as publicações, reportagens e análises em ${category.name}.`}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Publicações
            </span>
            <span className="font-display text-base font-bold text-ink">
              {articles.total || articles.data.length}{' '}
              {(articles.total || articles.data.length) === 1
                ? 'matéria'
                : 'matérias'}
            </span>
          </div>
        </div>
      </header>

      {/* Panoramic Lead Article (for standard news/platform categories) */}
      {featuredCategoryArticle && (
        <section aria-label="Destaque da editoria">
          <ArticleCard article={featuredCategoryArticle} variant="panoramic" />
        </section>
      )}

      {/* Grid of Articles or Review Cards */}
      {listCategoryArticles.length > 0 && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listCategoryArticles.map((article: any) =>
              isReviewsCategory ? (
                <ReviewCard key={article.id} article={article} />
              ) : (
                <ArticleCard key={article.id} article={article} />
              )
            )}
          </div>
        </section>
      )}

      {/* Pagination */}
      {articles.last_page > 1 && (
        <nav
          aria-label="Paginação"
          className="flex items-center justify-center gap-3 border-t border-line pt-8 text-xs"
        >
          {articles.prev_page_url ? (
            <Link
              href={`/${category.slug}?page=${currentPage - 1}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-surface hover:border-brand/50 px-4 py-2 font-semibold text-ink transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anterior</span>
            </Link>
          ) : (
            <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line px-4 py-2 text-ink-muted opacity-50">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anterior</span>
            </span>
          )}

          <span className="rounded-xl border border-line bg-surface px-4 py-2.5 text-ink-secondary">
            Página{' '}
            <strong className="text-brand-text">{articles.current_page}</strong>{' '}
            de {articles.last_page}
          </span>

          {articles.next_page_url ? (
            <Link
              href={`/${category.slug}?page=${currentPage + 1}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-surface hover:border-brand/50 px-4 py-2 font-semibold text-ink transition-colors"
            >
              <span>Próxima</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line px-4 py-2 text-ink-muted opacity-50">
              <span>Próxima</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
