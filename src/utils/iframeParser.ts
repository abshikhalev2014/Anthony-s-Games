import type { ParsedIframeProps } from '../types/game';

function isSafeIframeSrc(rawSrc: string): boolean {
  const trimmed = rawSrc.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('./') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseIframeFromJson(iframeMarkup: string, fallbackTitle: string): ParsedIframeProps | null {
  if (!iframeMarkup || typeof iframeMarkup !== 'string') return null;

  const doc = new DOMParser().parseFromString(iframeMarkup, 'text/html');
  const el = doc.querySelector('iframe');
  if (!el) return null;

  const rawSrc = el.getAttribute('src') || '';
  if (!isSafeIframeSrc(rawSrc)) return null;

  const title = el.getAttribute('title')?.trim() || fallbackTitle;
  const allow = el.getAttribute('allow')?.trim() || undefined;
  const rawLoading = el.getAttribute('loading')?.trim();
  const loading: 'lazy' | 'eager' = rawLoading === 'eager' ? 'eager' : 'lazy';
  const sandbox = el.getAttribute('sandbox')?.trim() || undefined;
  const allowFullScreen = el.hasAttribute('allowfullscreen');

  return {
    src: rawSrc.trim(),
    title,
    allow,
    loading,
    sandbox,
    allowFullScreen,
  };
}

export function buildIframeMarkup(input: string, title: string): { iframe: string; src: string } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().includes('<iframe')) {
    const parsed = parseIframeFromJson(trimmed, title);
    if (!parsed) return null;
    const safeTitle = parsed.title.replace(/"/g, '&quot;');
    const safeSrc = parsed.src.replace(/"/g, '&quot;');
    return {
      src: parsed.src,
      iframe: `<iframe src="${safeSrc}" title="${safeTitle}" loading="lazy" frameborder="0"></iframe>`,
    };
  }

  if (!isSafeIframeSrc(trimmed)) return null;
  const safeTitle = title.replace(/"/g, '&quot;');
  const safeSrc = trimmed.replace(/"/g, '&quot;');
  return {
    src: trimmed,
    iframe: `<iframe src="${safeSrc}" title="${safeTitle}" loading="lazy" frameborder="0"></iframe>`,
  };
}
