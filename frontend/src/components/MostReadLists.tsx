'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Flame, Eye, Clock, TrendingUp } from 'lucide-react';
import { Article } from '@/lib/api';
import {
  estimateReadTime,
  formatViewsCompact,
  getCategoryEditorialStyle,
} from '@/styles/design-tokens';

interface MostReadListsProps {
  articles: Article[];
}

type TabKey = 'geral' | 'noticias' | 'especiais';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'geral', label: 'Top Geral' },
  { key: 'noticias', label: 'Notícias & Consoles' },
  { key: 'especiais', label: 'Reviews & Guias' },
];

export default function MostReadLists({ articles }: MostReadListsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('geral');

  const rankedList = useMemo(() => {
    const filtered = articles.filter((art) => {
      const slug = art.category?.slug || 'games';
      if (activeTab === 'noticias') {
        return [
          'games',
          'playstation',
          'xbox',
          'nintendo',
          'pc-gaming',
          'lancamentos',
        ].includes(slug);
      }
      if (activeTab === 'especiais') {
        return ['reviews', 'guias', 'videos'].includes(slug);
      }
      return true;
    });

    const source = filtered.length >= 4 ? filtered : articles;
    return [...source]
      .sort((a, b) => (b.views_count || 0) - (a.views_count || 0))
      .slice(0, 8);
  }, [articles, activeTab]);

  const podiumLead = rankedList[0];
  const podiumRunners = rankedList.slice(1, 3);
  const tailRanked = rankedList.slice(3, 8);

  if (!podiumLead) return null;

  return (
    <section
      aria-labelledby="most-read-heading"
      className="rounded-2xl border border-line bg-surface p-5 sm:p-8 space-y-6"
    >
      {/* Header + Interactive List Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-text">
            <Flame className="h-4 w-4 text-brand" />
            <span>Ranking de Audiência</span>
          </div>
          <h2
            id="most-read-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
          >
            As Mais Lidas da Semana
          </h2>
        </div>

        {/* Ranking Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar listas de mais lidas"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-canvas p-1"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-brand text-white shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 12-Column Split: Podium Top 3 (Cols 1-7) + Ranked #4-#8 List (Cols 8-12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Podium Top 1-3 */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* #01 Most Read Lead */}
          <Link
            href={`/${podiumLead.category?.slug || 'games'}/${podiumLead.slug}`}
            className="group relative flex min-h-[240px] sm:min-h-[270px] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[#0D0E12]"
          >
            <img
              src={podiumLead.cover_image || '/images/cover-04.jpg'}
              alt={podiumLead.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />

            {/* Top Rank Ribbon */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="inline-flex h-8 items-center justify-center rounded-lg bg-brand px-2.5 font-display text-sm font-extrabold text-white shadow-sm">
                #01
              </span>
              <span className="rounded-lg bg-black/65 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                {
                  getCategoryEditorialStyle(
                    podiumLead.category?.slug,
                    podiumLead.category?.name
                  ).label
                }
              </span>
            </div>

            <div className="relative z-10 p-5 sm:p-6 space-y-2">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-white group-hover:text-[#FF8559] transition-colors line-clamp-2">
                {podiumLead.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 line-clamp-2">
                {podiumLead.excerpt}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-white/70">
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <Eye className="h-3.5 w-3.5 text-brand" />
                  {formatViewsCompact(podiumLead.views_count)} leituras
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {estimateReadTime(podiumLead.content, podiumLead.excerpt)} min
                </span>
              </div>
            </div>
          </Link>

          {/* #02 and #03 Side-by-Side */}
          {podiumRunners.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {podiumRunners.map((runner, idx) => {
                const rankNum = idx + 2;
                const cat = getCategoryEditorialStyle(
                  runner.category?.slug,
                  runner.category?.name
                );
                return (
                  <Link
                    key={runner.id}
                    href={`/${runner.category?.slug || 'games'}/${runner.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line hover:border-line-strong bg-canvas transition-colors"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0D0E12]">
                      <img
                        src={runner.cover_image || '/images/cover-10.jpg'}
                        alt={runner.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-md bg-black/80 backdrop-blur-md border border-white/15 px-2 py-0.5 font-display text-xs font-extrabold text-white">
                        #0{rankNum}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 space-y-2.5">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-text">
                          {cat.label}
                        </span>
                        <h4 className="font-display text-sm font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
                          {runner.title}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-ink-muted pt-2 border-t border-line">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Eye className="h-3 w-3 text-brand" />
                          {formatViewsCompact(runner.views_count)}
                        </span>
                        <span>
                          {estimateReadTime(runner.content, runner.excerpt)} min
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Ranked #04 to #08 Column */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-line bg-canvas p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-line pb-3 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink">
              <TrendingUp className="h-3.5 w-3.5 text-brand" />
              <span>Em Ascensão (#04 – #08)</span>
            </span>
            <span className="text-[11px] text-ink-muted">Leituras verificadas</span>
          </div>

          <ol className="divide-y divide-line flex-1 flex flex-col justify-around">
            {tailRanked.map((item, idx) => {
              const rank = idx + 4;
              const cat = getCategoryEditorialStyle(
                item.category?.slug,
                item.category?.name
              );
              return (
                <li key={item.id} className="py-3 first:pt-1 last:pb-1">
                  <Link
                    href={`/${item.category?.slug || 'games'}/${item.slug}`}
                    className="group flex items-center gap-3.5"
                  >
                    <span className="font-display text-lg font-extrabold text-ink-muted group-hover:text-brand transition-colors w-7 shrink-0">
                      0{rank}
                    </span>

                    <div className="h-14 w-20 overflow-hidden rounded-lg border border-line bg-surface shrink-0">
                      <img
                        src={item.cover_image || '/images/cover-04.jpg'}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-bold uppercase tracking-wider text-brand-text">
                          {cat.label}
                        </span>
                        <span className="text-ink-muted font-medium shrink-0">
                          {formatViewsCompact(item.views_count)}
                        </span>
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
