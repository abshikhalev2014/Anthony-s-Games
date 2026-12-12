import { useEffect, useRef, useState } from 'react';
import { Lightbulb, Maximize2, Minimize2, RotateCcw, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameEntry, SiteLanguage } from '../types/game';
import { parseIframeFromJson } from '../utils/iframeParser';

interface GameStageProps {
  game: GameEntry;
  t: SiteTranslations;
  language: SiteLanguage;
  hintTokens: number;
  onPrev: () => void;
  onNext: () => void;
  onConsumeHintToken: () => boolean;
  onOpenDailyWheel: () => void;
}

export function GameStage({
  game,
  t,
  language,
  hintTokens,
  onPrev,
  onNext,
  onConsumeHintToken,
  onOpenDailyWheel,
}: GameStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hintText, setHintText] = useState('');
  const [hintLoading, setHintLoading] = useState(false);

  const parsed = parseIframeFromJson(game.iframe, game.title);

  useEffect(() => {
    setHintText('');
    setHintLoading(false);
  }, [game.id]);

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

  async function handleRequestHint() {
    if (hintLoading) return;
    if (hintTokens <= 0) {
      onOpenDailyWheel();
      return;
    }

    setHintLoading(true);
    setHintText('');
    try {
      const res = await fetch('/api/anthony-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              text: `Give me 1 short, practical pro strategy hint for "${game.title}" in 2 sentences max.`,
            },
          ],
          language,
          activeGame: {
            title: game.title,
            category: game.category,
            controls: game.controls,
          },
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || t.stage.hintUnavailable);
      }
      if (onConsumeHintToken()) {
        setHintText(data.reply);
      }
    } catch {
      setHintText(game.controls);
    } finally {
      setHintLoading(false);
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

        <div className="flex flex-wrap items-center gap-2 shrink-0">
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
            onClick={() => void handleRequestHint()}
            disabled={hintLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums disabled:opacity-60"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              color: hintTokens > 0 ? 'var(--accent-secondary)' : 'var(--text-muted)',
              borderColor: hintTokens > 0 ? 'var(--border-strong)' : 'var(--border-subtle)',
            }}
          >
            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{hintLoading ? '...' : t.dailyWheel.stageHintBtn(hintTokens)}</span>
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

      {hintText && (
        <div
          className="px-5 py-2.5 border-b flex items-center justify-between gap-3 text-xs"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <p className="flex items-start gap-2">
            <Lightbulb className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
            <span>{hintText}</span>
          </p>
          <button
            type="button"
            onClick={() => setHintText('')}
            aria-label={t.jsonModal.closeAria}
            className="p-1 rounded-md cursor-pointer shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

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
