import type { Metadata } from 'next';
import Link from 'next/link';
import { api, Article } from '@/lib/api';
import ShareButtons from '@/components/ShareButtons';
import ArticleCard from '@/components/ArticleCard';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import TableOfContents from '@/components/TableOfContents';
import ReviewScoreBadge from '@/components/ReviewScoreBadge';
import { prepareArticleContent } from '@/lib/sanitize';
import {
  BRAND,
  estimateReadTime,
  getCategoryEditorialStyle,
  getReviewTier,
  resolveReviewMeta,
} from '@/styles/design-tokens';
import { Clock, ChevronRight, ArrowLeft } from 'lucide-react';

interface ArticlePageProps {
  params: {
    category: string;
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  try {
    const article = await api.getArticleBySlug(params.category, params.slug);
    if (!article) return {};

    const imageUrl = article.cover_image || '/images/cover-04.jpg';

    return {
      title: article.title,
      description: article.excerpt,
      openGraph: {
        title: article.title,
        description: article.excerpt,
        type: 'article',
        publishedTime: article.published_at,
        authors: [article.author?.name || `Redação ${BRAND.name}`],
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 675,
            alt: article.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description: article.excerpt,
        images: [imageUrl],
      },
    };
  } catch {
    return {
      title: `Matéria | ${BRAND.name}`,
    };
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  let article: Article | null = null;
  let relatedArticles: Article[] = [];

  try {
    const [fetchedArticle, categoryArticles, latestFallback] =
      await Promise.all([
        api.getArticleBySlug(params.category, params.slug).catch(() => null),
        api
          .getArticles({ category: params.category, per_page: 5 })
          .catch(() => ({ data: [] })),
        api.getArticles({ per_page: 6 }).catch(() => ({ data: [] })),
      ]);

    article = fetchedArticle;

    const pool = [
      ...(categoryArticles?.data || []),
      ...(latestFallback?.data || []),
    ];
    const seen = new Set<number>();
    relatedArticles = pool
      .filter((art: any) => {
        if (!art || art.id === article?.id || seen.has(art.id)) return false;
        if (
          ['hardware', 'tecnologia', 'esports'].includes(art.category?.slug)
        ) {
          return false;
        }
        seen.add(art.id);
        return true;
      })
      .slice(0, 3);
  } catch {
    // Graceful offline fallback
  }

  if (!article) {
    article = {
      id: 1,
      title: 'GTA VI: Tudo o que Sabemos Sobre Vice City, Protagonistas e Gameplay',
      slug: 'gta-6-gameplay-trailer-analise',
      excerpt:
        'De Leonida à dupla Lucia e Jason: reunimos todas as informações confirmadas pela Rockstar Games sobre o lançamento mais aguardado da geração.',
      content: `
        <p class="lead-text">O próximo capítulo da franquia Grand Theft Auto promete elevar os padrões da indústria de videogames, trazendo um mundo aberto mais vivo, dinâmico e interativo do que nunca.</p>

        <h2>O Retorno a Vice City</h2>
        <p>A Rockstar Games preparou um salto técnico significativo para GTA VI. Ambientado no estado fictício de Leonida, o mapa inclui a icônica Vice City e diversas regiões vizinhas, com praias movimentadas, pântanos e centros urbanos com grande densidade de pedestres e veículos.</p>
        
        <blockquote>"GTA VI busca redefinir o gênero de mundo aberto, combinando narrativa cinematográfica e liberdade total de exploração."</blockquote>

        <h2>Dois Protagonistas: Lucia e Jason</h2>
        <p>Inspirados na clássica dinâmica de Bonnie e Clyde, Lucia e Jason formam a dupla central da história. Os jogadores poderão alternar entre eles e planejar ações em conjunto pelas ruas da cidade.</p>

        <h2>Lançamento Confirmado</h2>
        <p>O jogo está confirmado inicialmente para PlayStation 5 e Xbox Series X|S.</p>
      `,
      cover_image: '/images/cover-04.jpg',
      views_count: 24850,
      published_at: new Date().toISOString(),
      author: { id: 1, name: `Redação ${BRAND.name}`, role: 'ADMIN' },
      category: { id: 1, name: 'Notícias', slug: 'games' },
      category_id: 1,
      author_id: 1,
      status: 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  const publishedDate = new Date(article.published_at).toLocaleDateString(
    'pt-BR',
    {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }
  );

  const readTimeMinutes = estimateReadTime(article.content, article.excerpt);
  const catStyle = getCategoryEditorialStyle(
    article.category?.slug,
    article.category?.name
  );
  const { html: preparedHtml, headings } = prepareArticleContent(
    article.content
  );

  const isReview = article.category?.slug?.toLowerCase() === 'reviews';
  const reviewMeta = isReview ? resolveReviewMeta(article) : null;
  const reviewTier = reviewMeta ? getReviewTier(reviewMeta.score) : null;
  const authorName =
    article.author?.name && !article.author.name.includes('NEXUS')
      ? article.author.name
      : `Redação ${BRAND.name}`;

  return (
    <>
      {/* Fixed Top Reading Progress Bar */}
      <ReadingProgressBar />

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* 1. Editorial Header Block (Centered 700px Reading Column) */}
        <header className="mx-auto max-w-reading space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Trilha de navegação"
            className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-brand-text transition-colors font-medium"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Início</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/${article.category?.slug || 'games'}`}
              className="hover:text-brand-text transition-colors font-medium"
            >
              {catStyle.label}
            </Link>
          </nav>

          {/* Category Badge + Read Time */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/${article.category?.slug || 'games'}`}
              className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${catStyle.pillClass}`}
            >
              {catStyle.label}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-brand" />
              <span>{readTimeMinutes} min de leitura</span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-ink">
            {article.title}
          </h1>

          {/* Subtitle / Excerpt */}
          {article.excerpt && (
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {article.excerpt}
            </p>
          )}

          {/* Byline & Publish Timestamp */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-3.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 text-brand-text font-display text-sm font-bold">
                {authorName.charAt(0).toUpperCase()}
              </span>
              <div>
                <span className="block font-semibold text-ink">
                  {authorName}
                </span>
                <span className="text-ink-muted">Equipe Editorial</span>
              </div>
            </div>

            <time
              dateTime={article.published_at}
              className="text-ink-secondary font-medium"
            >
              Publicado em {publishedDate}
            </time>
          </div>
        </header>

        {/* 2. High-Resolution 16:9 Lead Artwork (Unobstructed Game Photography) */}
        <figure className="mx-auto my-8 max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="aspect-video w-full overflow-hidden bg-canvas">
            <img
              src={article.cover_image || '/images/cover-04.jpg'}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
        </figure>

        {/* 3. Main Reading Column (Strict 700px measure for 680px–740px optimal readability) */}
        <div
          id="article-reading-body"
          className="mx-auto max-w-reading space-y-8"
        >
          {/* Review Score Summary Card (Rendered automatically for Review articles) */}
          {isReview && reviewMeta && reviewTier && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-text">
                    Análise {BRAND.name}
                  </span>
                  <span className="text-xs text-ink-muted">
                    • {reviewMeta.platform}
                  </span>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {reviewMeta.summary}
                </p>
                <div className="pt-1.5 max-w-xs">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, reviewMeta.score * 10)}%`,
                        backgroundColor: reviewTier.ringColor,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <ReviewScoreBadge
                  score={reviewMeta.score}
                  size="lg"
                  showVerdict
                />
              </div>
            </div>
          )}

          {/* Interactive Quick Table of Contents (for guides and multi-section features) */}
          <TableOfContents headings={headings} />

          {/* Editorial Body Copy */}
          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: preparedHtml }}
          />

          {/* Share Bar */}
          <div className="pt-4">
            <ShareButtons title={article.title} />
          </div>
        </div>

        {/* 4. Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mx-auto mt-16 max-w-6xl border-t border-line pt-12 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2
                id="related-heading"
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink"
              >
                Continue Lendo
              </h2>
              <Link
                href={`/${article.category?.slug || 'games'}`}
                className="text-xs font-semibold text-brand-text hover:underline"
              >
                Ver mais em {catStyle.label}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
