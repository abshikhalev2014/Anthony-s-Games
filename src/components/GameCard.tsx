import { useState } from 'react';
import { Crown, Gamepad2, Lock } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameEntry } from '../types/game';

interface GameCardProps {
  game: GameEntry;
  isActive: boolean;
  isLocked?: boolean;
  t: SiteTranslations;
  onSelect: (game: GameEntry) => void;
}

export function GameCard({
  game,
  isActive,
  isLocked = false,
  t,
  onSelect,
}: GameCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`glass-surface group flex flex-col rounded-xl border transition-all duration-150 overflow-hidden ${
        isLocked ? 'opacity-70 grayscale' : ''
      }`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
        boxShadow: isActive ? '0 0 0 2px var(--border-strong)' : undefined,
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(game)}
        className="text-left focus-visible:outline-none focus-visible:ring-2 flex-1 flex flex-col cursor-pointer"
      >
        <div
          className="relative w-full aspect-[4/3] overflow-hidden border-b"
          style={{
            backgroundColor: 'var(--bg-stage)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {game.thumbnail && !imgError ? (
            <img
              src={game.thumbnail}
              alt={`${game.title} cover artwork`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover transition-transform duration-200 ${
                isLocked ? 'opacity-65' : 'group-hover:scale-[1.03]'
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4">
              <Gamepad2 className="w-8 h-8" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
              <span className="text-sm font-semibold text-center text-white">{game.title}</span>
            </div>
          )}

          {game.isPremium && (
            <div
              className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border"
              style={{
                backgroundColor: isLocked ? 'rgba(15, 23, 42, 0.88)' : 'var(--accent)',
                borderColor: isLocked ? 'rgba(148, 163, 184, 0.45)' : 'var(--accent)',
                color: isLocked ? '#e2e8f0' : 'var(--accent-ink)',
              }}
            >
              {isLocked ? (
                <Lock className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Crown className="w-3 h-3" aria-hidden="true" />
              )}
              <span>{isLocked ? t.card.lockedBadge : t.card.premiumBadge}</span>
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--accent-text)' }}>{t.categories[game.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{game.players}</span>
            {isActive && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                  {t.card.playingNow}
                </span>
              </>
            )}
          </div>

          <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
            {game.title}
          </h3>

          <p className="text-sm leading-relaxed line-clamp-2 flex-1" style={{ color: 'var(--text-secondary)' }}>
            {game.description}
          </p>
        </div>
      </button>

      <div
        className="px-5 pb-4 pt-3 border-t flex items-center justify-between gap-3"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          onClick={() => onSelect(game)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            backgroundColor: isLocked
              ? 'var(--bg-surface-alt)'
              : isActive
                ? 'var(--accent-secondary)'
                : 'var(--accent)',
            color: isLocked
              ? 'var(--text-muted)'
              : isActive
                ? '#ffffff'
                : 'var(--accent-ink)',
            border: isLocked ? '1px solid var(--border-subtle)' : undefined,
          }}
        >
          {isLocked && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
          <span>
            {isLocked
              ? t.card.lockedPlay
              : isActive
                ? t.card.focusStage
                : t.card.playGame}
          </span>
        </button>

        <span className="text-xs font-mono truncate max-w-[160px]" style={{ color: 'var(--text-muted)' }}>
          {game.isPremium ? t.card.premiumBadge : 'iframe'}
        </span>
      </div>
    </article>
  );
}
