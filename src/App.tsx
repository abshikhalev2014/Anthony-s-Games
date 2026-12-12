import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Crown, Disc3, Globe, Palette, Settings } from 'lucide-react';
import { AboutDevScreen } from './components/AboutDevScreen';
import { AnthonyAIChat } from './components/AnthonyAIChat';
import { DailyWheelModal, type WalletState } from './components/DailyWheelModal';
import { GameCard } from './components/GameCard';
import { GameStage } from './components/GameStage';
import { HomeScreen } from './components/HomeScreen';
import { LanguageModal } from './components/LanguageModal';
import { PremiumModal } from './components/PremiumModal';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { ThemeModal } from './components/ThemeModal';
import { getLocalizedGame, TRANSLATIONS } from './i18n/translations';
import type {
  GameCategory,
  GameEntry,
  GamesCatalog,
  SiteFont,
  SiteLanguage,
  SiteTheme,
} from './types/game';

const CUSTOM_GAMES_KEY = 'anthonys_games_custom_games';
const RECENT_GAMES_KEY = 'anthonys_games_recent_ids';
const THEME_STORAGE_KEY = 'anthonys_games_theme';
const LANGUAGE_STORAGE_KEY = 'anthonys_games_language';
const PREMIUM_UNLOCKED_KEY = 'anthonys_games_premium_unlocked';
const PREMIUM_GAMES_UNLOCKED_KEY = 'anthonys_games_premium_games_unlocked';
const FONT_STORAGE_KEY = 'anthonys_games_font';
const LIQUID_GLASS_KEY = 'anthonys_games_liquid_glass';
const WALLET_STORAGE_KEY = 'anthonys_games_wallet';

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_WALLET: WalletState = {
  chips: 0,
  hintTokens: 1,
  lastSpinDate: '',
  streak: 0,
  lastRewardType: null,
  lastRewardAmount: 0,
};
const VALID_THEMES: SiteTheme[] = ['cyberpunk', 'christmas', 'fall', 'summer', 'halloween'];
const VALID_LANGUAGES: SiteLanguage[] = ['en', 'ru', 'es', 'uk', 'zh'];
const VALID_FONTS: SiteFont[] = [
  'theme-default',
  'plus-jakarta',
  'outfit',
  'bricolage',
  'playfair',
  'fraunces',
  'chakra',
  'oswald',
  'cinzel',
  'jetbrains',
];

