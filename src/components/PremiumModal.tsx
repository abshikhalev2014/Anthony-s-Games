import { useState } from 'react';
import {
  Check,
  Crown,
  Droplets,
  Eye,
  EyeOff,
  Gamepad2,
  Lock,
  Type,
  X,
} from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { SiteFont } from '../types/game';

interface PremiumModalProps {
  unlocked: boolean;
  premiumGamesUnlocked: boolean;
  currentFont: SiteFont;
  liquidGlass: boolean;
  t: SiteTranslations;
  onUnlock: () => void;
  onUnlockPremiumGames: () => void;
  onLock: () => void;
  onSelectFont: (font: SiteFont) => void;
  onToggleLiquidGlass: () => void;
  onClose: () => void;
}

const FONT_OPTIONS: Array<{
  id: SiteFont;
  name?: string;
  previewFamily: string;
}> = [
  { id: 'theme-default', previewFamily: 'inherit' },
  { id: 'plus-jakarta', name: 'Plus Jakarta Sans', previewFamily: '"Plus Jakarta Sans", sans-serif' },
  { id: 'outfit', name: 'Outfit', previewFamily: '"Outfit", sans-serif' },
  { id: 'bricolage', name: 'Bricolage Grotesque', previewFamily: '"Bricolage Grotesque", sans-serif' },
  { id: 'playfair', name: 'Playfair Display', previewFamily: '"Playfair Display", serif' },
  { id: 'fraunces', name: 'Fraunces', previewFamily: '"Fraunces", serif' },
  { id: 'chakra', name: 'Chakra Petch', previewFamily: '"Chakra Petch", sans-serif' },
  { id: 'oswald', name: 'Oswald', previewFamily: '"Oswald", sans-serif' },
  { id: 'cinzel', name: 'Cinzel', previewFamily: '"Cinzel", serif' },
  { id: 'jetbrains', name: 'JetBrains Mono', previewFamily: '"JetBrains Mono", monospace' },
];

