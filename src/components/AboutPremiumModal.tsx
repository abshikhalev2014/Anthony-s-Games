import { Crown, Mail, X } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';

interface AboutPremiumModalProps {
  t: SiteTranslations;
  onClose: () => void;
}

export function AboutPremiumModal({ t, onClose }: AboutPremiumModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-premium-title"
    >
      <div
        className="glass-modal rounded-2xl w-full max-w-md max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
          color: 'var(--text-primary)',
        }}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-4 shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <Crown className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
            <h2 id="about-premium-title" className="text-lg font-bold">
              {t.aboutPremium.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.jsonModal.closeAria}
            className="p-1.5 rounded-lg transition-colors cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-4">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            {t.aboutPremium.message}
          </p>

          <div
            className="pt-3 border-t flex flex-col gap-2.5 text-xs"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <a
              href="mailto:shikhalev.a034@student.cbsd.org"
              className="glass-control flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border transition-colors hover:opacity-90"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                <span>{t.aboutPremium.cbsdLabel}</span>
              </span>
              <span className="font-mono text-[11px] truncate" style={{ color: 'var(--accent-text)' }}>
                shikhalev.a034@student.cbsd.org
              </span>
            </a>

            <a
              href="mailto:abshikhalev@att.net"
              className="glass-control flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border transition-colors hover:opacity-90"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
                <span>{t.aboutPremium.restLabel}</span>
              </span>
              <span className="font-mono text-[11px] truncate" style={{ color: 'var(--accent-secondary)' }}>
                abshikhalev@att.net
              </span>
            </a>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {t.aboutPremium.done}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
