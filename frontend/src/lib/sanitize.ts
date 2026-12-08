/**
 * Defensive HTML Sanitizer & Editorial TOC Heading Extractor for GG News.
 * Protects against Stored XSS by stripping scripts, dangerous tags,
 * inline event handlers, and unsafe URI schemes.
 */

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function sanitizeHtml(dirtyHtml: string): string {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') {
    return '';
  }

  let clean = dirtyHtml;

  // 1. Remove dangerous executable/injection tags and their contents
  const dangerousTags = [
    'script',
    'style',
    'object',
    'embed',
    'applet',
    'base',
    'form',
    'input',
    'button',
    'textarea',
    'select',
    'meta',
    'link',
  ];

  for (const tag of dangerousTags) {
    const regex = new RegExp(
      `<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>|<${tag}\\b[^>]*\\/?>`,
      'gi'
    );
    clean = clean.replace(regex, '');
  }

  // 2. Remove all inline event handlers (e.g. onload, onerror, onclick, onmouseover)
  clean = clean.replace(
    /\s+on[a-zA-Z]+\s*=\s*(?:["'][^"']*["']|[^\s>]+)/gi,
    ''
  );

  // 3. Remove javascript:, vbscript:, and data:text/html URI schemes in attributes
  clean = clean.replace(
    /\b(href|src|action|poster)\s*=\s*["']?\s*(?:javascript|vbscript|data\s*:\s*text\/html)[\s\S]*?["'\s>]/gi,
    ' '
  );

  // 4. Secure iframe tags: Allow only approved video embed providers (YouTube, Vimeo)
  clean = clean.replace(/<iframe\b([^>]*)>/gi, (_match, attrs) => {
    const srcMatch = attrs.match(/src\s*=\s*["']([^"']+)["']/i);
    if (!srcMatch) {
      return '';
    }
    const srcUrl = srcMatch[1];
    const isAllowedDomain =
      srcUrl.startsWith('https://www.youtube.com/embed/') ||
      srcUrl.startsWith('https://www.youtube-nocookie.com/embed/') ||
      srcUrl.startsWith('https://player.vimeo.com/video/');

    if (!isAllowedDomain) {
      return '';
    }

    return `<iframe src="${srcUrl}" title="Vídeo incorporado" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>`;
  });

  // 5. Ensure external links have safe rel attributes
  clean = clean.replace(/<a\b([^>]*)>/gi, (match, attrs) => {
    if (!/rel\s*=/i.test(attrs)) {
      return `<a ${attrs} rel="noopener noreferrer">`;
    }
    return match;
  });

  return clean;
}

/**
 * Sanitizes article HTML and injects deterministic anchor IDs on <h2> and <h3>
 * so long guides and reviews automatically render an interactive Quick Index (TOC).
 */
export function prepareArticleContent(dirtyHtml: string): {
  html: string;
  headings: TocHeading[];
} {
  const safeHtml = sanitizeHtml(dirtyHtml);
  const headings: TocHeading[] = [];
  let index = 0;

  const htmlWithIds = safeHtml.replace(
    /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_full, levelStr, attrs, inner) => {
      index += 1;
      const level = Number(levelStr) as 2 | 3;
      const plainText = inner
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .trim();

      if (!plainText) {
        return `<h${level}${attrs}>${inner}</h${level}>`;
      }

      const slug = plainText
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 48);

      const id = `topico-${index}${slug ? `-${slug}` : ''}`;
      headings.push({ id, text: plainText, level });

      const cleanedAttrs = (attrs || '').replace(/\s+id\s*=\s*["'][^"']*["']/gi, '');
      return `<h${level}${cleanedAttrs} id="${id}">${inner}</h${level}>`;
    }
  );

  return { html: htmlWithIds, headings };
}
