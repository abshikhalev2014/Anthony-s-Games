import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';

interface ChiptunePlayerProps {
  t: SiteTranslations;
  visible: boolean;
  onHide: () => void;
  onPlayingChange?: (playing: boolean) => void;
}

interface ChiptuneTrack {
  id: string;
  name: string;
  bpm: number;
  leadWave: OscillatorType;
  bassWave: OscillatorType;
  // MIDI note numbers (0 = rest) over 32 sixteenth-note steps
  lead: number[];
  arp: number[];
  bass: number[];
  snareSteps: number[];
  kickSteps: number[];
}

const TRACKS: ChiptuneTrack[] = [
  {
    id: 'neon-grid',
    name: 'Neon Grid Runner',
    bpm: 134,
    leadWave: 'square',
    bassWave: 'sawtooth',
    lead: [
      76, 0, 79, 0, 83, 0, 79, 76,
      74, 0, 78, 0, 81, 0, 78, 74,
      72, 0, 76, 0, 79, 0, 76, 72,
      71, 0, 74, 0, 78, 79, 78, 74,
    ],
    arp: [
      64, 67, 71, 67, 64, 67, 71, 67,
      62, 66, 69, 66, 62, 66, 69, 66,
      60, 64, 67, 64, 60, 64, 67, 64,
      59, 62, 66, 62, 59, 66, 71, 66,
    ],
    bass: [
      40, 40, 52, 40, 40, 40, 52, 40,
      38, 38, 50, 38, 38, 38, 50, 38,
      36, 36, 48, 36, 36, 36, 48, 36,
      35, 35, 47, 35, 38, 38, 50, 38,
    ],
    kickSteps: [0, 6, 8, 14, 16, 22, 24, 28],
    snareSteps: [4, 12, 20, 28, 30],
  },
  {
    id: 'chrome-alley',
    name: 'Chrome Alleyway',
    bpm: 122,
    leadWave: 'square',
    bassWave: 'square',
    lead: [
      73, 0, 0, 76, 80, 0, 78, 0,
      76, 0, 73, 0, 71, 0, 73, 0,
      73, 0, 0, 76, 81, 0, 80, 0,
      78, 0, 76, 75, 73, 0, 0, 0,
    ],
    arp: [
      61, 64, 68, 64, 61, 64, 68, 64,
      57, 61, 64, 61, 59, 63, 66, 63,
      61, 64, 68, 64, 57, 61, 64, 61,
      56, 61, 64, 61, 56, 60, 63, 60,
    ],
    bass: [
      37, 0, 37, 49, 37, 0, 37, 49,
      33, 0, 33, 45, 35, 0, 35, 47,
      37, 0, 37, 49, 33, 0, 33, 45,
      32, 0, 32, 44, 32, 32, 44, 35,
    ],
    kickSteps: [0, 8, 16, 24, 26],
    snareSteps: [4, 12, 20, 28],
  },
  {
    id: 'hyperdrive-7',
    name: 'Hyperdrive Sector 7',
    bpm: 146,
    leadWave: 'sawtooth',
    bassWave: 'square',
    lead: [
      81, 0, 84, 81, 88, 0, 84, 0,
      83, 81, 79, 0, 76, 0, 79, 81,
      84, 0, 88, 84, 91, 0, 88, 0,
      86, 84, 83, 81, 79, 0, 76, 0,
    ],
    arp: [
      69, 72, 76, 72, 69, 72, 76, 72,
      67, 71, 74, 71, 64, 67, 71, 67,
      65, 69, 72, 69, 65, 69, 72, 69,
      67, 71, 74, 71, 64, 68, 71, 68,
    ],
    bass: [
      45, 45, 57, 45, 45, 45, 57, 45,
      43, 43, 55, 43, 40, 40, 52, 40,
      41, 41, 53, 41, 41, 41, 53, 41,
      43, 43, 55, 43, 40, 40, 52, 40,
    ],
    kickSteps: [0, 4, 8, 12, 16, 20, 24, 28, 30],
    snareSteps: [4, 12, 20, 28],
  },
  {
    id: 'midnight-circuit',
    name: 'Midnight Circuit',
    bpm: 114,
    leadWave: 'triangle',
    bassWave: 'sawtooth',
    lead: [
      74, 0, 77, 0, 81, 0, 0, 79,
      77, 0, 74, 0, 72, 0, 74, 0,
      74, 0, 77, 0, 82, 0, 0, 81,
      79, 0, 77, 0, 76, 0, 72, 0,
    ],
    arp: [
      62, 65, 69, 65, 62, 65, 69, 65,
      58, 62, 65, 62, 60, 64, 67, 64,
      62, 65, 69, 65, 58, 62, 65, 62,
      57, 60, 64, 60, 60, 64, 67, 64,
    ],
    bass: [
      38, 0, 50, 38, 38, 0, 50, 38,
      34, 0, 46, 34, 36, 0, 48, 36,
      38, 0, 50, 38, 34, 0, 46, 34,
      33, 0, 45, 33, 36, 0, 48, 36,
    ],
    kickSteps: [0, 10, 16, 26],
    snareSteps: [8, 24],
  },
];

