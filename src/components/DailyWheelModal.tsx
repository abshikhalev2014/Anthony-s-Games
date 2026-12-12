import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRightLeft, Coins, Disc3, Flame, Lightbulb, Sparkles, X } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';

export interface DailyWheelSlice {
  id: string;
  type: 'chips' | 'hints';
  amount: number;
  label: string;
  color: string;
  textColor: string;
  weight: number;
}

export interface WalletState {
  chips: number;
  hintTokens: number;
  lastSpinDate: string;
  streak: number;
  lastRewardType: 'chips' | 'hints' | null;
  lastRewardAmount: number;
}

interface DailyWheelModalProps {
  wallet: WalletState;
  canSpinToday: boolean;
  t: SiteTranslations;
  onGrantReward: (type: 'chips' | 'hints', amount: number) => void;
  onExchangeChips: () => void;
  onClose: () => void;
}

const SLICE_COLORS = [
  { bg: '#d97706', fg: '#ffffff' },
  { bg: '#0284c7', fg: '#ffffff' },
  { bg: '#059669', fg: '#ffffff' },
  { bg: '#7c3aed', fg: '#ffffff' },
  { bg: '#f59e0b', fg: '#0f172a' },
  { bg: '#e11d48', fg: '#ffffff' },
  { bg: '#4f46e5', fg: '#ffffff' },
  { bg: '#fbbf24', fg: '#0f172a' },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeWedge(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

function getMsUntilMidnight(): number {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return Math.max(0, next.getTime() - now.getTime());
}

function formatCountdown(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function DailyWheelModal({
  wallet,
  canSpinToday,
  t,
  onGrantReward,
  onExchangeChips,
  onClose,
}: DailyWheelModalProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [justWon, setJustWon] = useState<{ type: 'chips' | 'hints'; amount: number } | null>(null);
  const [countdownMs, setCountdownMs] = useState(() => getMsUntilMidnight());

  const audioCtxRef = useRef<AudioContext | null>(null);
  const spinTimeoutRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  const slices: DailyWheelSlice[] = useMemo(
    () => [
      { id: 'c50', type: 'chips', amount: 50, label: '+50', color: SLICE_COLORS[0].bg, textColor: SLICE_COLORS[0].fg, weight: 20 },
      { id: 'h1', type: 'hints', amount: 1, label: '+1 Hint', color: SLICE_COLORS[1].bg, textColor: SLICE_COLORS[1].fg, weight: 18 },
      { id: 'c100', type: 'chips', amount: 100, label: '+100', color: SLICE_COLORS[2].bg, textColor: SLICE_COLORS[2].fg, weight: 18 },
      { id: 'h2', type: 'hints', amount: 2, label: '+2 Hints', color: SLICE_COLORS[3].bg, textColor: SLICE_COLORS[3].fg, weight: 14 },
      { id: 'c150', type: 'chips', amount: 150, label: '+150', color: SLICE_COLORS[4].bg, textColor: SLICE_COLORS[4].fg, weight: 12 },
      { id: 'h3', type: 'hints', amount: 3, label: '+3 Hints', color: SLICE_COLORS[5].bg, textColor: SLICE_COLORS[5].fg, weight: 8 },
      { id: 'c250', type: 'chips', amount: 250, label: '+250', color: SLICE_COLORS[6].bg, textColor: SLICE_COLORS[6].fg, weight: 7 },
      { id: 'c500', type: 'chips', amount: 500, label: '+500 ★', color: SLICE_COLORS[7].bg, textColor: SLICE_COLORS[7].fg, weight: 3 },
    ],
    []
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdownMs(getMsUntilMidnight());
    }, 1000);
    return () => {
      window.clearInterval(id);
      if (spinTimeoutRef.current) window.clearTimeout(spinTimeoutRef.current);
      if (tickIntervalRef.current) window.clearInterval(tickIntervalRef.current);
    };
  }, []);

  function playTone(freq: number, dur = 0.04, type: OscillatorType = 'triangle', vol = 0.04) {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && Ctx) {
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') void ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // Ignore audio failures when autoplay blocked
    }
  }

  function pickWeightedIndex(): number {
    const total = slices.reduce((acc, s) => acc + s.weight, 0);
    let r = Math.random() * total;
    for (let i = 0; i < slices.length; i++) {
      r -= slices[i].weight;
      if (r <= 0) return i;
    }
    return 0;
  }

  function handleSpin() {
    if (!canSpinToday || spinning) return;
    const winIdx = pickWeightedIndex();
    const chosen = slices[winIdx];
    const sliceAngle = 360 / slices.length; // 45
    const targetMod = (360 - winIdx * sliceAngle) % 360;
    const jitter = (Math.random() - 0.5) * 22; // Stay well inside +-22.5deg wedge
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 360 * 6 + delta + jitter;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const durationMs = reducedMotion ? 120 : 4200;

    setSpinning(true);
    setJustWon(null);
    setRotation(nextRotation);
    playTone(480, 0.07, 'sine', 0.05);

    if (!reducedMotion) {
      let tickCount = 0;
      tickIntervalRef.current = window.setInterval(() => {
        tickCount += 1;
        if (tickCount < 24) {
          playTone(620 - tickCount * 10, 0.025, 'triangle', 0.025);
        }
      }, 150);
    }

    spinTimeoutRef.current = window.setTimeout(() => {
      if (tickIntervalRef.current) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
      setSpinning(false);
      setJustWon({ type: chosen.type, amount: chosen.amount });
      onGrantReward(chosen.type, chosen.amount);
      playTone(523.25, 0.14, 'triangle', 0.06);
      window.setTimeout(() => playTone(659.25, 0.16, 'triangle', 0.06), 90);
      window.setTimeout(() => playTone(783.99, 0.22, 'sine', 0.06), 180);
    }, durationMs);
  }

  const displayedReward = justWon || (
    !canSpinToday && wallet.lastRewardType
      ? { type: wallet.lastRewardType, amount: wallet.lastRewardAmount }
      : null
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-wheel-title"
    >
      <div
        className="glass-modal rounded-2xl w-full max-w-xl max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden border"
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
            <Disc3 className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
            <h2 id="daily-wheel-title" className="text-lg font-bold">
              {t.dailyWheel.title}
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
        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-5">
          <p className="text-xs leading-relaxed text-center" style={{ color: 'var(--text-secondary)' }}>
            {t.dailyWheel.subtitle}
          </p>

          {/* Wallet & Streak Strip (unboxed clean metrics) */}
          <div
            className="grid grid-cols-3 gap-3 py-3 border-y text-center"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <p className="text-[11px] font-semibold flex items-center justify-center gap-1" style={{ color: 'var(--text-muted)' }}>
                <Coins className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                <span>{t.dailyWheel.chipsLabel}</span>
              </p>
              <p className="text-xl font-bold tabular-nums mt-0.5" style={{ color: 'var(--accent-text)' }}>
                {wallet.chips}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold flex items-center justify-center gap-1" style={{ color: 'var(--text-muted)' }}>
                <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
                <span>{t.dailyWheel.hintsLabel}</span>
              </p>
              <p className="text-xl font-bold tabular-nums mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                {wallet.hintTokens}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold flex items-center justify-center gap-1" style={{ color: 'var(--text-muted)' }}>
                <Flame className="w-3.5 h-3.5" style={{ color: 'var(--text-primary)' }} aria-hidden="true" />
                <span>{t.dailyWheel.streakLabel}</span>
              </p>
              <p className="text-xl font-bold tabular-nums mt-0.5" style={{ color: 'var(--text-primary)' }}>
                {t.dailyWheel.streakDays(wallet.streak)}
              </p>
            </div>
          </div>

          {/* Wheel */}
          <div className="relative mx-auto w-[270px] h-[270px] sm:w-[300px] sm:h-[300px] flex items-center justify-center">
            {/* Top Pointer */}
            <div
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 drop-shadow-md"
              aria-hidden="true"
            >
              <svg width="26" height="24" viewBox="0 0 26 24">
                <polygon
                  points="13,22 2,2 24,2"
                  fill="var(--accent)"
                  stroke="var(--bg-surface)"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            <div
              className="w-full h-full rounded-full p-1.5 border-4"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-stage)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
              }}
            >
              <svg
                viewBox="0 0 300 300"
                className="w-full h-full block"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? 'transform 4.2s cubic-bezier(0.12, 0.85, 0.14, 1)'
                    : undefined,
                }}
              >
                {slices.map((slice, idx) => {
                  const step = 360 / slices.length;
                  const startAngle = idx * step - step / 2;
                  const endAngle = startAngle + step;
                  const midAngle = idx * step;
                  return (
                    <g key={slice.id}>
                      <path
                        d={describeWedge(150, 150, 146, startAngle, endAngle)}
                        fill={slice.color}
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="1.5"
                      />
                      <g transform={`rotate(${midAngle} 150 150)`}>
                        <text
                          x="150"
                          y="46"
                          textAnchor="middle"
                          fill={slice.textColor}
                          fontSize="13"
                          fontWeight="800"
                          fontFamily="system-ui, sans-serif"
                        >
                          {slice.label}
                        </text>
                        <text
                          x="150"
                          y="65"
                          textAnchor="middle"
                          fill={slice.textColor}
                          fontSize="10"
                          fontWeight="700"
                          opacity="0.9"
                          fontFamily="system-ui, sans-serif"
                        >
                          {slice.type === 'chips' ? t.dailyWheel.sliceChips : t.dailyWheel.sliceHints}
                        </text>
                      </g>
                    </g>
                  );
                })}
                <circle cx="150" cy="150" r="34" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
              </svg>
            </div>

            {/* Center Spin Trigger */}
            <button
              type="button"
              onClick={handleSpin}
              disabled={!canSpinToday || spinning}
              aria-label={t.dailyWheel.spinBtn}
              className="absolute z-10 w-16 h-16 rounded-full font-extrabold text-xs tracking-wide transition-transform active:scale-95 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shadow-lg"
              style={{
                backgroundColor: canSpinToday ? 'var(--accent)' : 'var(--bg-surface-alt)',
                color: canSpinToday ? 'var(--accent-ink)' : 'var(--text-muted)',
                border: '2px solid var(--bg-surface)',
              }}
            >
              {spinning ? '...' : t.dailyWheel.spinShort}
            </button>
          </div>

          {/* Outcome / Cooldown Banner */}
          <div className="text-center flex flex-col items-center gap-2">
            {displayedReward ? (
              <div className="flex flex-col items-center gap-1">
                <p className="text-sm font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-text)' }}>
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {displayedReward.type === 'chips'
                      ? t.dailyWheel.wonChips(displayedReward.amount)
                      : t.dailyWheel.wonHints(displayedReward.amount)}
                  </span>
                </p>
                {!canSpinToday && (
                  <p className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {t.dailyWheel.nextSpinIn(formatCountdown(countdownMs))}
                  </p>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSpin}
                disabled={!canSpinToday || spinning}
                className="px-6 py-2.5 text-sm font-bold rounded-xl transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                {spinning ? t.dailyWheel.spinningBtn : t.dailyWheel.spinBtn}
              </button>
            )}
          </div>

          {/* Exchange & Footer */}
          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={onExchangeChips}
              disabled={wallet.chips < 100 || spinning}
              className="glass-control inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
              <span>{t.dailyWheel.exchangeBtn}</span>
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
              {t.dailyWheel.done}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
