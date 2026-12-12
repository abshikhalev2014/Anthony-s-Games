import { useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameEntry } from '../types/game';

interface CatalogJsonModalProps {
  games: GameEntry[];
  t: SiteTranslations;
  onClose: () => void;
}

export function CatalogJsonModal({ games, t, onClose }: CatalogJsonModalProps) {
  const [copied, setCopied] = useState(false);

  const formattedJson = JSON.stringify(
    {
      games: games.map(({ isCustom: _ignored, ...rest }) => rest),
    },
    null,
    2
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  function handleDownload() {
    const blob = new Blob([formattedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'games.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="json-modal-title"
    >
      <div
        className="glass-modal rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
          color: 'var(--text-primary)',
        }}
      >
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h2 id="json-modal-title" className="text-lg font-bold">
              {t.jsonModal.title}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {t.jsonModal.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? t.jsonModal.copied : t.jsonModal.copy}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              {t.jsonModal.download}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.jsonModal.closeAria}
              className="p-1.5 rounded-lg cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <pre
          className="p-6 font-mono text-xs leading-relaxed overflow-auto flex-1"
          style={{
            backgroundColor: 'var(--bg-stage)',
            color: '#e2e8f0',
          }}
        >
          {formattedJson}
        </pre>
      </div>
    </div>
  );
}
