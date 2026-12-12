export type GameCategory = 'All' | 'Arcade' | 'Puzzles' | 'Board' | 'Custom';

export type SiteTheme = 'cyberpunk' | 'christmas' | 'fall' | 'summer' | 'halloween';

export type SiteLanguage = 'en' | 'ru' | 'es' | 'uk' | 'zh';

export type SiteFont =
  | 'theme-default'
  | 'plus-jakarta'
  | 'outfit'
  | 'bricolage'
  | 'playfair'
  | 'fraunces'
  | 'chakra'
  | 'oswald'
  | 'cinzel'
  | 'jetbrains';

export interface GameEntry {
  id: string;
  title: string;
  category: Exclude<GameCategory, 'All'>;
  players: string;
  description: string;
  controls: string;
  thumbnail?: string;
  iframe: string;
  isCustom?: boolean;
  isPremium?: boolean;
}

export interface GamesCatalog {
  games: GameEntry[];
}

export interface ParsedIframeProps {
  src: string;
  title: string;
  allow?: string;
  loading?: 'lazy' | 'eager';
  sandbox?: string;
  allowFullScreen?: boolean;
}
