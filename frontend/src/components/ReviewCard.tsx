import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Article } from '@/lib/api';
import ReviewScoreBadge from '@/components/ReviewScoreBadge';
import { getReviewTier, resolveReviewMeta } from '@/styles/design-tokens';

interface ReviewCardProps {
  article: Article;
}

export default function ReviewCard({ article }: ReviewCardProps) {
  const meta = resolveReviewMeta(article);
  const tier = getReviewTier(meta.score);
  const href = `/${article.category?.slug || 'reviews'}/${article.slug}`;
  const coverImage = article.cover_image || '/images/cover-01.jpg';
  const cleanTitle = article.title.replace(/^Review\s*[—:-]\s*/i, '');

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line hover:border-line-strong bg-surface transition-colors duration-300">
      {/* 16:9 Artwork with Floating Circular Score Ring */}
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        {/* Platform Pill */}
        <span className="absolute top-3.5 left-3.5 rounded-md bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
          {meta.platform}
        </span>

        {/* Circular Score Ring */}
        <div className="absolute bottom-3 right-3.5">
          <ReviewScoreBadge score={meta.score} size="md" />
        </div>

        {/* Verdict Tag */}
        <div className="absolute bottom-3.5 left-3.5">
          <span
            className="inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: tier.ringColor }}
          >
            {tier.verdict}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <h3 className="font-display text-lg font-bold leading-snug text-ink group-hover:text-brand-text transition-colors line-clamp-2">
            <Link href={href}>{cleanTitle}</Link>
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
            {meta.summary}
          </p>
        </div>

        {/* Subtle Styled Score Bar + CTA */}
        <div className="space-y-3 pt-2 border-t border-line">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, meta.score * 10)}%`,
                backgroundColor: tier.ringColor,
              }}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-muted">
              Por {article.author?.name || 'Redação GG News'}
            </span>
            <Link
              href={href}
              className="inline-flex items-center gap-1 font-semibold text-brand-text hover:underline"
            >
              <span>Ler análise</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
