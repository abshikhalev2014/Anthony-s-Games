import { ArrowRight, Play, Search } from 'lucide-react';
import type { GameCategory, GameEntry, SiteTheme } from '../types/game';
import { GameCard } from './GameCard';

interface HomeScreenProps {
  theme: SiteTheme;
  games: GameEntry[];
  filteredGames: GameEntry[];
  featuredGame: GameEntry | null;
  recentGames: GameEntry[];
  category: GameCategory;
  search: string;
  hasCustomGames: boolean;
  loading: boolean;
  loadError: string;
  onSelectCategory: (cat: GameCategory) => void;
  onSearchChange: (value: string) => void;
  onPlayGame: (game: GameEntry) => void;
  onOpenJson: () => void;
  catalogRef: React.RefObject<HTMLElement | null>;
}

const CATEGORIES: GameCategory[] = ['All', 'Arcade', 'Puzzles', 'Board'];

const THEME_COPY: Record<
  SiteTheme,
  {
    edition: string;
    headline: string;
    subtitle: string;
    librarySubhead: string;
  }
> = {
  cyberpunk: {
    edition: 'Neon Arcade Grid',
    headline: 'High-voltage browser games, ready in one click',
    subtitle:
      'Jack into classic arcade hits, 3D street action, and sharp logic puzzles—all running live in your browser.',
    librarySubhead: 'Pick any title from the neon grid to launch it straight onto the stage.',
  },
  christmas: {
    edition: 'Holiday Winter Edition',
    headline: 'Cozy holiday games by the winter fire',
    subtitle:
      'Settle in with snowy arcade classics, festive tabletop challenges, and wintertime favorites—ready in one click.',
    librarySubhead: 'Unwrap any title below to launch it onto the winter stage.',
  },
  fall: {
    edition: 'Autumn Harvest Edition',
    headline: 'Crisp autumn games for cozy afternoons',
    subtitle:
      'Enjoy timeless arcade favorites, warm tabletop boards, and thoughtful puzzles built for relaxed fall sessions.',
    librarySubhead: 'Pick any title below to kick off a crisp autumn round.',
  },
  summer: {
    edition: 'Sunny Coast Edition',
    headline: 'Fast, sunny arcade games for summer days',
    subtitle:
      'Dive into bright action hits, quick-play puzzles, and beach-day classics—instant fun in a single click.',
    librarySubhead: 'Jump into any title below for an instant summer session.',
  },
  halloween: {
    edition: 'Midnight Spooky Edition',
    headline: 'After-dark games for haunted late nights',
    subtitle:
      'Step into shadowy arcade thrills, eerie board duels, and midnight puzzles lurking inside your browser.',
    librarySubhead: 'Choose any title below—if you dare—to launch it onto the dark stage.',
  },
};

export function HomeScreen({
  theme,
  games,
  filteredGames,
  featuredGame,
  recentGames,
  category,
  search,
  hasCustomGames,
  loading,
  loadError,
  onSelectCategory,
  onSearchChange,
  onPlayGame,
  onOpenJson,
  catalogRef,
}: HomeScreenProps) {
  const copy = THEME_COPY[theme];

  function scrollToLibrary() {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section
        aria-label="Welcome and featured game"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl p-6 md:p-8 border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-wide" style={{ color: 'var(--accent-text)' }}>
              Anthony&apos;s Games · {copy.edition} · {games.length} Playable Titles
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
                  Play {featuredGame.title}
                </button>
              )}
              <button
                type="button"
                onClick={scrollToLibrary}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                Browse Library
                <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
              </button>
            </div>

            <div
              className="pt-5 border-t grid grid-cols-3 gap-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--accent-text)' }}>
                  {games.length}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  HTML/JS Games
                </p>
              </div>
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--accent-secondary)' }}>
                  3
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Genres
                </p>
              </div>
              <div>
                <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  100%
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Client-Side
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
                    Featured · {featuredGame.category} · {featuredGame.players}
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
                  Launch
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
              {loading ? 'Loading featured game...' : 'No featured game available'}
            </div>
          )}
        </div>
      </section>

      {/* Recently Played Strip */}
      {recentGames.length > 0 && (
        <section aria-label="Recently played" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Jump Back In
            </h2>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Recently opened
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onPlayGame(game)}
                className="flex items-center gap-4 p-3 rounded-xl border text-left transition-colors cursor-pointer"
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
                    <span style={{ color: 'var(--accent-text)' }}>{game.category}</span> · {game.players}
                  </p>
                  <p className="text-sm font-bold truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>
                    {game.title}
                  </p>
                </div>
                <span className="text-xs font-bold shrink-0 pr-1" style={{ color: 'var(--accent-text)' }}>
                  Play
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Full Library Grid */}
      <section ref={catalogRef} aria-label="Game library" className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              All Games
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {copy.librarySubhead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-1 p-1 border rounded-lg"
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
                    {cat}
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
                  Custom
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
                placeholder="Filter games..."
                aria-label="Filter games"
                className="pl-9 pr-3 py-2 text-xs border rounded-lg w-48 focus:outline-none focus:ring-2"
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
            Loading games catalog...
          </div>
        ) : loadError ? (
          <div className="p-8 rounded-2xl border border-rose-500/40 bg-rose-950/30 text-sm text-rose-400">
            {loadError}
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
              No games match your filter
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
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isActive={false}
                onSelect={onPlayGame}
              />
            ))}
          </div>
        )}
      </section>

      {/* Architecture / How the Shelf Works */}
      <section
        aria-label="How Anthony's Games works"
        className="border-t pt-10 grid grid-cols-1 md:grid-cols-3 gap-8"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            01. Standalone Files
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Each title lives in its own folder with dedicated HTML, CSS, and JavaScript files so
            gameplay stays fast and self-contained.
          </p>
        </div>
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            02. Iframe JSON Catalog
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Every game entry stores its embed iframe inside{' '}
            <button
              type="button"
              onClick={onOpenJson}
              className="font-mono text-xs hover:underline cursor-pointer"
              style={{ color: 'var(--accent-text)' }}
            >
              games.json
            </button>{' '}
            and renders directly on the stage when selected.
          </p>
        </div>
        <div>
          <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            03. Instant Switching
          </h3>
          <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Move between arcade classics, number puzzles, and tabletop boards seamlessly inside
            your browser.
          </p>
        </div>
      </section>
    </div>
  );
}
