import { useEffect } from 'react';
import {
  ChevronRight,
  Crown,
  Disc3,
  Globe,
  Info,
  Palette,
  Settings,
  X,
} from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { SiteLanguage, SiteTheme } from '../types/game';

interface SettingsModalProps {
  t: SiteTranslations;
  language: SiteLanguage;
  theme: SiteTheme;
  canSpinToday: boolean;
  chips: number;
  premiumUnlocked: boolean;
  onOpenLanguage: () => void;
  onOpenTheme: () => void;
  onOpenDailyWheel: () => void;
  onOpenPremium: () => void;
  onOpenAboutPremium: () => void;
  onClose: () => void;
}

export function SettingsModal({
  t,
  language,
  theme,
  canSpinToday,
  chips,
  premiumUnlocked,
  onOpenLanguage,
  onOpenTheme,
  onOpenDailyWheel,
  onOpenPremium,
  onOpenAboutPremium,
  onClose,
}: SettingsModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const items = [
    {
      id: 'language',
      icon: Globe,
      iconColor: 'var(--accent-text)',
      title: 'Language', // ALWAYS English per spec
      desc: t.settingsModal.languageDesc,
      status: language.toUpperCase(),
      onClick: () => {
        onClose();
        onOpenLanguage();
      },
    },
    {
      id: 'theme',
      icon: Palette,
      iconColor: 'var(--accent-text)',
      title: t.nav.themeBtn,
      desc: t.settingsModal.themeDesc,
      status: t.themes[theme].label,
      onClick: () => {
        onClose();
        onOpenTheme();
      },
    },
    {
      id: 'wheel',
      icon: Disc3,
      iconColor: 'var(--accent-text)',
      title: t.dailyWheel.menuBtn,
      desc: t.settingsModal.wheelDesc,
      status: canSpinToday ? t.dailyWheel.readyShort : `${chips} ${t.dailyWheel.chipsLabel}`,
      statusAccent: canSpinToday,
      onClick: () => {
        onClose();
        onOpenDailyWheel();
      },
    },
    {
      id: 'premium',
      icon: Crown,
      iconColor: 'var(--accent-secondary)',
      title: t.nav.premiumBtn,
      desc: t.settingsModal.premiumDesc,
      status: premiumUnlocked ? t.settingsModal.unlocked : t.settingsModal.locked,
      statusAccent: premiumUnlocked,
      onClick: () => {
        onClose();
        onOpenPremium();
      },
    },
    {
      id: 'about-premium',
      icon: Info,
      iconColor: 'var(--accent-text)',
      title: t.aboutPremium.menuBtn,
      desc: t.settingsModal.aboutPremiumDesc,
      status: '',
      onClick: () => {
        onClose();
        onOpenAboutPremium();
      },
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-modal rounded-2xl w-full max-w-lg max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden border"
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
            <Settings className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            <h2 id="settings-modal-title" className="text-lg font-bold">
              {t.nav.settingsBtn}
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

        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-4">
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t.settingsModal.intro}
          </p>

          <div className="flex flex-col gap-2.5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className="glass-control w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer hover:opacity-95"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-9 h-9 rounded-lg border shrink-0 flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: item.iconColor }} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{item.title}</p>
                      <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.status && (
                      <span
                        className="text-xs font-semibold whitespace-nowrap tabular-nums"
                        style={{
                          color: item.statusAccent ? 'var(--accent-text)' : 'var(--text-secondary)',
                        }}
                      >
                        {item.status}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                  </div>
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
              {t.settingsModal.done}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
