import { getReviewTier } from '@/styles/design-tokens';

interface ReviewScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showVerdict?: boolean;
}

export default function ReviewScoreBadge({
  score,
  size = 'md',
  showVerdict = false,
}: ReviewScoreBadgeProps) {
  const clamped = Math.max(0, Math.min(10, score));
  const tier = getReviewTier(clamped);

  const dimensions = {
    sm: { box: 42, stroke: 3.5, radius: 17, textClass: 'text-xs' },
    md: { box: 56, stroke: 4, radius: 23, textClass: 'text-base' },
    lg: { box: 74, stroke: 5, radius: 31, textClass: 'text-xl' },
  }[size];

  const circumference = 2 * Math.PI * dimensions.radius;
  const dashOffset = circumference - (clamped / 10) * circumference;

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className="relative inline-flex items-center justify-center rounded-full bg-[#0D0E12]/90 backdrop-blur-md shadow-md shrink-0"
        style={{ width: dimensions.box, height: dimensions.box }}
        aria-label={`Nota ${clamped.toFixed(1)} de 10 — ${tier.verdict}`}
      >
        <svg
          width={dimensions.box}
          height={dimensions.box}
          viewBox={`0 0 ${dimensions.box} ${dimensions.box}`}
          className="-rotate-90"
        >
          <circle
            cx={dimensions.box / 2}
            cy={dimensions.box / 2}
            r={dimensions.radius}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth={dimensions.stroke}
          />
          <circle
            cx={dimensions.box / 2}
            cy={dimensions.box / 2}
            r={dimensions.radius}
            fill="none"
            stroke={tier.ringColor}
            strokeWidth={dimensions.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span
          className={`absolute font-display font-extrabold tracking-tight text-white ${dimensions.textClass}`}
        >
          {clamped.toFixed(1)}
        </span>
      </div>

      {showVerdict && (
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Veredito GG News
          </span>
          <span className="font-display text-sm font-bold text-ink">
            {tier.verdict}
          </span>
        </div>
      )}
    </div>
  );
}
