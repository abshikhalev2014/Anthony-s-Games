import { useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameEntry } from '../types/game';
import { parseIframeFromJson } from '../utils/iframeParser';

interface GameStageProps {
  game: GameEntry;
  t: SiteTranslations;
  onPrev: () => void;
  onNext: () => void;
}

export function GameStage({ game, t, onPrev, onNext }: GameStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const parsed = parseIframeFromJson(game.iframe, game.title);

  async function toggleFullscreen() {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen unavailable in restricted iframe preview
    }
  }

  return (
    <section
      aria-label="Active game stage"
      className="glass-surface rounded-2xl overflow-hidden border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--surface-shadow)',
      }}
    >
      <div
        className="px-5 py-4 border-b flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--accent-text)' }}>{t.categories[game.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{game.players}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight truncate" style={{ color: 'var(--text-primary)' }}>
            {game.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            aria-label={t.stage.prev}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              color: 'var(--text-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <ChevronLeft className="w-4 h-4" />
            {t.stage.prev}
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={t.stage.next}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              color: 'var(--text-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {t.stage.next}
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              color: 'var(--text-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.stage.reload}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                {t.stage.exitFull}
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                {t.stage.fullscreen}
              </>
            )}
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="w-full flex items-center justify-center"
        style={{ backgroundColor: 'var(--bg-stage)' }}
      >
        {parsed ? (
          <iframe
            key={`${game.id}-${reloadKey}`}
            src={parsed.src}
            title={parsed.title}
            allow={parsed.allow}
            loading={parsed.loading}
            sandbox={parsed.sandbox}
            allowFullScreen={parsed.allowFullScreen}
            className="w-full h-[460px] md:h-[540px] border-0 block"
            style={{ backgroundColor: 'var(--bg-stage)' }}
          />
        ) : (
          <div className="w-full h-[460px] flex flex-col items-center justify-center text-slate-300 p-6 text-center">
            <p className="text-base font-semibold text-white">{t.stage.invalidTitle}</p>
            <p className="text-sm text-slate-400 mt-1">{t.stage.invalidDesc}</p>
          </div>
        )}
      </div>

      <div
        className="px-5 py-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
        style={{
          backgroundColor: 'var(--bg-surface-alt)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        <p>
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t.stage.controlsLabel}
          </span>{' '}
          {game.controls}
        </p>
        <code className="font-mono text-[11px] truncate max-w-full" style={{ color: 'var(--accent-text)' }}>
          {parsed?.src || game.id}
        </code>
      </div>
    </section>
  );
}