export default function App() {
  const [baseGames, setBaseGames] = useState<GameEntry[]>([]);
  const [customGames] = useState<GameEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_GAMES_KEY);
      return saved ? (JSON.parse(saved) as GameEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_GAMES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [theme, setTheme] = useState<SiteTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as SiteTheme | null;
      return saved && VALID_THEMES.includes(saved) ? saved : 'cyberpunk';
    } catch {
      return 'cyberpunk';
    }
  });
  const [language, setLanguage] = useState<SiteLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as SiteLanguage | null;
      return saved && VALID_LANGUAGES.includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [premiumUnlocked, setPremiumUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PREMIUM_UNLOCKED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [premiumGamesUnlocked, setPremiumGamesUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PREMIUM_GAMES_UNLOCKED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [font, setFont] = useState<SiteFont>(() => {
    try {
      const saved = localStorage.getItem(FONT_STORAGE_KEY) as SiteFont | null;
      return saved && VALID_FONTS.includes(saved) ? saved : 'theme-default';
    } catch {
      return 'theme-default';
    }
  });
  const [liquidGlass, setLiquidGlass] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LIQUID_GLASS_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [wallet, setWallet] = useState<WalletState>(() => {
    try {
      const saved = localStorage.getItem(WALLET_STORAGE_KEY);
      return saved ? { ...DEFAULT_WALLET, ...(JSON.parse(saved) as Partial<WalletState>) } : DEFAULT_WALLET;
    } catch {
      return DEFAULT_WALLET;
    }
  });

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [view, setView] = useState<'home' | 'play' | 'about'>('home');
  const [activeId, setActiveId] = useState<string>('');
  const [category, setCategory] = useState<GameCategory>('All');
  const [search, setSearch] = useState('');

  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showDailyWheelModal, setShowDailyWheelModal] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  const catalogSectionRef = useRef<HTMLElement | null>(null);
  const settingsMenuRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle(t.themes[theme].label);
  }, [language, theme, t]);

  useEffect(() => {
    if (font === 'theme-default') {
      document.documentElement.removeAttribute('data-font');
    } else {
      document.documentElement.setAttribute('data-font', font);
    }
    localStorage.setItem(FONT_STORAGE_KEY, font);
  }, [font]);

  useEffect(() => {
    document.documentElement.setAttribute('data-liquid-glass', liquidGlass ? 'true' : 'false');
    localStorage.setItem(LIQUID_GLASS_KEY, liquidGlass ? 'true' : 'false');
  }, [liquidGlass]);

  useEffect(() => {
    localStorage.setItem(PREMIUM_UNLOCKED_KEY, premiumUnlocked ? 'true' : 'false');
  }, [premiumUnlocked]);

  useEffect(() => {
    localStorage.setItem(PREMIUM_GAMES_UNLOCKED_KEY, premiumGamesUnlocked ? 'true' : 'false');
  }, [premiumGamesUnlocked]);

  useEffect(() => {
    localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(wallet));
  }, [wallet]);

  const todayDateKey = getLocalDateKey();
  const canSpinToday = wallet.lastSpinDate !== todayDateKey;

  const canPlayPremium = premiumUnlocked && premiumGamesUnlocked;

  useEffect(() => {
    if (!showSettingsMenu) return;
    function handleOutsideClick(e: MouseEvent) {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setShowSettingsMenu(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setShowSettingsMenu(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showSettingsMenu]);

  useEffect(() => {
    let cancelled = false;
    async function loadCatalog() {
      const base = import.meta.env.BASE_URL || './';
      try {
        const res = await fetch(`${base}games.json`, { cache: 'no-store' });
        if (res.ok) {
          const contentType = res.headers.get('content-type') || '';
          if (!contentType.includes('text/html')) {
            const data = (await res.json()) as GamesCatalog;
            if (Array.isArray(data.games)) return data.games;
          }
        }
      } catch {
        // Fall through to raw repo root path
      }

      const fallbackRes = await fetch('./public/games.json', { cache: 'no-store' });
      if (!fallbackRes.ok) throw new Error('Unable to load games.json');
      const fallbackData = (await fallbackRes.json()) as GamesCatalog;
      const rawGames = Array.isArray(fallbackData.games) ? fallbackData.games : [];
      return rawGames.map((g) => ({
        ...g,
        iframe: g.iframe.replace(/src=(["'])\.\/games\//g, 'src=$1./public/games/'),
      }));
    }

    loadCatalog()
      .then((list) => {
        if (cancelled) return;
        setBaseGames(list);
        if (list.length > 0) {
          setActiveId((prev) => prev || list[0].id);
        }
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError('Could not load the games.json catalog.');
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const rawAllGames = useMemo(() => [...baseGames, ...customGames], [baseGames, customGames]);

  const allGames = useMemo(
    () => rawAllGames.map((g) => getLocalizedGame(g, language)),
    [rawAllGames, language]
  );

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allGames.filter((g) => {
      const matchesCat = category === 'All' || g.category === category;
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        t.categories[g.category].toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allGames, category, search, t]);

  const playableGames = useMemo(
    () => allGames.filter((g) => !g.isPremium || canPlayPremium),
    [allGames, canPlayPremium]
  );

  const featuredGame = useMemo(() => {
    return playableGames.find((g) => g.id === 'gta-simulator') || playableGames[0] || null;
  }, [playableGames]);

  const recentGames = useMemo(() => {
    return recentIds
      .map((id) => playableGames.find((g) => g.id === id))
      .filter((g): g is GameEntry => Boolean(g))
      .slice(0, 3);
  }, [playableGames, recentIds]);

  const activeGame = useMemo(() => {
    const found = playableGames.find((g) => g.id === activeId);
    return found || playableGames[0] || null;
  }, [playableGames, activeId]);

  const otherGames = useMemo(() => {
    if (!activeGame) return playableGames;
    return playableGames.filter((g) => g.id !== activeGame.id).slice(0, 3);
  }, [playableGames, activeGame]);

  function recordRecent(id: string) {
    setRecentIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 6);
      localStorage.setItem(RECENT_GAMES_KEY, JSON.stringify(next));
      return next;
    });
  }

  function handlePlayGame(game: GameEntry) {
    if (game.isPremium && !canPlayPremium) {
      setShowPremiumModal(true);
      return;
    }
    setActiveId(game.id);
    setView('play');
    recordRecent(game.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleGoHome() {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenAboutDev() {
    setView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleStepGame(delta: number) {
    if (playableGames.length === 0 || !activeGame) return;
    const idx = playableGames.findIndex((g) => g.id === activeGame.id);
    const nextIdx = (idx + delta + playableGames.length) % playableGames.length;
    const nextGame = playableGames[nextIdx];
    setActiveId(nextGame.id);
    recordRecent(nextGame.id);
  }

  function handleGrantReward(type: 'chips' | 'hints', amount: number) {
    const today = getLocalDateKey();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = getLocalDateKey(yesterday);

    setWallet((prev) => {
      if (prev.lastSpinDate === today) return prev;
      const nextStreak = prev.lastSpinDate === yesterdayKey ? prev.streak + 1 : 1;
      return {
        chips: prev.chips + (type === 'chips' ? amount : 0),
        hintTokens: prev.hintTokens + (type === 'hints' ? amount : 0),
        lastSpinDate: today,
        streak: nextStreak,
        lastRewardType: type,
        lastRewardAmount: amount,
      };
    });
  }

  function handleExchangeChips() {
    setWallet((prev) => {
      if (prev.chips < 100) return prev;
      return {
        ...prev,
        chips: prev.chips - 100,
        hintTokens: prev.hintTokens + 1,
      };
    });
  }

  function handleConsumeHintToken(): boolean {
    if (wallet.hintTokens <= 0) return false;
    setWallet((prev) => ({
      ...prev,
      hintTokens: Math.max(0, prev.hintTokens - 1),
    }));
    return true;
  }

  function handleNavCategory(nextCat: GameCategory) {
    setCategory(nextCat);
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ color: 'var(--text-primary)' }}>
      {theme === 'christmas' && <SnowfallOverlay />}
      {/* 3-Zone Top Bar */}
      <header
        className="glass-header sticky top-0 z-30 backdrop-blur-md border-b transition-colors"
        style={{
          backgroundColor: 'var(--bg-header)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={handleGoHome}
            className="text-xl font-bold tracking-tight transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--accent-text)',
            }}
          >
            {t.brandTitle}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            <button
              type="button"
              onClick={handleGoHome}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                color: view === 'home' ? 'var(--accent-text)' : 'var(--text-secondary)',
                fontWeight: view === 'home' ? 600 : 500,
              }}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Arcade')}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.arcade}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Puzzles')}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.puzzles}
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('Board')}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.board}
            </button>
            <button
              type="button"
              onClick={handleOpenAboutDev}
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                color: view === 'about' ? 'var(--accent-text)' : 'var(--text-secondary)',
                fontWeight: view === 'about' ? 600 : 500,
              }}
            >
              {t.nav.aboutDev}
            </button>
          </nav>

          <div className="relative shrink-0" ref={settingsMenuRef}>
            <button
              type="button"
              onClick={() => setShowSettingsMenu((prev) => !prev)}
              aria-expanded={showSettingsMenu}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.settingsBtn}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  showSettingsMenu ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {showSettingsMenu && (
              <div
                role="menu"
                aria-label={t.nav.settingsBtn}
                className="glass-modal absolute right-0 mt-2 w-56 rounded-xl border p-1.5 flex flex-col gap-1 z-40"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--surface-shadow)',
                }}
              >
                {/* Language button ALWAYS stays in English regardless of selected language */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowSettingsMenu(false);
                    setShowLanguageModal(true);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer text-left hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Globe
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                    <span>Language</span>
                  </span>
                  <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {language.toUpperCase()}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowSettingsMenu(false);
                    setShowThemeModal(true);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer text-left hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Palette
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                    <span>{t.nav.themeBtn}</span>
                  </span>
                  <span
                    className="text-[11px] truncate max-w-[84px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {t.themes[theme].label}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowSettingsMenu(false);
                    setShowDailyWheelModal(true);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer text-left hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Disc3
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                    <span>{t.dailyWheel.menuBtn}</span>
                  </span>
                  <span
                    className="text-[11px] font-semibold"
                    style={{ color: canSpinToday ? 'var(--accent-text)' : 'var(--text-muted)' }}
                  >
                    {canSpinToday ? t.dailyWheel.readyShort : `${wallet.chips}`}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setShowSettingsMenu(false);
                    setShowPremiumModal(true);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer text-left hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Crown
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: 'var(--accent-secondary)' }}
                      aria-hidden="true"
                    />
                    <span>{t.nav.premiumBtn}</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-8">
        {view === 'home' ? (
          <HomeScreen
            theme={theme}
            t={t}
            games={allGames}
            filteredGames={filteredGames}
            featuredGame={featuredGame}
            recentGames={recentGames}
            category={category}
            search={search}
            hasCustomGames={customGames.length > 0}
            canPlayPremium={canPlayPremium}
            wallet={wallet}
            canSpinToday={canSpinToday}
            loading={loading}
            loadError={loadError}
            onSelectCategory={setCategory}
            onSearchChange={setSearch}
            onPlayGame={handlePlayGame}
            onOpenDailyWheel={() => setShowDailyWheelModal(true)}
            catalogRef={catalogSectionRef}
          />
        ) : view === 'about' ? (
          <AboutDevScreen t={t} gamesCount={allGames.length} onBackHome={handleGoHome} />
        ) : (
          <div className="flex flex-col gap-10">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleGoHome}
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

            {activeGame && (
              <GameStage
                game={activeGame}
                t={t}
                language={language}
                hintTokens={wallet.hintTokens}
                onPrev={() => handleStepGame(-1)}
                onNext={() => handleStepGame(1)}
                onConsumeHintToken={handleConsumeHintToken}
                onOpenDailyWheel={() => setShowDailyWheelModal(true)}
              />
            )}

            {otherGames.length > 0 && (
              <section aria-label={t.stage.moreToPlay} className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    {t.stage.moreToPlay}
                  </h2>
                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="text-xs font-semibold hover:underline cursor-pointer"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {t.stage.seeAllGames(allGames.length)}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      isActive={false}
                      t={t}
                      onSelect={handlePlayGame}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <footer
        className="glass-footer border-t mt-8"
        style={{
          backgroundColor: 'var(--bg-surface-alt)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="max-w-[1200px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>{t.footer.summary(t.themes[theme].label, allGames.length)}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleOpenAboutDev}
              className="hover:underline cursor-pointer"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.footer.aboutDev}
            </button>
          </div>
        </div>
      </footer>

      {showLanguageModal && (
        <LanguageModal
          currentLanguage={language}
          onSelectLanguage={setLanguage}
          onClose={() => setShowLanguageModal(false)}
        />
      )}

      {showThemeModal && (
        <ThemeModal
          currentTheme={theme}
          t={t}
          onSelectTheme={setTheme}
          onClose={() => setShowThemeModal(false)}
        />
      )}

      {showPremiumModal && (
        <PremiumModal
          unlocked={premiumUnlocked}
          premiumGamesUnlocked={premiumGamesUnlocked}
          currentFont={font}
          liquidGlass={liquidGlass}
          t={t}
          onUnlock={() => setPremiumUnlocked(true)}
          onUnlockPremiumGames={() => setPremiumGamesUnlocked((prev) => !prev)}
          onLock={() => {
            setPremiumUnlocked(false);
            setPremiumGamesUnlocked(false);
            if (activeGame?.isPremium) {
              setView('home');
            }
          }}
          onSelectFont={setFont}
          onToggleLiquidGlass={() => setLiquidGlass((prev) => !prev)}
          onClose={() => setShowPremiumModal(false)}
        />
      )}

      {showDailyWheelModal && (
        <DailyWheelModal
          wallet={wallet}
          canSpinToday={canSpinToday}
          t={t}
          onGrantReward={handleGrantReward}
          onExchangeChips={handleExchangeChips}
          onClose={() => setShowDailyWheelModal(false)}
        />
      )}

      <AnthonyAIChat
        t={t}
        language={language}
        activeGame={activeGame}
        isPlayingView={view === 'play'}
        canPlayPremium={canPlayPremium}
      />
    </div>
  );
}
