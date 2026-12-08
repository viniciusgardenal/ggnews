'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowRight, CornerDownLeft, X } from 'lucide-react';
import { api, Article } from '@/lib/api';
import { BRAND, getCategoryEditorialStyle } from '@/styles/design-tokens';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  siteName?: string;
}

const SUGGESTED_TOPICS = [
  'GTA VI',
  'Black Myth',
  'Astro Bot',
  'Elden Ring',
  'Switch 2',
  'PS5 Pro',
  'Metaphor',
];

export default function SearchModal({
  isOpen,
  onClose,
  siteName = BRAND.name,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await api.getArticles({ q: query, per_page: 5 });
        setResults(
          (response.data || []).filter(
            (a: any) =>
              !['hardware', 'tecnologia', 'esports'].includes(a.category?.slug)
          )
        );
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pesquisar em ${siteName}`}
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-24 px-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Surface */}
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        {/* Search Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-line px-4 py-3.5"
        >
          <Search className="h-5 w-5 text-brand shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar jogos, reviews, guias ou lançamentos..."
            className="w-full bg-transparent text-sm sm:text-base text-ink placeholder-ink-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-ink-muted hover:text-ink"
              aria-label="Limpar busca"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="submit"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-brand hover:bg-brand-hover px-3 py-1.5 text-xs font-semibold text-white transition-colors shrink-0"
          >
            <span>Buscar</span>
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Body */}
        <div className="max-h-[65vh] overflow-y-auto p-3 sm:p-4">
          {loading ? (
            <div className="space-y-2.5" aria-label="Carregando resultados">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 rounded-xl p-2.5"
                >
                  <div className="h-14 w-24 rounded-lg skeleton-box shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-20 rounded skeleton-box" />
                    <div className="h-4 w-4/5 rounded skeleton-box" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((article) => {
                const catStyle = getCategoryEditorialStyle(
                  article.category?.slug,
                  article.category?.name
                );
                return (
                  <Link
                    key={article.id}
                    href={`/${article.category?.slug}/${article.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-3.5 rounded-xl p-2.5 hover:bg-surface-elevated transition-colors"
                  >
                    <div className="h-14 w-24 overflow-hidden rounded-lg bg-canvas border border-line shrink-0">
                      <img
                        src={article.cover_image || '/images/cover-04.jpg'}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-text">
                        {catStyle.label}
                      </span>
                      <h4 className="truncate font-display text-sm font-bold text-ink group-hover:text-brand-text transition-colors">
                        {article.title}
                      </h4>
                      <p className="truncate text-xs text-ink-muted">
                        {article.excerpt}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-brand transition-colors shrink-0" />
                  </Link>
                );
              })}
            </div>
          ) : query.trim().length >= 2 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-ink">
                Nenhum resultado para &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Tente buscar pelo título do jogo, franquia ou plataforma.
              </p>
            </div>
          ) : (
            <div className="p-2 space-y-3">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Em alta na redação
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setQuery(topic)}
                    className="rounded-lg border border-line bg-canvas hover:border-brand/50 hover:text-brand-text px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Hint */}
        <div className="flex items-center justify-between border-t border-line bg-canvas/60 px-4 py-2.5 text-[11px] text-ink-muted">
          <span>Busca instantânea {siteName}</span>
          <span>Pressione ESC para fechar</span>
        </div>
      </div>
    </div>
  );
}
