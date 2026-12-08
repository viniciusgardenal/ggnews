'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Clock, Eye, Plus, ArrowRight } from 'lucide-react';
import { Article } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import {
  estimateReadTime,
  formatViewsCompact,
  getCategoryEditorialStyle,
} from '@/styles/design-tokens';

interface HomeNewsFeedProps {
  articles: Article[];
}

const FEED_FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'games', label: 'Notícias' },
  { key: 'playstation', label: 'PlayStation' },
  { key: 'xbox', label: 'Xbox' },
  { key: 'nintendo', label: 'Nintendo' },
  { key: 'pc-gaming', label: 'PC' },
  { key: 'especiais', label: 'Guias & Lançamentos' },
] as const;

export default function HomeNewsFeed({ articles }: HomeNewsFeedProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(11);

  const filteredArticles = useMemo(() => {
    if (selectedFilter === 'all') return articles;
    if (selectedFilter === 'especiais') {
      return articles.filter((a) =>
        ['guias', 'lancamentos', 'videos'].includes(a.category?.slug || '')
      );
    }
    return articles.filter((a) => a.category?.slug === selectedFilter);
  }, [articles, selectedFilter]);

  const displayed = filteredArticles.slice(0, visibleCount);
  const leadPanoramic = displayed[0];
  const gridCards = displayed.slice(1, 7);
  const wireCards = displayed.slice(7);
  const hasMore = visibleCount < filteredArticles.length;

  const handleFilterChange = (key: string) => {
    setSelectedFilter(key);
    setVisibleCount(11);
  };

  return (
    <div className="space-y-7">
      {/* Header & Instant Category Tabs */}
      <div className="space-y-4 border-b border-line pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2
              id="latest-news-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
            >
              Feed de Notícias
            </h2>
            <span className="rounded-full bg-brand/10 border border-brand/25 px-2.5 py-0.5 text-xs font-bold text-brand-text">
              {filteredArticles.length} matérias
            </span>
          </div>

          <Link
            href="/games"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-text hover:underline"
          >
            <span>Ver arquivo completo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {FEED_FILTERS.map((f) => {
            const active = selectedFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => handleFilterChange(f.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors shrink-0 ${
                  active
                    ? 'bg-brand text-white'
                    : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Lead Panoramic Story */}
      {leadPanoramic && (
        <ArticleCard article={leadPanoramic} variant="panoramic" />
      )}

      {/* 2. Spacious 16:9 Editorial Grid (6 Stories) */}
      {gridCards.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {gridCards.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {/* 3. Giro da Redação — High-Density Horizontal Wire Stories */}
      {wireCards.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-secondary">
              Mais Notícias Recentes
            </h3>
            <span className="text-xs text-ink-muted">Ordem cronológica</span>
          </div>

          <div className="divide-y divide-line rounded-2xl border border-line bg-surface px-4 sm:px-6">
            {wireCards.map((article) => {
              const cat = getCategoryEditorialStyle(
                article.category?.slug,
                article.category?.name
              );
              const href = `/${article.category?.slug || 'games'}/${article.slug}`;
              const dateStr = new Date(article.published_at).toLocaleDateString(
                'pt-BR',
                { day: '2-digit', month: 'short' }
              );
              const readTime = estimateReadTime(
                article.content,
                article.excerpt
              );

              return (
                <article
                  key={article.id}
                  className="group py-4 sm:py-5 first:pt-4 last:pb-4"
                >
                  <Link
                    href={href}
                    className="flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="relative aspect-video sm:w-44 overflow-hidden rounded-xl border border-line bg-canvas shrink-0">
                      <img
                        src={article.cover_image || '/images/cover-04.jpg'}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cat.pillClass}`}
                        >
                          {cat.label}
                        </span>
                        <span className="text-ink-muted">{dateStr}</span>
                        <span className="text-ink-muted">•</span>
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Clock className="h-3 w-3" />
                          {readTime} min
                        </span>
                        {article.views_count ? (
                          <span className="inline-flex items-center gap-1 text-ink-muted">
                            <Eye className="h-3 w-3" />
                            {formatViewsCompact(article.views_count)}
                          </span>
                        ) : null}
                      </div>

                      <h4 className="font-display text-base sm:text-lg font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
                        {article.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Load More / Archive CTA */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {hasMore && (
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-6 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>
              Carregar mais notícias ({filteredArticles.length - visibleCount}{' '}
              restantes)
            </span>
          </button>
        )}

        <Link
          href="/games"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line hover:border-brand/50 bg-surface hover:bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors"
        >
          <span>Abrir todas as editorias</span>
          <ArrowRight className="h-4 w-4 text-brand" />
        </Link>
      </div>
    </div>
  );
}
