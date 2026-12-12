import { ArrowRight, Disc3, Play, Search } from 'lucide-react';
import type { SiteTranslations } from '../i18n/translations';
import type { GameCategory, GameEntry, SiteTheme } from '../types/game';
import type { WalletState } from './DailyWheelModal';
import { GameCard } from './GameCard';

interface HomeScreenProps {
  theme: SiteTheme;
  t: SiteTranslations;
  games: GameEntry[];
  filteredGames: GameEntry[];
  featuredGame: GameEntry | null;
  recentGames: GameEntry[];
  category: GameCategory;
  search: string;
  hasCustomGames: boolean;
  canPlayPremium: boolean;
  wallet: WalletState;
  canSpinToday: boolean;
  loading: boolean;
  loadError: string;
  onSelectCategory: (cat: GameCategory) => void;
  onSearchChange: (value: string) => void;
  onPlayGame: (game: GameEntry) => void;
  onOpenDailyWheel: () => void;
  catalogRef: React.RefObject<HTMLElement | null>;
}

const CATEGORIES: GameCategory[] = ['All', 'Arcade', 'Puzzles', 'Board'];

export function HomeScreen({
  theme,
  t,
  games,
  filteredGames,
  featuredGame,
  recentGames,
  category,
  search,
  hasCustomGames,
  canPlayPremium,
  wallet,
  canSpinToday,
  loading,
  loadError,
  onSelectCategory,
  onSearchChange,
  onPlayGame,
  onOpenDailyWheel,
  catalogRef,
}: HomeScreenProps) {
  const copy = t.themes[theme];

  function scrollToLibrary() {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section
        aria-label="Welcome and featured game"
        className="glass-surface grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl p-6 md:p-8 border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-wide" style={{ color: 'var(--accent-text)' }}>
              {t.brandTitle} · {copy.edition} · {t.hero.playableTitles(games.length)}
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.headline}
            </h1>
            <p className="text-base leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              {featuredGame && (
                <button
                  type="button"
                  onClick={() => onPlayGame(featuredGame)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-xl transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  {t.hero.playBtn(featuredGame.title)}
                </button>
              )}
              <button
                type="button"
                onClick={scrollToLibrary}
                className="glass-control inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {t.hero.browseLibrary}
                <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenDailyWheel}
                className="glass-control inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  color: canSpinToday ? 'var(--accent-text)' : 'var(--text-primary)',
                  borderColor: canSpinToday ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                <Disc3 className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                <span>{t.dailyWheel.heroBtn}</span>
              </button>
            </div>

            <p className="text-xs font-medium tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {t.dailyWheel.walletSummary(wallet.chips, wallet.hintTokens, canSpinToday)}
            </p>

            <div
              className="pt-5 border-t grid grid-cols-3 gap-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--accent-text)' }}>
                  {games.length}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {t.hero.statGames}
                </p>
              </div>
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                  3
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {t.hero.statGenres}
                </p>
              </div>
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  100%
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {t.hero.statClientSide}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          {featuredGame ? (
            <button
              type="button"
              onClick={() => onPlayGame(featuredGame)}
              className="group relative w-full min-h-[280px] lg:h-full rounded-xl overflow-hidden border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-stage)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {featuredGame.thumbnail && (
                <img
                  src={featuredGame.thumbnail}
                  alt={`${featuredGame.title} featured artwork`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, var(--scrim-from) 0%, var(--scrim-via) 50%, transparent 100%)`,
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-200">
                    {t.hero.featured} · {t.categories[featuredGame.category]} · {featuredGame.players}
                  </p>
                  <h2 className="text-2xl font-bold text-white mt-1">{featuredGame.title}</h2>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                    {featuredGame.controls}
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg shrink-0 whitespace-nowrap transition-opacity group-hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {t.hero.launch}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ) : (
            <div
              className="w-full min-h-[280px] rounded-xl flex items-center justify-center text-sm"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-muted)',
              }}
            >
              {loading ? t.hero.loadingFeatured : t.hero.noFeatured}
            </div>
          )}
        </div>
      </section>

      {/* Recently Played Strip */}
      {recentGames.length > 0 && (
        <section aria-label={t.recent.heading} className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t.recent.heading}
            </h2>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.recent.subheading}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onPlayGame(game)}
                className="glass-surface flex items-center gap-4 p-3 rounded-xl border text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  className="w-20 h-15 rounded-lg overflow-hidden shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-stage)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {game.thumbnail && (
                    <img
                      src={game.thumbnail}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent-text)' }}>{t.categories[game.category]}</span> · {game.players}
                  </p>
                  <p className="text-sm font-bold truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>
                    {game.title}
                  </p>
                </div>
                <span className="text-xs font-bold shrink-0 pr-1" style={{ color: 'var(--accent-text)' }}>
                  {t.recent.play}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Full Library Grid */}
      <section ref={catalogRef} aria-label={t.library.heading} className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t.library.heading}
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {copy.librarySubhead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="glass-control flex items-center gap-1 p-1 border rounded-lg"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    }}
                  >
                    {t.categories[cat]}
                  </button>
                );
              })}
              {hasCustomGames && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('Custom')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: category === 'Custom' ? 'var(--accent)' : 'transparent',
                    color: category === 'Custom' ? 'var(--accent-ink)' : 'var(--text-secondary)',
                  }}
                >
                  {t.categories.Custom}
                </button>
              )}
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.library.searchPlaceholder}
                aria-label={t.library.searchAria}
                className="glass-control pl-9 pr-3 py-2 text-xs border rounded-lg w-48 focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div
            className="p-12 border rounded-2xl text-center text-sm"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            {t.library.loading}
          </div>
        ) : loadError ? (
          <div className="p-8 rounded-2xl border border-rose-500/40 bg-rose-950/30 text-sm text-rose-400">
            {t.library.loadError}
          </div>
        ) : filteredGames.length === 0 ? (
          <div
            className="p-10 border rounded-2xl text-center"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {t.library.noMatches}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold hover:underline cursor-pointer"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.library.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isActive={false}
                isLocked={Boolean(game.isPremium && !canPlayPremium)}
                t={t}
                onSelect={onPlayGame}
              />
            ))}
          </div>
        )}
      </section>

      {/* Architecture / How the Shelf Works */}
      <section
        aria-label={t.brandTitle}
        className="border-t pt-10 grid grid-cols-1 md:grid-cols-3 gap-8"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {t.features.step1Title}
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.features.step1Desc}
          </p>
        </div>
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {t.features.step2Title}
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.features.step2Desc}
          </p>
        </div>
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {t.features.step3Title}
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.features.step3Desc}
          </p>
        </div>
      </section>
    </div>
  );
}
