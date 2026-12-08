'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Sparkles, Calendar, ArrowUpRight, Flame } from 'lucide-react';
import {
  MOST_ANTICIPATED_GAMES,
  AnticipatedGame,
} from '@/styles/design-tokens';

type PlatformFilter = 'Todos' | 'PS5' | 'Xbox' | 'Switch 2' | 'PC';

const PLATFORM_FILTERS: PlatformFilter[] = [
  'Todos',
  'PS5',
  'Xbox',
  'Switch 2',
  'PC',
];

export default function MostAnticipatedGames() {
  const [platform, setPlatform] = useState<PlatformFilter>('Todos');

  const games = useMemo(() => {
    if (platform === 'Todos') return MOST_ANTICIPATED_GAMES;
    return MOST_ANTICIPATED_GAMES.filter((g) =>
      g.platforms.includes(platform)
    );
  }, [platform]);

  const topSpotlights = games.slice(0, 2);
  const remainingGames = games.slice(2);

  return (
    <section
      aria-labelledby="anticipated-games-heading"
      className="rounded-2xl border border-line bg-surface p-5 sm:p-8 space-y-6"
    >
      {/* Section Header + Platform Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-text">
            <Sparkles className="h-4 w-4 text-brand" />
            <span>Radar de Hype & Lançamentos Futuros</span>
          </div>
          <h2
            id="anticipated-games-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
          >
            Jogos Mais Esperados
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Os lançamentos mais aguardados pela comunidade e redação, com índice
            de expectativa e dossiê completo.
          </p>
        </div>

        {/* Platform Filter Pills */}
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-canvas p-1 self-start md:self-auto">
          {PLATFORM_FILTERS.map((item) => {
            const active = platform === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setPlatform(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top 2 Spotlight Dossiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {topSpotlights.map((game: AnticipatedGame, idx) => (
          <Link
            key={game.rank}
            href={game.articleHref}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-line hover:border-brand/50 bg-canvas transition-colors"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#0D0E12]">
              <img
                src={game.coverImage}
                alt={game.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Rank Emblem + Release Window */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-brand px-2.5 py-1 font-display text-xs font-extrabold text-white shadow-sm">
                  #{String(platform === 'Todos' ? game.rank : idx + 1).padStart(2, '0')} MAIS ESPERADO
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <Calendar className="h-3 w-3 text-brand" />
                  {game.releaseWindow}
                </span>
              </div>

              {/* Bottom Title Overlay */}
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                    {game.studio}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white group-hover:text-[#FF8559] transition-colors">
                    {game.title}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-black/75 backdrop-blur-md border border-brand/40 px-2.5 py-1 font-display text-sm font-extrabold text-white">
                    <Flame className="h-3.5 w-3.5 text-brand" />
                    {game.hypeScore}%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
              <p className="text-sm text-ink-secondary leading-relaxed">
                {game.highlight}
              </p>

              <div className="space-y-3">
                {/* Hype Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-ink-muted uppercase tracking-wider">
                      Termômetro de Expectativa
                    </span>
                    <span className="font-bold text-brand-text">
                      {game.hypeScore}% de aprovação
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${game.hypeScore}%` }}
                    />
                  </div>
                </div>

                {/* Platforms + Link */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {game.platforms.map((p) => (
                      <span
                        key={p}
                        className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-semibold text-ink-secondary"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-text group-hover:underline">
                    <span>Ver cobertura</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Positions #3 to #8 Compact Ranked Grid */}
      {remainingGames.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {remainingGames.map((game: AnticipatedGame, idx) => {
            const displayRank = platform === 'Todos' ? game.rank : idx + 3;
            return (
              <Link
                key={game.rank}
                href={game.articleHref}
                className="group flex items-center gap-3.5 sm:gap-4 rounded-xl border border-line hover:border-brand/45 bg-canvas p-3.5 transition-colors"
              >
                {/* Rank Badge */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface font-display text-sm font-extrabold text-ink group-hover:border-brand/40 group-hover:text-brand-text transition-colors shrink-0">
                  #{String(displayRank).padStart(2, '0')}
                </div>

                {/* Game Artwork */}
                <div className="h-16 w-24 sm:w-28 overflow-hidden rounded-lg border border-line bg-surface shrink-0">
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Metadata + Mini Hype Bar */}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-semibold text-ink-muted">
                      {game.studio} • {game.releaseWindow}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-text shrink-0">
                      <Flame className="h-3 w-3 text-brand" />
                      {game.hypeScore}%
                    </span>
                  </div>

                  <h3 className="truncate font-display text-sm sm:text-base font-bold text-ink group-hover:text-brand-text transition-colors">
                    {game.title}
                  </h3>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1">
                      {game.platforms.map((p) => (
                        <span
                          key={p}
                          className="rounded bg-surface border border-line px-1.5 py-0.2 text-[10px] font-semibold text-ink-secondary"
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <div className="hidden sm:block w-20 h-1.5 overflow-hidden rounded-full bg-surface-elevated shrink-0">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${game.hypeScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Footer Link to Full Release Calendar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-line text-xs text-ink-muted">
        <span>
          Ranking atualizado semanalmente com base no interesse dos leitores e
          anúncios oficiais.
        </span>
        <Link
          href="/lancamentos"
          className="inline-flex items-center gap-1 font-semibold text-brand-text hover:underline shrink-0"
        >
          <span>Abrir calendário completo de lançamentos</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
