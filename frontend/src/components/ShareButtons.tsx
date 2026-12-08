'use client';

import { useState, useEffect } from 'react';
import { Share2, Check, Copy, MessageCircle } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
}

export default function ShareButtons({ title }: ShareButtonsProps) {
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(currentUrl);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 sm:px-5">
      <div className="flex items-center gap-2 text-sm font-medium text-ink">
        <Share2 className="h-4 w-4 text-brand" />
        <span>Compartilhar esta matéria</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-line bg-canvas hover:border-line-strong px-3.5 py-1.5 text-xs font-semibold text-ink-secondary hover:text-ink transition-colors"
        >
          <svg
            className="h-3.5 w-3.5 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>Postar no X</span>
        </a>

        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20-%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-line bg-canvas hover:border-emerald-500/40 px-3.5 py-1.5 text-xs font-semibold text-ink-secondary hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={handleCopyLink}
          type="button"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-line bg-canvas hover:border-brand/50 px-3.5 py-1.5 text-xs font-semibold text-ink-secondary hover:text-brand-text transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">
                Link copiado!
              </span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copiar link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
