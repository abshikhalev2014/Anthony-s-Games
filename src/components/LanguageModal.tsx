import { Check, Globe, X } from 'lucide-react';
import type { SiteLanguage } from '../types/game';

interface LanguageModalProps {
  currentLanguage: SiteLanguage;
  onSelectLanguage: (lang: SiteLanguage) => void;
  onClose: () => void;
}

const LANGUAGE_OPTIONS: Array<{
  id: SiteLanguage;
  nativeName: string;
  englishName: string;
  code: string;
}> = [
  { id: 'en', nativeName: 'English', englishName: 'English', code: 'EN' },
  { id: 'ru', nativeName: 'Русский', englishName: 'Russian', code: 'RU' },
  { id: 'es', nativeName: 'Español', englishName: 'Spanish', code: 'ES' },
  { id: 'uk', nativeName: 'Українська', englishName: 'Ukrainian', code: 'UK' },
  { id: 'zh', nativeName: '中文', englishName: 'Chinese', code: 'ZH' },
];

export function LanguageModal({
  currentLanguage,
  onSelectLanguage,
  onClose,
}: LanguageModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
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
            <Globe className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            <h2 id="language-modal-title" className="text-lg font-bold">
              Language
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close language menu"
            className="p-1.5 rounded-lg transition-colors cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-4">
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Choose a language for the site. Your choice applies immediately and stays saved in your
            browser.
          </p>

          <div className="flex flex-col gap-2">
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = currentLanguage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectLanguage(opt.id)}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg border shrink-0 flex items-center justify-center text-xs font-mono font-bold"
                      style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                        color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                      }}
                    >
                      {opt.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{opt.nativeName}</p>
                      <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {opt.englishName}
                      </p>
                    </div>
                  </div>

                  {active && (
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-label="Selected language"
                    />
                  )}
                </button>
              );
            })}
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
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