export function PremiumModal({
  unlocked,
  premiumGamesUnlocked,
  currentFont,
  liquidGlass,
  t,
  onUnlock,
  onUnlockPremiumGames,
  onLock,
  onSelectFont,
  onToggleLiquidGlass,
  onClose,
}: PremiumModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === 'Quiz9154') {
      setError('');
      setPassword('');
      onUnlock();
    } else {
      setError(t.premiumModal.wrongPassword);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="premium-modal-title"
    >
      <div
        className={`glass-modal rounded-2xl w-full ${
          unlocked ? 'max-w-2xl' : 'max-w-md'
        } max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden border`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
          color: 'var(--text-primary)',
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-4 shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            {unlocked ? (
              <Crown className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            ) : (
              <Lock className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            )}
            <h2 id="premium-modal-title" className="text-lg font-bold">
              {unlocked ? t.premiumModal.menuTitle : t.premiumModal.unlockTitle}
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

        {/* Body */}
        {!unlocked ? (
          <form
            onSubmit={handlePasswordSubmit}
            className="p-5 sm:p-6 flex flex-col gap-4"
          >
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t.premiumModal.unlockSubtitle}
            </p>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="premium-password-input"
                className="text-xs font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.premiumModal.passwordLabel}
              </label>
              <div className="relative flex items-center">
                <input
                  id="premium-password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.premiumModal.passwordPlaceholder}
                  autoFocus
                  autoComplete="off"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    color: 'var(--text-primary)',
                    borderColor: error ? '#f43f5e' : 'var(--border-subtle)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? t.premiumModal.hidePasswordAria
                      : t.premiumModal.showPasswordAria
                  }
                  className="absolute right-2.5 p-1 rounded-md cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {error && (
                <p role="alert" className="text-xs font-medium text-rose-500 mt-0.5">
                  {error}
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="glass-control px-4 py-2 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {t.premiumModal.cancelBtn}
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                {t.premiumModal.unlockBtn}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-6">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.premiumModal.menuSubtitle}
            </p>

            {/* Option 1: Change Website Font */}
            <section
              aria-labelledby="premium-font-heading"
              className="flex flex-col gap-3 pb-5 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-start gap-2.5">
                <Type
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <div>
                  <h3 id="premium-font-heading" className="text-sm font-bold">
                    {t.premiumModal.fontTitle}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {t.premiumModal.fontDesc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FONT_OPTIONS.map((opt) => {
                  const active = currentFont === opt.id;
                  const label = opt.name || t.premiumModal.fontDefaultName;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectFont(opt.id)}
                      className="glass-control flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-8 h-8 rounded-lg border shrink-0 flex items-center justify-center text-sm font-bold"
                          style={{
                            fontFamily: opt.previewFamily,
                            backgroundColor: 'var(--bg-surface-alt)',
                            borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                            color: active ? 'var(--accent-text)' : 'var(--text-primary)',
                          }}
                          aria-hidden="true"
                        >
                          Aa
                        </span>
                        <span
                          className="text-xs font-semibold truncate"
                          style={{ fontFamily: opt.previewFamily }}
                        >
                          {label}
                        </span>
                      </div>
                      {active && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: 'var(--accent-text)' }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Option 2: Turn on Liquid Glass */}
            <section
              aria-labelledby="premium-glass-heading"
              className="flex flex-col gap-3 pb-5 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Droplets
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: 'var(--accent-text)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h3 id="premium-glass-heading" className="text-sm font-bold">
                      {t.premiumModal.glassTitle}
                    </h3>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {t.premiumModal.glassDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={liquidGlass}
                  onClick={onToggleLiquidGlass}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: liquidGlass ? 'var(--accent)' : 'var(--bg-surface-alt)',
                    color: liquidGlass ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    borderColor: liquidGlass ? 'var(--accent)' : 'var(--border-subtle)',
                    boxShadow: liquidGlass
                      ? 'inset 0 1px 0 rgba(255,255,255,0.45), 0 6px 18px rgba(0,0,0,0.18)'
                      : undefined,
                  }}
                >
                  <span
                    className="w-7 h-4 rounded-full relative transition-colors flex items-center px-0.5"
                    style={{
                      backgroundColor: liquidGlass
                        ? 'rgba(255,255,255,0.3)'
                        : 'var(--border-subtle)',
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-150"
                      style={{
                        transform: liquidGlass ? 'translateX(12px)' : 'translateX(0px)',
                      }}
                    />
                  </span>
                  <span>{liquidGlass ? t.premiumModal.glassOn : t.premiumModal.glassOff}</span>
                </button>
              </div>
            </section>

            {/* Option 3: Unlock Premium Games */}
            <section aria-labelledby="premium-games-heading" className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <Gamepad2
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <div>
                  <h3 id="premium-games-heading" className="text-sm font-bold">
                    {t.premiumModal.gamesTitle}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {t.premiumModal.gamesDesc}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onUnlockPremiumGames}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left cursor-pointer transition-all hover:opacity-95"
                style={{
                  backgroundColor: premiumGamesUnlocked ? 'var(--bg-surface-alt)' : 'var(--accent)',
                  borderColor: premiumGamesUnlocked ? 'var(--accent)' : 'var(--accent)',
                  color: premiumGamesUnlocked ? 'var(--text-primary)' : 'var(--accent-ink)',
                }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-bold">
                  {premiumGamesUnlocked ? (
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {premiumGamesUnlocked
                      ? t.premiumModal.gamesUnlockedBtn
                      : t.premiumModal.unlockGamesBtn}
                  </span>
                </span>
                <span
                  className="text-xs font-bold shrink-0 whitespace-nowrap"
                  style={{
                    color: premiumGamesUnlocked ? 'var(--accent-text)' : 'var(--accent-ink)',
                  }}
                >
                  {premiumGamesUnlocked
                    ? t.premiumModal.gamesUnlockedBadge
                    : t.premiumModal.unlockGamesAction}
                </span>
              </button>
            </section>

            {/* Footer actions */}
            <div
              className="pt-4 border-t flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={onLock}
                className="text-xs font-medium hover:underline cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.premiumModal.lockBtn}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                {t.premiumModal.done}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
