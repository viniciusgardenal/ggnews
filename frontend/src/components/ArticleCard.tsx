import Link from 'next/link';
import { Clock } from 'lucide-react';
import { Article } from '@/lib/api';
import {
  estimateReadTime,
  getCategoryEditorialStyle,
  resolveReviewMeta,
} from '@/styles/design-tokens';
import ReviewScoreBadge from '@/components/ReviewScoreBadge';

interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'panoramic' | 'tower';
  index?: number;
}

export default function ArticleCard({
  article,
  variant = 'standard',
}: ArticleCardProps) {
  const publishedDate = new Date(article.published_at).toLocaleDateString(
    'pt-BR',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }
  );

  const readTime = estimateReadTime(article.content, article.excerpt);
  const coverImage = article.cover_image || '/images/cover-04.jpg';
  const categorySlug = article.category?.slug || 'games';
  const href = `/${categorySlug}/${article.slug}`;
  const catStyle = getCategoryEditorialStyle(
    categorySlug,
    article.category?.name
  );
  const isReview = categorySlug.toLowerCase() === 'reviews';
  const reviewMeta = isReview ? resolveReviewMeta(article) : null;

  // PANORAMIC EDITORIAL CARD (Used on Category Featured Spot)
  if (variant === 'panoramic') {
    return (
      <article className="group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-2xl border border-line hover:border-line-strong bg-surface transition-colors duration-300">
        <Link
          href={href}
          className="relative md:col-span-6 aspect-video md:aspect-auto min-h-[220px] overflow-hidden bg-canvas"
        >
          <img
            src={coverImage}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {reviewMeta && (
            <div className="absolute bottom-3 right-3">
              <ReviewScoreBadge score={reviewMeta.score} size="sm" />
            </div>
          )}
        </Link>

        <div className="md:col-span-6 flex flex-col justify-between p-6 sm:p-8 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs">
              <span
                className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold uppercase tracking-wider text-[11px] ${catStyle.pillClass}`}
              >
                {catStyle.label}
              </span>
              <span className="flex items-center gap-1 text-ink-muted">
                <Clock className="h-3.5 w-3.5" />
                {readTime} min de leitura
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-3">
              <Link href={href}>{article.title}</Link>
            </h3>

            <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-line text-xs text-ink-muted">
            <span className="font-medium text-ink-secondary">
              {article.author?.name || 'Redação GG News'}
            </span>
            <time dateTime={article.published_at}>{publishedDate}</time>
          </div>
        </div>
      </article>
    );
  }

  // STANDARD CLEAN 16:9 EDITORIAL CARD
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line hover:border-line-strong bg-surface transition-colors duration-300">
      {/* 16:9 Clean Cover Image with Contained Hover Zoom */}
      <Link
        href={href}
        className="relative block aspect-video w-full overflow-hidden bg-canvas"
      >
        <img
          src={coverImage}
          alt={article.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {reviewMeta && (
          <div className="absolute bottom-3 right-3">
            <ReviewScoreBadge score={reviewMeta.score} size="sm" />
          </div>
        )}
      </Link>

      {/* Spacious Editorial Content */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2.5">
          {/* Category Tag + Reading Time */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${catStyle.pillClass}`}
            >
              {catStyle.label}
            </span>
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Clock className="h-3 w-3" />
              {readTime} min
            </span>
          </div>

          {/* Direct Strong Headline */}
          <h3 className="font-display text-base sm:text-[17px] font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
            <Link href={href}>{article.title}</Link>
          </h3>

          {/* Concise Excerpt */}
          {article.excerpt && (
            <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
          )}
        </div>

        {/* Clean Metadata Footer */}
        <div className="flex items-center justify-between border-t border-line pt-3 text-xs text-ink-muted">
          <span className="truncate font-medium text-ink-secondary">
            {article.author?.name || 'Redação GG News'}
          </span>
          <time dateTime={article.published_at} className="shrink-0">
            {publishedDate}
          </time>
        </div>
      </div>
    </article>
  );
}
