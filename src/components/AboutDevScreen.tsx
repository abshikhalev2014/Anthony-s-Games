import { ArrowLeft, ExternalLink, Gamepad2, User, Youtube } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';

interface AboutDevScreenProps {
  t: SiteTranslations;
  gamesCount: number;
  onBackHome: () => void;
}

export function AboutDevScreen({ t, gamesCount, onBackHome }: AboutDevScreenProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="glass-control inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ArrowLeft className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
          {t.stage.backToHome}
        </button>
      </div>

      <section
        aria-labelledby="about-dev-heading"
        className="glass-surface rounded-2xl p-6 md:p-10 border flex flex-col gap-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.aboutDev.kicker}</span>
          </div>

          <h1
            id="about-dev-heading"
            className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.aboutDev.heading}
          </h1>
        </div>

        <div
          className="glass-control rounded-xl p-6 md:p-8 border"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <p
            className="text-base md:text-lg leading-relaxed font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            This game website, dedicated to all of the gamers at school, who can play it through
            FERN and TUNG TUNG, and much more proxies was actually made by your fellow classmate,
            Anthony Shikhalev! (Theodore, I'll add Roblox probably later) and also, to all of you
            guys, SUBSCRIBE to Cookie Man @SwimmingSkillz on YT.COM for more games!
          </p>
        </div>

        <div
          className="pt-6 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.youtube.com/@SwimmingSkillz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-xl transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              <span>{t.aboutDev.subscribeBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onBackHome}
              className="glass-control inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-primary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <Gamepad2 className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
              <span>{t.aboutDev.browseBtn(gamesCount)}</span>
            </button>
          </div>

          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Anthony Shikhalev · @SwimmingSkillz
          </span>
        </div>
      </section>
    </div>
  );
}