const VOLUME_STORAGE_KEY = 'anthonys_games_chiptune_volume';
const TRACK_STORAGE_KEY = 'anthonys_games_chiptune_track';

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function ChiptunePlayer({ t, visible, onHide, onPlayingChange }: ChiptunePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [trackIndex, setTrackIndex] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(TRACK_STORAGE_KEY));
      return Number.isInteger(saved) && saved >= 0 && saved < TRACKS.length ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
      return !Number.isNaN(saved) && saved >= 0 && saved <= 1 ? saved : 0.35;
    } catch {
      return 0.35;
    }
  });
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const nextStepTimeRef = useRef(0);
  const trackIndexRef = useRef(trackIndex);

  useEffect(() => {
    trackIndexRef.current = trackIndex;
    stepRef.current = 0;
    try {
      localStorage.setItem(TRACK_STORAGE_KEY, String(trackIndex));
    } catch {
      // Ignore storage error
    }
  }, [trackIndex]);

  useEffect(() => {
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // Ignore storage error
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const effective = muted ? 0 : volume * 0.45;
      masterGainRef.current.gain.setTargetAtTime(effective, audioCtxRef.current.currentTime, 0.02);
    }
  }, [volume, muted]);

  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  useEffect(() => {
    if (!visible) {
      setExpanded(false);
    }
  }, [visible]);

  useEffect(() => {
    return () => {
      if (schedulerRef.current) window.clearInterval(schedulerRef.current);
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  function ensureAudio(): AudioContext | null {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtxRef.current) {
      const ctx = new Ctx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 5400;

      const master = ctx.createGain();
      master.gain.value = muted ? 0 : volume * 0.45;

      filter.connect(master);
      master.connect(ctx.destination);

      // Short white noise buffer for 8-bit snare & hi-hat
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      noiseBufferRef.current = buffer;
      // Attach filter reference on master node for quick access
      (master as unknown as { _filter: BiquadFilterNode })._filter = filter;
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }

  function scheduleTone(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    time: number,
    dur: number,
    wave: OscillatorType,
    peakGain: number
  ) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(peakGain, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  function scheduleKick(ctx: AudioContext, dest: AudioNode, time: number) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.09);
    g.gain.setValueAtTime(0.45, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + 0.12);
  }

  function scheduleNoise(ctx: AudioContext, dest: AudioNode, time: number, isSnare: boolean) {
    if (!noiseBufferRef.current) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBufferRef.current;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = isSnare ? 1400 : 5600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(isSnare ? 0.18 : 0.065, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + (isSnare ? 0.09 : 0.035));
    src.connect(hp);
    hp.connect(g);
    g.connect(dest);
    src.start(time);
    src.stop(time + (isSnare ? 0.1 : 0.04));
  }

  function scheduleStep(ctx: AudioContext, time: number, step: number) {
    const master = masterGainRef.current as unknown as { _filter?: BiquadFilterNode } | null;
    const dest = master?._filter || masterGainRef.current;
    if (!dest) return;

    const track = TRACKS[trackIndexRef.current];
    const stepDur = 60 / track.bpm / 4; // 16th note
    const idx = step % 32;

    const leadMidi = track.lead[idx];
    if (leadMidi > 0) {
      scheduleTone(ctx, dest, midiToHz(leadMidi), time, stepDur * 1.45, track.leadWave, 0.16);
    }

    const arpMidi = track.arp[idx];
    if (arpMidi > 0) {
      scheduleTone(ctx, dest, midiToHz(arpMidi), time, stepDur * 0.72, 'triangle', 0.11);
    }

    const bassMidi = track.bass[idx];
    if (bassMidi > 0) {
      scheduleTone(ctx, dest, midiToHz(bassMidi), time, stepDur * 0.88, track.bassWave, 0.18);
    }

    if (track.kickSteps.includes(idx)) {
      scheduleKick(ctx, dest, time);
    }
    if (track.snareSteps.includes(idx)) {
      scheduleNoise(ctx, dest, time, true);
    } else if (idx % 2 === 1) {
      scheduleNoise(ctx, dest, time, false);
    }
  }

  function startPlayback() {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (schedulerRef.current) window.clearInterval(schedulerRef.current);

    nextStepTimeRef.current = ctx.currentTime + 0.04;
    schedulerRef.current = window.setInterval(() => {
      const currentCtx = audioCtxRef.current;
      if (!currentCtx) return;
      const track = TRACKS[trackIndexRef.current];
      const stepDur = 60 / track.bpm / 4;
      while (nextStepTimeRef.current < currentCtx.currentTime + 0.14) {
        scheduleStep(currentCtx, nextStepTimeRef.current, stepRef.current);
        nextStepTimeRef.current += stepDur;
        stepRef.current = (stepRef.current + 1) % 32;
      }
    }, 45);
    setIsPlaying(true);
  }

  function stopPlayback() {
    if (schedulerRef.current) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
    setIsPlaying(false);
  }

  function handleTogglePlay() {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  function handleStepTrack(delta: number) {
    setTrackIndex((prev) => (prev + delta + TRACKS.length) % TRACKS.length);
  }

  function handleHide() {
    setExpanded(false);
    onHide();
  }

  const currentTrack = TRACKS[trackIndex];

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 flex flex-col items-start gap-2.5 max-w-[calc(100vw-8.5rem)]">
      {expanded && (
        <section
          aria-label={t.musicPlayer.title}
          className="glass-modal w-[min(320px,calc(100vw-2rem))] rounded-2xl border overflow-hidden flex flex-col"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--surface-shadow)',
            color: 'var(--text-primary)',
          }}
        >
          <div
            className="px-4 py-3 border-b flex items-center justify-between gap-2"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Music className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="text-xs font-bold truncate">{t.musicPlayer.title}</h2>
                <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {t.musicPlayer.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={t.musicPlayer.collapseAria}
              className="p-1 rounded-lg cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 flex flex-col gap-1.5">
            {TRACKS.map((tr, idx) => {
              const active = idx === trackIndex;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => {
                    setTrackIndex(idx);
                    if (!isPlaying) startPlayback();
                  }}
                  className="glass-control flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left text-xs transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-text)' : 'var(--text-primary)',
                  }}
                >
                  <span className="font-semibold truncate">{tr.name}</span>
                  <span className="text-[11px] font-mono tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {tr.bpm} BPM
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="px-3.5 py-2.5 border-t flex items-center gap-2.5"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              aria-label={muted ? t.musicPlayer.unmuteAria : t.musicPlayer.muteAria}
              className="p-1 rounded-md cursor-pointer shrink-0"
              style={{ color: muted ? 'var(--text-muted)' : 'var(--accent-text)' }}
            >
              {muted || volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={muted ? 0 : volume}
              aria-label={t.musicPlayer.volumeAria}
              onChange={(e) => {
                const next = Number(e.target.value);
                setVolume(next);
                if (muted && next > 0) setMuted(false);
              }}
              className="flex-1 cursor-pointer accent-current"
              style={{ color: 'var(--accent)' }}
            />
            <span className="text-[11px] font-mono tabular-nums w-8 text-right" style={{ color: 'var(--text-muted)' }}>
              {Math.round((muted ? 0 : volume) * 100)}%
            </span>
          </div>
        </section>
      )}

      {/* Compact Floating Player Bar */}
      <div
        className="glass-modal inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isPlaying ? 'var(--accent)' : 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
          color: 'var(--text-primary)',
        }}
      >
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? t.musicPlayer.pauseAria : t.musicPlayer.playAria}
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-opacity hover:opacity-90"
          style={{
            backgroundColor: isPlaying ? 'var(--accent)' : 'var(--bg-surface-alt)',
            color: isPlaying ? 'var(--accent-ink)' : 'var(--accent-text)',
          }}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => handleStepTrack(-1)}
          aria-label={t.musicPlayer.prevAria}
          className="p-1 rounded-md cursor-pointer hidden sm:inline-flex hover:opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          <SkipBack className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="px-1.5 text-left min-w-0 max-w-[130px] sm:max-w-[165px] cursor-pointer"
        >
          <p className="text-xs font-bold leading-tight truncate">
            {currentTrack.name}
          </p>
          <p className="text-[10px] leading-tight truncate" style={{ color: isPlaying ? 'var(--accent-text)' : 'var(--text-muted)' }}>
            {isPlaying ? t.musicPlayer.playingState : t.musicPlayer.pausedState}
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleStepTrack(1)}
          aria-label={t.musicPlayer.nextAria}
          className="p-1 rounded-md cursor-pointer hidden sm:inline-flex hover:opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          <SkipForward className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={t.musicPlayer.expandAria}
          className="p-1 rounded-md cursor-pointer hover:opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleHide}
          aria-label={t.musicPlayer.hideAria}
          title={t.musicPlayer.hideAria}
          className="p-1 rounded-md cursor-pointer hover:opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
