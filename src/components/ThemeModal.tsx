import { Check, Palette, X } from 'lucide-react';
import type { SiteTheme } from '../types/game';

interface ThemeModalProps {
  currentTheme: SiteTheme;
  onSelectTheme: (theme: SiteTheme) => void;
  onClose: () => void;
}

const THEME_OPTIONS: Array<{
  id: SiteTheme;
  label: string;
  desc: string;
  bg: string;
  accent: string;
  secondary: string;
}> = [
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    desc: 'Obsidian grid with electric cyan & magenta',
    bg: '#07080f',
    accent: '#22d3ee',
    secondary: '#e879f9',
  },
  {
    id: 'christmas',
    label: 'Christmas',
    desc: 'Winter ivory with holly red & pine',
    bg: '#f4f7f4',
    accent: '#b91c1c',
    secondary: '#15803d',
  },
  {
    id: 'fall',
    label: 'Fall',
    desc: 'Warm parchment with harvest amber & maple',
    bg: '#fbf6ee',
    accent: '#b45309',
    secondary: '#9a3412',
  },
  {
    id: 'summer',
    label: 'Summer',
    desc: 'Bright coastal sky with ocean blue & gold',
    bg: '#eff8fd',
    accent: '#0284c7',
    secondary: '#d97706',
  },
  {
    id: 'halloween',
    label: 'Halloween',
    desc: 'Midnight plum with pumpkin & violet',
    bg: '#0b0713',
    accent: '#f97316',
    secondary: '#c084fc',
  },
];

export function ThemeModal({ currentTheme, onSelectTheme, onClose }: ThemeModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
    >
      <div
        className="rounded-2xl w-full max-w-xl max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden border"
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
            <Palette className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            <h2 id="theme-modal-title" className="text-lg font-bold">
              Choose Theme
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg transition-colors cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-4">
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Pick a look for Anthony&apos;s Games. Your choice applies right away and stays saved in
            your browser.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {THEME_OPTIONS.map((opt) => {
              const active = currentTheme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectTheme(opt.id)}
                  className="flex items-center justify-between gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-7 h-7 rounded-lg border shrink-0 flex items-center justify-center gap-0.5"
                      style={{
                        backgroundColor: opt.bg,
                        borderColor: opt.accent,
                      }}
                      aria-hidden="true"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: opt.accent }}
                      />
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: opt.secondary }}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{opt.label}</p>
                      <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {opt.desc}
                      </p>
                    </div>
                  </div>

                  {active && (
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-label="Selected theme"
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
