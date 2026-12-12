import type { GameCategory, GameEntry, SiteLanguage, SiteTheme } from '../types/game';

export interface ThemeCopy {
  label: string;
  desc: string;
  edition: string;
  headline: string;
  subtitle: string;
  librarySubhead: string;
}

export interface SiteTranslations {
  htmlLang: string;
  pageTitle: (themeLabel: string) => string;
  brandTitle: string;
  nav: {
    home: string;
    arcade: string;
    puzzles: string;
    board: string;
    catalogJson: string;
    aboutDev: string;
    themeBtn: string;
    premiumBtn: string;
    settingsBtn: string;
  };
  categories: Record<GameCategory, string>;
  playersLabel: (players: string) => string;
  hero: {
    playableTitles: (count: number) => string;
    playBtn: (title: string) => string;
    browseLibrary: string;
    statGames: string;
    statGenres: string;
    statClientSide: string;
    featured: string;
    launch: string;
    loadingFeatured: string;
    noFeatured: string;
  };
  recent: {
    heading: string;
    subheading: string;
    play: string;
  };
  library: {
    heading: string;
    searchPlaceholder: string;
    searchAria: string;
    loading: string;
    loadError: string;
    noMatches: string;
    resetFilters: string;
  };
  features: {
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2DescBefore: string;
    step2DescAfter: string;
    step3Title: string;
    step3Desc: string;
  };
  card: {
    playingNow: string;
    focusStage: string;
    playGame: string;
  };
  stage: {
    backToHome: string;
    viewIframeInJson: string;
    moreToPlay: string;
    seeAllGames: (count: number) => string;
    prev: string;
    next: string;
    reload: string;
    fullscreen: string;
    exitFull: string;
    controlsLabel: string;
    invalidTitle: string;
    invalidDesc: string;
  };
  footer: {
    summary: (themeLabel: string, count: number) => string;
    inspectJson: string;
    aboutDev: string;
  };
  aboutDev: {
    kicker: string;
    heading: string;
    subscribeBtn: string;
    browseBtn: (count: number) => string;
  };
  themeModal: {
    title: string;
    intro: string;
    selectedAria: string;
    done: string;
  };
  jsonModal: {
    title: string;
    subtitle: string;
    copy: string;
    copied: string;
    download: string;
    closeAria: string;
  };
  premiumModal: {
    unlockTitle: string;
    unlockSubtitle: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    wrongPassword: string;
    unlockBtn: string;
    cancelBtn: string;
    showPasswordAria: string;
    hidePasswordAria: string;
    menuTitle: string;
    menuSubtitle: string;
    fontTitle: string;
    fontDesc: string;
    fontDefaultName: string;
    glassTitle: string;
    glassDesc: string;
    glassOn: string;
    glassOff: string;
    gamesTitle: string;
    gamesDesc: string;
    unlockGamesBtn: string;
    comingSoon: string;
    lockBtn: string;
    done: string;
  };
  themes: Record<SiteTheme, ThemeCopy>;
  games: Record<string, { title?: string; description: string; controls: string }>;
}

export const TRANSLATIONS: Record<SiteLanguage, SiteTranslations> = {
  en: {
    htmlLang: 'en',
    pageTitle: (themeLabel) => `Anthony's Games — ${themeLabel} Browser Arcade`,
    brandTitle: "Anthony's Games",
    nav: {
      home: 'Home',
      arcade: 'Arcade',
      puzzles: 'Puzzles',
      board: 'Board',
      catalogJson: 'Catalog JSON',
      aboutDev: 'About Dev',
      themeBtn: 'Theme',
      premiumBtn: 'Premium',
      settingsBtn: 'Settings',
    },
    categories: {
      All: 'All',
      Arcade: 'Arcade',
      Puzzles: 'Puzzles',
      Board: 'Board',
      Custom: 'Custom',
    },
    playersLabel: (players) => players,
    hero: {
      playableTitles: (count) => `${count} Playable Titles`,
      playBtn: (title) => `Play ${title}`,
      browseLibrary: 'Browse Library',
      statGames: 'HTML/JS Games',
      statGenres: 'Genres',
      statClientSide: 'Client-Side',
      featured: 'Featured',
      launch: 'Launch',
      loadingFeatured: 'Loading featured game...',
      noFeatured: 'No featured game available',
    },
    recent: {
      heading: 'Jump Back In',
      subheading: 'Recently opened',
      play: 'Play',
    },
    library: {
      heading: 'All Games',
      searchPlaceholder: 'Filter games...',
      searchAria: 'Filter games',
      loading: 'Loading games catalog...',
      loadError: 'Could not load the games.json catalog.',
      noMatches: 'No games match your filter',
      resetFilters: 'Reset filters',
    },
    features: {
      step1Title: '01. Standalone Files',
      step1Desc:
        'Each title lives in its own folder with dedicated HTML, CSS, and JavaScript files so gameplay stays fast and self-contained.',
      step2Title: '02. Iframe JSON Catalog',
      step2DescBefore: 'Every game entry stores its embed iframe inside',
      step2DescAfter: 'and renders directly on the stage when selected.',
      step3Title: '03. Instant Switching',
      step3Desc:
        'Move between arcade classics, number puzzles, and tabletop boards seamlessly inside your browser.',
    },
    card: {
      playingNow: 'Playing Now',
      focusStage: 'Focus Stage',
      playGame: 'Play Game',
    },
    stage: {
      backToHome: 'Back to Home',
      viewIframeInJson: 'View iframe in games.json',
      moreToPlay: 'More to Play',
      seeAllGames: (count) => `See all ${count} games`,
      prev: 'Prev',
      next: 'Next',
      reload: 'Reload',
      fullscreen: 'Fullscreen',
      exitFull: 'Exit Full',
      controlsLabel: 'Controls:',
      invalidTitle: 'Invalid iframe entry',
      invalidDesc: 'Check the iframe source in games.json to make sure it uses a valid path or URL.',
    },
    footer: {
      summary: (themeLabel, count) =>
        `Anthony's Games · ${themeLabel} Edition · ${count} playable browser games`,
      inspectJson: 'Inspect games.json',
      aboutDev: 'About Dev',
    },
    aboutDev: {
      kicker: "Developer Note · Anthony's Games",
      heading: 'About the Dev',
      subscribeBtn: 'Subscribe to @SwimmingSkillz on YT',
      browseBtn: (count) => `Play All ${count} Games`,
    },
    themeModal: {
      title: 'Choose Theme',
      intro: "Pick a look for Anthony's Games. Your choice applies right away and stays saved in your browser.",
      selectedAria: 'Selected theme',
      done: 'Done',
    },
    jsonModal: {
      title: 'games.json Catalog',
      subtitle: 'Each game is stored with its HTML iframe embed string in JSON.',
      copy: 'Copy JSON',
      copied: 'Copied',
      download: 'Download',
      closeAria: 'Close modal',
    },
    premiumModal: {
      unlockTitle: 'Unlock Premium',
      unlockSubtitle: 'Enter the password to access Premium customization and features.',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter password...',
      wrongPassword: 'Incorrect password. Please try again.',
      unlockBtn: 'Unlock',
      cancelBtn: 'Cancel',
      showPasswordAria: 'Show password',
      hidePasswordAria: 'Hide password',
      menuTitle: 'Premium Benefits',
      menuSubtitle: 'Customize the entire site look and preview upcoming benefits.',
      fontTitle: 'Change Website Font',
      fontDesc: 'Apply a custom typeface across headings, menus, and game cards.',
      fontDefaultName: 'Theme Default',
      glassTitle: 'Liquid Glass',
      glassDesc: 'Apple-inspired translucent frosted surfaces with refractive light edges.',
      glassOn: 'On',
      glassOff: 'Off',
      gamesTitle: 'Premium Games',
      gamesDesc: 'Exclusive bonus titles are currently in development.',
      unlockGamesBtn: 'Unlock Premium Games',
      comingSoon: 'Coming Soon',
      lockBtn: 'Lock',
      done: 'Done',
    },
    themes: {
      cyberpunk: {
        label: 'Cyberpunk',
        desc: 'Obsidian grid with electric cyan & magenta',
        edition: 'Neon Arcade Grid',
        headline: 'High-voltage browser games, ready in one click',
        subtitle:
          'Jack into classic arcade hits, 3D street action, and sharp logic puzzles—all running live in your browser.',
        librarySubhead: 'Pick any title from the neon grid to launch it straight onto the stage.',
      },
      christmas: {
        label: 'Christmas',
        desc: 'Winter ivory with holly red & pine',
        edition: 'Holiday Winter Edition',
        headline: 'Cozy holiday games by the winter fire',
        subtitle:
          'Settle in with snowy arcade classics, festive tabletop challenges, and wintertime favorites—ready in one click.',
        librarySubhead: 'Unwrap any title below to launch it onto the winter stage.',
      },
      fall: {
        label: 'Fall',
        desc: 'Warm parchment with harvest amber & maple',
        edition: 'Autumn Harvest Edition',
        headline: 'Crisp autumn games for cozy afternoons',
        subtitle:
          'Enjoy timeless arcade favorites, warm tabletop boards, and thoughtful puzzles built for relaxed fall sessions.',
        librarySubhead: 'Pick any title below to kick off a crisp autumn round.',
      },
      summer: {
        label: 'Summer',
        desc: 'Bright coastal sky with ocean blue & gold',
        edition: 'Sunny Coast Edition',
        headline: 'Fast, sunny arcade games for summer days',
        subtitle:
          'Dive into bright action hits, quick-play puzzles, and beach-day classics—instant fun in a single click.',
        librarySubhead: 'Jump into any title below for an instant summer session.',
      },
      halloween: {
        label: 'Halloween',
        desc: 'Midnight plum with pumpkin & violet',
        edition: 'Midnight Spooky Edition',
        headline: 'After-dark games for haunted late nights',
        subtitle:
          'Step into shadowy arcade thrills, eerie board duels, and midnight puzzles lurking inside your browser.',
        librarySubhead: 'Choose any title below—if you dare—to launch it onto the dark stage.',
      },
    },
    games: {},
  },

  ru: {
    htmlLang: 'ru',
    pageTitle: (themeLabel) => `Игры Энтони — ${themeLabel}`,
    brandTitle: 'Игры Энтони',
    nav: {
      home: 'Главная',
      arcade: 'Аркады',
      puzzles: 'Головоломки',
      board: 'Настольные',
      catalogJson: 'Каталог JSON',
      aboutDev: 'О разработчике',
      themeBtn: 'Тема',
      premiumBtn: 'Премиум',
      settingsBtn: 'Настройки',
    },
    categories: {
      All: 'Все',
      Arcade: 'Аркады',
      Puzzles: 'Головоломки',
      Board: 'Настольные',
      Custom: 'Свои',
    },
    playersLabel: (players) =>
      players === '1 Player' ? '1 игрок' : players === '1–2 Players' ? '1–2 игрока' : players,
    hero: {
      playableTitles: (count) => `${count} игр доступно`,
      playBtn: (title) => `Играть в ${title}`,
      browseLibrary: 'Все игры',
      statGames: 'HTML/JS игры',
      statGenres: 'Жанра',
      statClientSide: 'В браузере',
      featured: 'Рекомендуем',
      launch: 'Запуск',
      loadingFeatured: 'Загрузка избранной игры...',
      noFeatured: 'Нет доступной игры',
    },
    recent: {
      heading: 'Продолжить игру',
      subheading: 'Недавно открытые',
      play: 'Играть',
    },
    library: {
      heading: 'Все игры',
      searchPlaceholder: 'Поиск игр...',
      searchAria: 'Поиск игр',
      loading: 'Загрузка каталога игр...',
      loadError: 'Не удалось загрузить каталог games.json.',
      noMatches: 'По вашему запросу игр не найдено',
      resetFilters: 'Сбросить фильтры',
    },
    features: {
      step1Title: '01. Отдельные файлы',
      step1Desc:
        'Каждая игра хранится в собственной папке с HTML, CSS и JavaScript, поэтому работает быстро и независимо.',
      step2Title: '02. JSON-каталог с iframe',
      step2DescBefore: 'Каждая запись хранит встроенный iframe в файле',
      step2DescAfter: 'и сразу открывается на сцене при выборе.',
      step3Title: '03. Мгновенный запуск',
      step3Desc:
        'Переключайтесь между аркадами, числовыми головоломками и настольными играми прямо в браузере.',
    },
    card: {
      playingNow: 'Сейчас играет',
      focusStage: 'К игре',
      playGame: 'Играть',
    },
    stage: {
      backToHome: 'На главную',
      viewIframeInJson: 'Открыть iframe в games.json',
      moreToPlay: 'Ещё игры',
      seeAllGames: (count) => `Все ${count} игр`,
      prev: 'Пред.',
      next: 'След.',
      reload: 'Обновить',
      fullscreen: 'На весь экран',
      exitFull: 'Выйти',
      controlsLabel: 'Управление:',
      invalidTitle: 'Неверный iframe',
      invalidDesc: 'Проверьте источник iframe в games.json, чтобы путь или ссылка были корректными.',
    },
    footer: {
      summary: (themeLabel, count) =>
        `Игры Энтони · Тема «${themeLabel}» · ${count} браузерных игр`,
      inspectJson: 'Открыть games.json',
      aboutDev: 'О разработчике',
    },
    aboutDev: {
      kicker: 'От автора · Игры Энтони',
      heading: 'О разработчике',
      subscribeBtn: 'Подписаться на @SwimmingSkillz на YT',
      browseBtn: (count) => `Играть во все ${count} игр`,
    },
    themeModal: {
      title: 'Выбор темы',
      intro: 'Выберите оформление для «Игр Энтони». Тема применится сразу и сохранится в браузере.',
      selectedAria: 'Выбранная тема',
      done: 'Готово',
    },
    jsonModal: {
      title: 'Каталог games.json',
      subtitle: 'Каждая игра хранится со строкой HTML iframe в формате JSON.',
      copy: 'Копировать JSON',
      copied: 'Скопировано',
      download: 'Скачать',
      closeAria: 'Закрыть окно',
    },
    premiumModal: {
      unlockTitle: 'Открыть Премиум',
      unlockSubtitle: 'Введите пароль, чтобы открыть премиум-настройки и возможности.',
      passwordLabel: 'Пароль',
      passwordPlaceholder: 'Введите пароль...',
      wrongPassword: 'Неверный пароль. Попробуйте ещё раз.',
      unlockBtn: 'Разблокировать',
      cancelBtn: 'Отмена',
      showPasswordAria: 'Показать пароль',
      hidePasswordAria: 'Скрыть пароль',
      menuTitle: 'Премиум-меню',
      menuSubtitle: 'Настройте внешний вид сайта и посмотрите будущие возможности.',
      fontTitle: 'Изменить шрифт сайта',
      fontDesc: 'Применяет выбранный шрифт ко всем заголовкам, меню и карточкам игр.',
      fontDefaultName: 'Шрифт темы',
      glassTitle: 'Liquid Glass (Жидкое стекло)',
      glassDesc: 'Полупрозрачные поверхности со световым преломлением в стиле Apple.',
      glassOn: 'Вкл',
      glassOff: 'Выкл',
      gamesTitle: 'Премиум-игры',
      gamesDesc: 'Эксклюзивные бонусные игры сейчас в разработке.',
      unlockGamesBtn: 'Открыть премиум-игры',
      comingSoon: 'Скоро',
      lockBtn: 'Заблокировать',
      done: 'Готово',
    },
    themes: {
      cyberpunk: {
        label: 'Киберпанк',
        desc: 'Тёмная неоновая сетка с голубым и пурпурным',
        edition: 'Неоновая аркада',
        headline: 'Мощные браузерные игры в один клик',
        subtitle:
          'Подключайтесь к классическим аркадам, 3D-гонкам и логическим головоломкам прямо в браузере.',
        librarySubhead: 'Выберите любую игру на неоновой сетке для мгновенного запуска.',
      },
      christmas: {
        label: 'Рождество',
        desc: 'Зимний белый с алым и хвойным зелёным',
        edition: 'Зимний праздник',
        headline: 'Уютные праздничные игры у зимнего камина',
        subtitle:
          'Проведите время за снежными аркадами, настольными партиями и зимними хитами в один клик.',
        librarySubhead: 'Откройте любую игру ниже, чтобы запустить её на зимней сцене.',
      },
      fall: {
        label: 'Осень',
        desc: 'Тёплый пергамент с янтарём и клёном',
        edition: 'Осенний сезон',
        headline: 'Уютные осенние игры для спокойных вечеров',
        subtitle:
          'Классические аркады, тёплые настольные игры и вдумчивые головоломки для осеннего настроения.',
        librarySubhead: 'Выберите любую игру ниже для тёплой осенней партии.',
      },
      summer: {
        label: 'Лето',
        desc: 'Яркое небо с океанским синим и золотом',
        edition: 'Солнечный берег',
        headline: 'Быстрые и яркие игры для солнечных дней',
        subtitle:
          'Окунитесь в динамичный экшен, быстрые головоломки и летнюю классику в один клик.',
        librarySubhead: 'Нажмите на любую игру ниже, чтобы сразу начать летнюю сессию.',
      },
      halloween: {
        label: 'Хэллоуин',
        desc: 'Полуночный сливовый с тыквенным и фиолетовым',
        edition: 'Полуночный выпуск',
        headline: 'Ночные игры для тёмных приключений',
        subtitle:
          'Окунитесь в мистические аркады, настольные дуэли и полуночные головоломки прямо в браузере.',
        librarySubhead: 'Выберите игру ниже — если осмелитесь — для запуска на тёмной сцене.',
      },
    },
    games: {
      'gta-simulator': {
        title: 'GTA Симулятор',
        description:
          'Исследуйте открытый 3D-город за рулём или пешком в этой экшен-песочнице на Unity.',
        controls: 'WASD или стрелки — движение/езда · Мышь — прицел · Пробел — прыжок/тормоз',
      },
      'nitro-car': {
        title: 'Nitro.car (Автофутбол)',
        description:
          'Гоняйте на реактивных машинах по неоновой арене в матчах автофутбола от 1v1 до 4v4 против ботов или игроков.',
        controls: 'WASD или стрелки — движение · Пробел/Shift — ускорение и удар · Поддержка геймпада',
      },
      'basket-hoop': {
        title: 'Баскетбольное кольцо',
        description:
          'Нажимайте или кликайте, чтобы подбрасывать баскетбольный мяч и забрасывать его точно в движущееся кольцо.',
        controls: 'Клик, касание или Пробел — подбросить мяч в кольцо',
      },
      wordle: {
        title: 'Wordle (Слово дня)',
        description:
          'Угадайте загаданное слово из 5 букв за 6 попыток по зелёным и жёлтым подсказкам.',
        controls: 'Вводите буквы A–Z с клавиатуры или экранных клавиш · Enter — проверить · Backspace — стереть',
      },
      'brick-breaker': {
        title: 'Разбиватель кирпичей',
        description:
          'Отбивайте энергетический шар платформой, разрушайте ряды блоков и ловите бонусы.',
        controls: 'Стрелки влево/вправо, A/D или мышь · Пробел — запуск шара',
      },
      'classic-snake': {
        title: 'Классическая Змейка',
        description:
          'Управляйте змейкой по сетке и собирайте яблоки, пока скорость растёт с каждым очком.',
        controls: 'Стрелки или WASD · P или Пробел — пауза',
      },
      'tile-2048': {
        title: '2048',
        description:
          'Сдвигайте плитки на поле 4×4 и объединяйте одинаковые числа, чтобы дойти до 2048.',
        controls: 'Стрелки, WASD или свайпы · Отмена последнего хода в любой момент',
      },
      minesweeper: {
        title: 'Сапёр',
        description:
          'Вычисляйте скрытые мины по числам соседних клеток на полях 9×9, 12×12 и 14×14.',
        controls: 'ЛКМ — открыть клетку · ПКМ или режим флага — поставить метку',
      },
      'memory-match': {
        title: 'Найди пару',
        description:
          'Открывайте по две карты на столе и найдите все парные символы за минимум ходов.',
        controls: 'Нажимайте на карты для переворота · Поля 4×4 или 5×4',
      },
      'tic-tac-toe': {
        title: 'Крестики-нолики',
        description:
          'Сыграйте против непобедимого бота или вдвоём с другом на одном экране 3×3.',
        controls: 'Нажмите на свободную клетку · Режим 1 игрок (бот) или 2 игрока',
      },
      'space-invaders': {
        title: 'Звёздные захватчики',
        description:
          'Защищайте орбиту от волн пришельцев, разрушаемых укрытий и бонусных летающих тарелок.',
        controls: 'A/D или стрелки — движение · Пробел — выстрел лазером',
      },
      'asteroids-drift': {
        title: 'Дрейф метеоров',
        description:
          'Управляйте истребителем с инерцией и разбивайте кристальные астероиды на мелкие осколки.',
        controls: 'A/D или влево/вправо — поворот · W/вверх — тяга · Пробел — огонь',
      },
      'neon-pong': {
        title: 'Кибер-Понг',
        description:
          'Скоростной неоновый пинг-понг до 7 очков против трёх уровней ИИ или вдвоём с другом.',
        controls: 'Мышь/касание или W/S и стрелки · Режим 1И с ботом или 2И',
      },
      'mini-sudoku': {
        title: 'Студия Судоку',
        description:
          'Решайте новые сетки Судоку 6×6 и 9×9 с заметками, проверкой ошибок и подсказками.',
        controls: 'Выберите клетку и введите 1–9 · Стрелки для перехода',
      },
      'nonogram-picross': {
        title: 'Пиксель-нонограмма',
        description:
          'Раскрывайте скрытые пиксельные рисунки по числовым подсказкам на полях 5×5, 8×8 и 10×10.',
        controls: 'ЛКМ — закрасить клетку · ПКМ или инструмент X — отметить пустую',
      },
      'lights-out': {
        title: 'Выключи свет',
        description:
          'Погасите все светящиеся узлы схемы: каждое нажатие переключает крест из 5 соседних клеток.',
        controls: 'Нажмите на узел для переключения креста · Есть подсказка',
      },
      'connect-four': {
        title: 'Четыре в ряд',
        description:
          'Сбрасывайте красные и золотые фишки на поле 7×6, чтобы собрать линию из четырёх подряд.',
        controls: 'Клик по столбцу или клавиши 1–7 · ИИ или режим 2 игрока',
      },
      'checkers-duel': {
        title: 'Шашки',
        description:
          'Классические шашки 8×8 с обязательными взятиями, сериями прыжков и превращением в дамку.',
        controls: 'Нажмите на шашку, затем на подсвеченную клетку · Бот или 2 игрока',
      },
      'reversi-othello': {
        title: 'Реверси (Отелло)',
        description:
          'Окружайте фишки соперника на доске 8×8, чтобы перевернуть их и захватить углы поля.',
        controls: 'Нажмите на золотую точку хода · Бот или 2 игрока',
      },
    },
  },

  es: {
    htmlLang: 'es',
    pageTitle: (themeLabel) => `Juegos de Anthony — Arcade ${themeLabel}`,
    brandTitle: 'Juegos de Anthony',
    nav: {
      home: 'Inicio',
      arcade: 'Arcade',
      puzzles: 'Puzles',
      board: 'Mesa',
      catalogJson: 'Catálogo JSON',
      aboutDev: 'Sobre el Dev',
      themeBtn: 'Tema',
      premiumBtn: 'Premium',
      settingsBtn: 'Ajustes',
    },
    categories: {
      All: 'Todos',
      Arcade: 'Arcade',
      Puzzles: 'Puzles',
      Board: 'Mesa',
      Custom: 'Propios',
    },
    playersLabel: (players) =>
      players === '1 Player' ? '1 Jugador' : players === '1–2 Players' ? '1–2 Jugadores' : players,
    hero: {
      playableTitles: (count) => `${count} títulos jugables`,
      playBtn: (title) => `Jugar ${title}`,
      browseLibrary: 'Ver biblioteca',
      statGames: 'Juegos HTML/JS',
      statGenres: 'Géneros',
      statClientSide: 'En navegador',
      featured: 'Destacado',
      launch: 'Jugar',
      loadingFeatured: 'Cargando juego destacado...',
      noFeatured: 'No hay juego destacado',
    },
    recent: {
      heading: 'Seguir jugando',
      subheading: 'Abiertos recientemente',
      play: 'Jugar',
    },
    library: {
      heading: 'Todos los juegos',
      searchPlaceholder: 'Filtrar juegos...',
      searchAria: 'Filtrar juegos',
      loading: 'Cargando catálogo de juegos...',
      loadError: 'No se pudo cargar el catálogo games.json.',
      noMatches: 'Ningún juego coincide con tu filtro',
      resetFilters: 'Restablecer filtros',
    },
    features: {
      step1Title: '01. Archivos independientes',
      step1Desc:
        'Cada juego vive en su propia carpeta con HTML, CSS y JavaScript dedicados para cargarse rápido y sin fallos.',
      step2Title: '02. Catálogo JSON de iframes',
      step2DescBefore: 'Cada juego guarda su iframe integrado dentro de',
      step2DescAfter: 'y se muestra directamente en el escenario al seleccionarlo.',
      step3Title: '03. Cambio instantáneo',
      step3Desc:
        'Pasa sin esperas de clásicos arcade a puzles numéricos y juegos de mesa dentro de tu navegador.',
    },
    card: {
      playingNow: 'Jugando ahora',
      focusStage: 'Ver juego',
      playGame: 'Jugar',
    },
    stage: {
      backToHome: 'Volver al inicio',
      viewIframeInJson: 'Ver iframe en games.json',
      moreToPlay: 'Más para jugar',
      seeAllGames: (count) => `Ver los ${count} juegos`,
      prev: 'Anterior',
      next: 'Siguiente',
      reload: 'Recargar',
      fullscreen: 'Pantalla completa',
      exitFull: 'Salir',
      controlsLabel: 'Controles:',
      invalidTitle: 'Entrada iframe no válida',
      invalidDesc: 'Revisa el atributo src del iframe en games.json para usar una ruta o URL válida.',
    },
    footer: {
      summary: (themeLabel, count) =>
        `Juegos de Anthony · Edición ${themeLabel} · ${count} juegos de navegador`,
      inspectJson: 'Ver games.json',
      aboutDev: 'Sobre el Dev',
    },
    aboutDev: {
      kicker: 'Nota del creador · Juegos de Anthony',
      heading: 'Sobre el desarrollador',
      subscribeBtn: 'Suscríbete a @SwimmingSkillz en YT',
      browseBtn: (count) => `Jugar los ${count} juegos`,
    },
    themeModal: {
      title: 'Elegir tema',
      intro: 'Elige un estilo para Juegos de Anthony. Se aplica al instante y se guarda en tu navegador.',
      selectedAria: 'Tema seleccionado',
      done: 'Listo',
    },
    jsonModal: {
      title: 'Catálogo games.json',
      subtitle: 'Cada juego se guarda con su etiqueta iframe HTML en formato JSON.',
      copy: 'Copiar JSON',
      copied: 'Copiado',
      download: 'Descargar',
      closeAria: 'Cerrar ventana',
    },
    premiumModal: {
      unlockTitle: 'Desbloquear Premium',
      unlockSubtitle: 'Introduce la contraseña para abrir los beneficios y ajustes Premium.',
      passwordLabel: 'Contraseña',
      passwordPlaceholder: 'Introduce la contraseña...',
      wrongPassword: 'Contraseña incorrecta. Inténtalo de nuevo.',
      unlockBtn: 'Desbloquear',
      cancelBtn: 'Cancelar',
      showPasswordAria: 'Mostrar contraseña',
      hidePasswordAria: 'Ocultar contraseña',
      menuTitle: 'Beneficios Premium',
      menuSubtitle: 'Personaliza el aspecto de todo el sitio y descubre próximas mejoras.',
      fontTitle: 'Cambiar fuente del sitio',
      fontDesc: 'Aplica una tipografía personalizada en títulos, menús y tarjetas de juegos.',
      fontDefaultName: 'Fuente del tema',
      glassTitle: 'Liquid Glass',
      glassDesc: 'Superficies translúcidas con refracción de luz inspiradas en Apple.',
      glassOn: 'Activado',
      glassOff: 'Desactivado',
      gamesTitle: 'Juegos Premium',
      gamesDesc: 'Títulos exclusivos adicionales están en desarrollo.',
      unlockGamesBtn: 'Desbloquear juegos premium',
      comingSoon: 'Próximamente',
      lockBtn: 'Bloquear',
      done: 'Listo',
    },
    themes: {
      cyberpunk: {
        label: 'Ciberpunk',
        desc: 'Cuadrícula oscura con cian eléctrico y magenta',
        edition: 'Red Arcade Neón',
        headline: 'Juegos de navegador de alto voltaje en un clic',
        subtitle:
          'Sumérgete en clásicos arcade, acción urbana en 3D y puzles de lógica directo en tu navegador.',
        librarySubhead: 'Elige cualquier título de la red neón para lanzarlo en el escenario.',
      },
      christmas: {
        label: 'Navidad',
        desc: 'Marfil invernal con rojo acebo y pino',
        edition: 'Edición Navideña',
        headline: 'Juegos navideños junto al fuego de invierno',
        subtitle:
          'Disfruta de clásicos arcade nevados, retos de mesa festivos y favoritos de invierno en un clic.',
        librarySubhead: 'Abre cualquier título abajo para jugarlo en el escenario invernal.',
      },
      fall: {
        label: 'Otoño',
        desc: 'Pergamino cálido con ámbar y arce',
        edition: 'Edición de Otoño',
        headline: 'Juegos otoñales para tardes acogedoras',
        subtitle:
          'Disfruta de clásicos arcade, tableros cálidos y puzles relajantes pensados para el otoño.',
        librarySubhead: 'Elige cualquier título abajo para empezar una partida otoñal.',
      },
      summer: {
        label: 'Verano',
        desc: 'Cielo costero brillante con azul mar y oro',
        edition: 'Edición Costa Soleada',
        headline: 'Juegos arcade rápidos y soleados para el verano',
        subtitle:
          'Lánzate a éxitos llenos de acción, puzles ágiles y clásicos playeros en un solo clic.',
        librarySubhead: 'Entra en cualquier título abajo para una partida veraniega al instante.',
      },
      halloween: {
        label: 'Halloween',
        desc: 'Ciruela de medianoche con calabaza y violeta',
        edition: 'Edición de Medianoche',
        headline: 'Juegos nocturnos para madrugadas embrujadas',
        subtitle:
          'Adéntrate en emociones arcade sombrías, duelos misteriosos y puzles de medianoche en tu navegador.',
        librarySubhead: 'Elige un título abajo —si te atreves— para abrirlo en el escenario oscuro.',
      },
    },
    games: {
      'gta-simulator': {
        title: 'Simulador GTA',
        description:
          'Explora una ciudad 3D abierta al volante o a pie en este sandbox urbano de conducción y acción.',
        controls: 'WASD o flechas para moverse/conducir · Ratón para apuntar · Espacio para saltar/frenar',
      },
      'nitro-car': {
        title: 'Nitro.car (Fútbol de Coches)',
        description:
          'Compite en una arena neón con autos propulsados por cohetes en partidos de fútbol 1v1 a 4v4 con bots o amigos.',
        controls: 'WASD o flechas para conducir · Espacio/Shift para turbo y salto · Compatible con mando',
      },
      'basket-hoop': {
        title: 'Basket Hoop (Canasta)',
        description:
          'Haz clic o toca la pantalla para impulsar el balón hacia arriba y encestar en aros móviles antes de que acabe el tiempo.',
        controls: 'Clic, toque o barra espaciadora para lanzar el balón hacia el aro',
      },
      wordle: {
        title: 'Wordle',
        description:
          'Adivina la palabra oculta de 5 letras en seis intentos con pistas en verde y amarillo.',
        controls: 'Escribe letras A–Z con el teclado o tocando teclas · Enter para enviar · Retroceso para borrar',
      },
      'brick-breaker': {
        title: 'Rompeladrillos',
        description:
          'Rebota la bola de energía con tu pala para destruir filas de bloques y recoger mejoras.',
        controls: 'Flechas izq./der., A/D o ratón · Espacio para lanzar',
      },
      'classic-snake': {
        title: 'Serpiente Clásica',
        description:
          'Guía tu serpiente por la cuadrícula para recoger manzanas mientras aumenta la velocidad.',
        controls: 'Flechas o WASD · P o Espacio para pausar',
      },
      'tile-2048': {
        title: '2048 Deslizante',
        description:
          'Desliza fichas en la cuadrícula 4×4 y combina potencias de dos hasta alcanzar el 2048.',
        controls: 'Flechas, WASD o deslizar · Deshaz el último movimiento cuando quieras',
      },
      minesweeper: {
        title: 'Buscaminas',
        description:
          'Deduce dónde están las minas ocultas según las pistas numéricas en tableros de 9×9, 12×12 o 14×14.',
        controls: 'Clic izquierdo para revelar · Clic derecho o modo bandera para marcar',
      },
      'memory-match': {
        title: 'Memoria de Cartas',
        description:
          'Voltea cartas de dos en dos sobre el tapete para encontrar todas las parejas en pocos turnos.',
        controls: 'Haz clic o toca las cartas para voltearlas · Tableros 4×4 o 5×4',
      },
      'tic-tac-toe': {
        title: 'Tres en Raya',
        description:
          'Enfréntate a una IA imbatible en solitario o juega con un amigo en un tablero 3×3.',
        controls: 'Pulsa cualquier casilla libre · Elige 1J Bot o 2J Local',
      },
      'space-invaders': {
        title: 'Invasores Estelares',
        description:
          'Defiende la línea orbital contra oleadas alienígenas, búnkeres destructibles y ovnis extra.',
        controls: 'A/D o flechas izq./der. para moverte · Espacio para disparar',
      },
      'asteroids-drift': {
        title: 'Deriva de Meteoros',
        description:
          'Pilota una nave vectorial entre meteoros cristalinos con física realista de impulso e inercia.',
        controls: 'A/D para girar · W o arriba para propulsar · Espacio para disparar',
      },
      'neon-pong': {
        title: 'Ciber Pong',
        description:
          'Pelotea a toda velocidad contra tres niveles de IA o un amigo local en partidas a 7 puntos.',
        controls: 'Ratón/táctil o teclas W/S y flechas · 1J IA o 2J Local',
      },
      'mini-sudoku': {
        title: 'Estudio Sudoku',
        description:
          'Resuelve tableros de Sudoku 6×6 y 9×9 recién generados con notas, errores y pistas.',
        controls: 'Toca una casilla e introduce 1–9 · Flechas para moverte',
      },
      'nonogram-picross': {
        title: 'Nonograma Pixel',
        description:
          'Descubre ilustraciones ocultas usando las pistas numéricas en cuadrículas 5×5, 8×8 y 10×10.',
        controls: 'Clic izq. para rellenar · Clic der. o herramienta X para descartar',
      },
      'lights-out': {
        title: 'Apaga el Circuito',
        description:
          'Apaga todos los nodos luminosos: cada clic invierte el nodo y sus cuatro vecinos en cruz.',
        controls: 'Pulsa cualquier nodo para alternar · Usa Pista si te atascas',
      },
      'connect-four': {
        title: 'Conecta Cuatro',
        description:
          'Deja caer fichas rojas y doradas en un tablero 7×6 para alinear cuatro en cualquier dirección.',
        controls: 'Haz clic en una columna o pulsa 1–7 · 1J IA o 2J Local',
      },
      'checkers-duel': {
        title: 'Damas',
        description:
          'Captura fichas rivales en un tablero 8×8 con saltos múltiples y coronación de reinas.',
        controls: 'Pulsa una ficha y luego el punto resaltado · Bot o 2J Local',
      },
      'reversi-othello': {
        title: 'Reversi (Othello)',
        description:
          'Rodea las fichas del oponente en un tablero 8×8 para voltear líneas enteras y dominar las esquinas.',
        controls: 'Pulsa cualquier punto dorado válido · Bot o 2J Local',
      },
    },
  },

  uk: {
    htmlLang: 'uk',
    pageTitle: (themeLabel) => `Ігри Ентоні — ${themeLabel}`,
    brandTitle: 'Ігри Ентоні',
    nav: {
      home: 'Головна',
      arcade: 'Аркади',
      puzzles: 'Головоломки',
      board: 'Настільні',
      catalogJson: 'Каталог JSON',
      aboutDev: 'Про автора',
      themeBtn: 'Тема',
      premiumBtn: 'Преміум',
      settingsBtn: 'Налаштування',
    },
    categories: {
      All: 'Усі',
      Arcade: 'Аркади',
      Puzzles: 'Головоломки',
      Board: 'Настільні',
      Custom: 'Власні',
    },
    playersLabel: (players) =>
      players === '1 Player' ? '1 гравець' : players === '1–2 Players' ? '1–2 гравці' : players,
    hero: {
      playableTitles: (count) => `${count} доступних ігор`,
      playBtn: (title) => `Грати в ${title}`,
      browseLibrary: 'Усі ігри',
      statGames: 'HTML/JS ігри',
      statGenres: 'Жанри',
      statClientSide: 'У браузері',
      featured: 'Рекомендовано',
      launch: 'Запуск',
      loadingFeatured: 'Завантаження рекомендованої гри...',
      noFeatured: 'Немає доступної гри',
    },
    recent: {
      heading: 'Продовжити гру',
      subheading: 'Нещодавно відкриті',
      play: 'Грати',
    },
    library: {
      heading: 'Усі ігри',
      searchPlaceholder: 'Пошук ігор...',
      searchAria: 'Пошук ігор',
      loading: 'Завантаження каталогу ігор...',
      loadError: 'Не вдалося завантажити каталог games.json.',
      noMatches: 'Жодна гра не відповідає фільтру',
      resetFilters: 'Скинути фільтри',
    },
    features: {
      step1Title: '01. Окремі файли',
      step1Desc:
        'Кожна гра зберігається у власній папці з HTML, CSS та JavaScript, тому запускається швидко й автономно.',
      step2Title: '02. JSON-каталог з iframe',
      step2DescBefore: 'Кожен запис містить вбудований iframe у файлі',
      step2DescAfter: 'і відкривається прямо на сцені після вибору.',
      step3Title: '03. Миттєве перемикання',
      step3Desc:
        'Переходьте між аркадами, числовими головоломками та настільними іграми прямо у браузері.',
    },
    card: {
      playingNow: 'Зараз грає',
      focusStage: 'До гри',
      playGame: 'Грати',
    },
    stage: {
      backToHome: 'На головну',
      viewIframeInJson: 'Переглянути iframe у games.json',
      moreToPlay: 'Ще ігри',
      seeAllGames: (count) => `Усі ${count} ігор`,
      prev: 'Попер.',
      next: 'Наст.',
      reload: 'Оновити',
      fullscreen: 'На весь екран',
      exitFull: 'Вийти',
      controlsLabel: 'Керування:',
      invalidTitle: 'Некоректний iframe',
      invalidDesc: 'Перевірте джерело iframe у games.json, щоб шлях або посилання були правильними.',
    },
    footer: {
      summary: (themeLabel, count) =>
        `Ігри Ентоні · Тема «${themeLabel}» · ${count} браузерних ігор`,
      inspectJson: 'Переглянути games.json',
      aboutDev: 'Про автора',
    },
    aboutDev: {
      kicker: 'Від розробника · Ігри Ентоні',
      heading: 'Про розробника',
      subscribeBtn: 'Підписатися на @SwimmingSkillz на YT',
      browseBtn: (count) => `Грати в усі ${count} ігор`,
    },
    themeModal: {
      title: 'Обрати тему',
      intro: 'Виберіть оформлення для «Ігор Ентоні». Зміна застосовується миттєво та зберігається у браузері.',
      selectedAria: 'Обрана тема',
      done: 'Готово',
    },
    jsonModal: {
      title: 'Каталог games.json',
      subtitle: 'Кожна гра збережена зі своїм HTML iframe у форматі JSON.',
      copy: 'Копіювати JSON',
      copied: 'Скопійовано',
      download: 'Завантажити',
      closeAria: 'Закрити вікно',
    },
    premiumModal: {
      unlockTitle: 'Відкрити Преміум',
      unlockSubtitle: 'Введіть пароль, щоб отримати доступ до преміум-налаштувань.',
      passwordLabel: 'Пароль',
      passwordPlaceholder: 'Введіть пароль...',
      wrongPassword: 'Неправильний пароль. Спробуйте ще раз.',
      unlockBtn: 'Розблокувати',
      cancelBtn: 'Скасувати',
      showPasswordAria: 'Показати пароль',
      hidePasswordAria: 'Приховати пароль',
      menuTitle: 'Преміум-переваги',
      menuSubtitle: 'Налаштуйте вигляд усього сайту та перегляньте майбутні можливості.',
      fontTitle: 'Змінити шрифт сайту',
      fontDesc: 'Застосовує обраний шрифт до всіх заголовків, меню та карток ігор.',
      fontDefaultName: 'Шрифт теми',
      glassTitle: 'Liquid Glass (Рідке скло)',
      glassDesc: 'Напівпрозорі поверхні зі світловим заломленням у стилі Apple.',
      glassOn: 'Увімк.',
      glassOff: 'Вимк.',
      gamesTitle: 'Преміум-ігри',
      gamesDesc: 'Ексклюзивні бонусні ігри зараз у розробці.',
      unlockGamesBtn: 'Розблокувати преміум-ігри',
      comingSoon: 'Незабаром',
      lockBtn: 'Заблокувати',
      done: 'Готово',
    },
    themes: {
      cyberpunk: {
        label: 'Кіберпанк',
        desc: 'Темна неонова сітка з бірюзовим і пурпуровим',
        edition: 'Неонова аркада',
        headline: 'Високовольтні браузерні ігри в один клік',
        subtitle:
          'Підключайтеся до класичних аркад, 3D-перегонів та логічних головоломок прямо у браузері.',
        librarySubhead: 'Оберіть будь-яку гру на неоновій сітці, щоб запустити її на сцені.',
      },
      christmas: {
        label: 'Різдво',
        desc: 'Зимовий білий із червоним та хвойним зеленим',
        edition: 'Зимове свято',
        headline: 'Затишні святкові ігри біля зимового каміна',
        subtitle:
          'Насолоджуйтеся засніженими аркадами, святковими настільними партіями та зимовими хітами в один клік.',
        librarySubhead: 'Оберіть будь-яку гру нижче, щоб запустити її на зимовій сцені.',
      },
      fall: {
        label: 'Осінь',
        desc: 'Теплий пергамент із бурштиновим і кленовим',
        edition: 'Осінній врожай',
        headline: 'Теплі осінні ігри для затишних вечорів',
        subtitle:
          'Класичні аркади, приємні настільні ігри та продумані головоломки для спокійного осіннього відпочинку.',
        librarySubhead: 'Оберіть будь-яку гру нижче для затишної осінньої партії.',
      },
      summer: {
        label: 'Літо',
        desc: 'Яскраве небо з океанським синім та золотом',
        edition: 'Сонячне узбережжя',
        headline: 'Швидкі та сонячні аркади для літніх днів',
        subtitle:
          'Поринайте у яскравий екшен, швидкі головоломки та літню класику в один клік.',
        librarySubhead: 'Натисніть на будь-яку гру нижче, щоб одразу почати літню сесію.',
      },
      halloween: {
        label: 'Гелловін',
        desc: 'Опівнічний сливовий із гарбузовим і фіолетовим',
        edition: 'Опівнічний випуск',
        headline: 'Нічні ігри для темних пригод',
        subtitle:
          'Занурюйтеся у похмурі аркади, містичні дуелі та опівнічні головоломки прямо у браузері.',
        librarySubhead: 'Оберіть гру нижче — якщо наважитеся — для запуску на темній сцені.',
      },
    },
    games: {
      'gta-simulator': {
        title: 'GTA Симулятор',
        description:
          'Досліджуйте відкрите 3D-місто за кермом або пішки у міській екшен-пісочниці на Unity.',
        controls: 'WASD або стрілки — рух/керування · Миша — приціл · Пробіл — стрибок/гальма',
      },
      'nitro-car': {
        title: 'Nitro.car (Автофутбол)',
        description:
          'Мчіть на реактивних авто по неоновій арені у матчах автофутболу від 1v1 до 4v4 з ботами або друзями.',
        controls: 'WASD або стрілки — керування · Пробіл/Shift — прискорення та удар · Підтримка геймпада',
      },
      'basket-hoop': {
        title: 'Баскетбольне кільце',
        description:
          'Натискайте або клікайте, щоб підкидати баскетбольний м’яч і закидати його в рухомі кільця до завершення часу.',
        controls: 'Клік, дотик або Пробіл — підкинути м’яч у кільце',
      },
      wordle: {
        title: 'Wordle (Слово)',
        description:
          'Відгадайте загадане слово з 5 літер за 6 спроб за зеленими та жовтими підказками.',
        controls: 'Вводьте літери A–Z з клавіатури чи екранних клавіш · Enter — надіслати · Backspace — стерти',
      },
      'brick-breaker': {
        title: 'Розбивач цеглин',
        description:
          'Відбивайте енергетичну кульку платформою, щоб розбити всі ряди блоків і зібрати бонуси.',
        controls: 'Стрілки ліворуч/праворуч, A/D або миша · Пробіл — запуск',
      },
      'classic-snake': {
        title: 'Класична Змійка',
        description:
          'Керуйте змійкою по сітці та збирайте яблука, поки темп прискорюється з кожним балом.',
        controls: 'Стрілки або WASD · P або Пробіл — пауза',
      },
      'tile-2048': {
        title: '2048',
        description:
          'Пересувайте плитки на полі 4×4 і поєднуйте однакові степені двійки, щоб дійти до 2048.',
        controls: 'Стрілки, WASD або свайпи · Скасування останнього ходу будь-коли',
      },
      minesweeper: {
        title: 'Сапер',
        description:
          'Знаходьте приховані міни за числовими підказками на полях 9×9, 12×12 або 14×14.',
        controls: 'Лівий клік — відкрити · Правий клік або режим прапорця — позначити',
      },
      'memory-match': {
        title: 'Знайди пару',
        description:
          'Перевертайте по дві картки на столі та знайдіть усі пари символів за найменше ходів.',
        controls: 'Натискайте на картки · Сітка 4×4 або 5×4',
      },
      'tic-tac-toe': {
        title: 'Хрестики-нулики',
        description:
          'Змагайтеся з непереможним ботом або грайте удвох із другом на полі 3×3.',
        controls: 'Натисніть на вільну клітинку · Режим 1 гравець (бот) або 2 гравці',
      },
      'space-invaders': {
        title: 'Зоряні загарбники',
        description:
          'Бороніть орбіту від хвиль прибульців, руйнівних укриттів і бонусних летючих тарілок.',
        controls: 'A/D або стрілки — рух · Пробіл — постріл лазером',
      },
      'asteroids-drift': {
        title: 'Дрейф метеорів',
        description:
          'Керуйте зорельотом з інерцією та розбивайте кристальні астероїди на уламки.',
        controls: 'A/D — поворот · W/вгору — тяга · Пробіл — вогонь',
      },
      'neon-pong': {
        title: 'Кібер-Понг',
        description:
          'Динамічний неоновий пінг-понг до 7 очок проти трьох рівнів ШІ або вдвох із другом.',
        controls: 'Миша/дотик або W/S і стрілки · 1Г бот або 2Г локально',
      },
      'mini-sudoku': {
        title: 'Студія Судоку',
        description:
          'Розв’язуйте нові сітки Судоку 6×6 і 9×9 із нотатками, перевіркою помилок та підказками.',
        controls: 'Оберіть клітинку та введіть 1–9 · Стрілки для навігації',
      },
      'nonogram-picross': {
        title: 'Піксель-нонограма',
        description:
          'Відкривайте приховані піксельні малюнки за числовими підказками на полях 5×5, 8×8 і 10×10.',
        controls: 'Лівий клік — зафарбувати · Правий клік або X — позначити порожню',
      },
      'lights-out': {
        title: 'Вимкни схему',
        description:
          'Погасіть усі світні вузли: кожне натискання перемикає хрест із 5 сусідніх клітин.',
        controls: 'Натисніть на вузол для перемикання · Доступна підказка',
      },
      'connect-four': {
        title: 'Чотири в ряд',
        description:
          'Кидайте червоні та золоті фішки на дошку 7×6, щоб зібрати чотири в ряд у будь-якому напрямку.',
        controls: 'Клік по стовпцю або клавіші 1–7 · ШІ або 2 гравці',
      },
      'checkers-duel': {
        title: 'Шашки',
        description:
          'Класичні шашки 8×8 з обов’язковим боєм, ланцюжками стрибків і перетворенням у дамку.',
        controls: 'Натисніть на шашку, потім на підсвічену клітинку · Бот або 2 гравці',
      },
      'reversi-othello': {
        title: 'Реверсі (Отелло)',
        description:
          'Оточуйте фішки суперника на дошці 8×8, щоб перевертати лінії та захоплювати кути.',
        controls: 'Натисніть на золоту точку ходу · Бот або 2 гравці',
      },
    },
  },

  zh: {
    htmlLang: 'zh-Hans',
    pageTitle: (themeLabel) => `Anthony 的游戏厅 — ${themeLabel}`,
    brandTitle: 'Anthony 的游戏厅',
    nav: {
      home: '首页',
      arcade: '街机',
      puzzles: '益智',
      board: '棋牌',
      catalogJson: 'JSON 目录',
      aboutDev: '关于开发者',
      themeBtn: '主题',
      premiumBtn: '高级版',
      settingsBtn: '设置',
    },
    categories: {
      All: '全部',
      Arcade: '街机',
      Puzzles: '益智',
      Board: '棋牌',
      Custom: '自定义',
    },
    playersLabel: (players) =>
      players === '1 Player' ? '单人' : players === '1–2 Players' ? '1–2 人' : players,
    hero: {
      playableTitles: (count) => `${count} 款可玩游戏`,
      playBtn: (title) => `立即玩 ${title}`,
      browseLibrary: '浏览游戏库',
      statGames: 'HTML/JS 游戏',
      statGenres: '游戏分类',
      statClientSide: '本地运行',
      featured: '精选推荐',
      launch: '开始',
      loadingFeatured: '正在加载精选游戏...',
      noFeatured: '暂无精选游戏',
    },
    recent: {
      heading: '继续游玩',
      subheading: '最近打开',
      play: '开始',
    },
    library: {
      heading: '全部游戏',
      searchPlaceholder: '搜索游戏...',
      searchAria: '搜索游戏',
      loading: '正在加载游戏目录...',
      loadError: '无法加载 games.json 游戏目录。',
      noMatches: '没有符合筛选条件的游戏',
      resetFilters: '重置筛选',
    },
    features: {
      step1Title: '01. 独立文件',
      step1Desc: '每款游戏都保存在独立文件夹中，使用专属 HTML、CSS 和 JavaScript，加载迅速且稳定。',
      step2Title: '02. Iframe JSON 目录',
      step2DescBefore: '每个游戏条目都把内嵌 iframe 保存在',
      step2DescAfter: '中，点击即可直接在舞台上运行。',
      step3Title: '03. 即点即切换',
      step3Desc: '在浏览器中无缝切换经典街机、数字益智和桌面棋盘游戏。',
    },
    card: {
      playingNow: '正在游玩',
      focusStage: '回到舞台',
      playGame: '开始游戏',
    },
    stage: {
      backToHome: '返回首页',
      viewIframeInJson: '在 games.json 中查看 iframe',
      moreToPlay: '更多游戏',
      seeAllGames: (count) => `查看全部 ${count} 款游戏`,
      prev: '上一款',
      next: '下一款',
      reload: '重新加载',
      fullscreen: '全屏',
      exitFull: '退出全屏',
      controlsLabel: '操作说明：',
      invalidTitle: '无效的 iframe 条目',
      invalidDesc: '请检查 games.json 中的 iframe 路径或网址是否有效。',
    },
    footer: {
      summary: (themeLabel, count) =>
        `Anthony 的游戏厅 · ${themeLabel}主题 · 共 ${count} 款网页游戏`,
      inspectJson: '查看 games.json',
      aboutDev: '关于开发者',
    },
    aboutDev: {
      kicker: '开发者寄语 · Anthony 的游戏厅',
      heading: '关于开发者',
      subscribeBtn: '在 YouTube 订阅 @SwimmingSkillz',
      browseBtn: (count) => `畅玩全部 ${count} 款游戏`,
    },
    themeModal: {
      title: '选择主题',
      intro: '为 Anthony 的游戏厅挑选喜欢的风格。选择后立即生效并保存在浏览器中。',
      selectedAria: '当前主题',
      done: '完成',
    },
    jsonModal: {
      title: 'games.json 目录',
      subtitle: '每款游戏都以 HTML iframe 嵌入字符串的形式保存在 JSON 中。',
      copy: '复制 JSON',
      copied: '已复制',
      download: '下载',
      closeAria: '关闭窗口',
    },
    premiumModal: {
      unlockTitle: '解锁高级版',
      unlockSubtitle: '请输入密码以开启高级版个性化选项与功能。',
      passwordLabel: '密码',
      passwordPlaceholder: '请输入密码...',
      wrongPassword: '密码不正确，请重试。',
      unlockBtn: '解锁',
      cancelBtn: '取消',
      showPasswordAria: '显示密码',
      hidePasswordAria: '隐藏密码',
      menuTitle: '高级版特权',
      menuSubtitle: '自定义全站字体与外观，并查看即将推出的内容。',
      fontTitle: '更改网站字体',
      fontDesc: '为全站标题、菜单和游戏卡片更换专属字体。',
      fontDefaultName: '跟随主题默认',
      glassTitle: '液态玻璃 (Liquid Glass)',
      glassDesc: '类似 Apple 的半透明磨砂玻璃与折射高光质感。',
      glassOn: '已开启',
      glassOff: '已关闭',
      gamesTitle: '高级游戏',
      gamesDesc: '更多专属精品游戏正在开发中。',
      unlockGamesBtn: '解锁高级游戏',
      comingSoon: '即将推出',
      lockBtn: '重新锁定',
      done: '完成',
    },
    themes: {
      cyberpunk: {
        label: '赛博朋克',
        desc: '深邃网格搭配霓虹青与品红',
        edition: '霓虹街机矩阵',
        headline: '高能网页游戏，一键即刻开玩',
        subtitle: '畅玩经典街机、3D 都市驾驶与烧脑逻辑谜题——全部在浏览器中流畅运行。',
        librarySubhead: '从霓虹矩阵中任选一款游戏，立即启动舞台。',
      },
      christmas: {
        label: '圣诞冬日',
        desc: '冬日暖白搭配圣诞红与松木绿',
        edition: '冬日圣诞版',
        headline: '炉火旁的温馨圣诞游戏时光',
        subtitle: '在飘雪氛围中体验街机经典、节日桌面挑战与冬季佳作——一键开玩。',
        librarySubhead: '拆开下方任意一款游戏，在冬日舞台上立刻畅玩。',
      },
      fall: {
        label: '金秋',
        desc: '暖意羊皮纸搭配琥珀橙与枫叶红',
        edition: '金秋丰收版',
        headline: '适合惬意午后的秋日经典游戏',
        subtitle: '在温暖的秋季氛围中畅玩经典街机、桌面棋局与轻松益智挑战。',
        librarySubhead: '挑选下方任意游戏，开启一段轻松的秋日对局。',
      },
      summer: {
        label: '盛夏',
        desc: '明亮晴空搭配海浪蓝与日光金',
        edition: '阳光海岸版',
        headline: '为盛夏打造的明快街机游戏',
        subtitle: '投身爽快动作、快节奏谜题与海滨经典游戏——一键开启夏日乐趣。',
        librarySubhead: '点击下方任意游戏，立刻开启清凉一夏的游玩体验。',
      },
      halloween: {
        label: '万圣夜',
        desc: '午夜深紫搭配南瓜橙与魅影紫',
        edition: '午夜惊魂版',
        headline: '属于午夜冒险的暗夜游戏厅',
        subtitle: '踏入神秘街机挑战、惊险棋盘对决与午夜谜题——就在你的浏览器里。',
        librarySubhead: '如果你敢的话，任选下方一款游戏在暗夜舞台中开启。',
      },
    },
    games: {
      'gta-simulator': {
        title: 'GTA 模拟器',
        description: '在这款 Unity 打造的开放 3D 城市中驾驶车辆或自由探索街头动作沙盒。',
        controls: 'WASD 或方向键移动/驾驶 · 鼠标瞄准 · 空格跳跃/刹车',
      },
      'nitro-car': {
        title: 'Nitro.car 火箭车球赛',
        description: '驾驶喷射火箭赛车冲入霓虹球场，与电脑或好友展开 1v1 至 4v4 狂飙足球对决。',
        controls: 'WASD 或方向键驾驶 · 空格/Shift 氮气加速与翻滚 · 支持手柄操作',
      },
      'basket-hoop': {
        title: '街机投篮 (Basket Hoop)',
        description: '点击或轻触屏幕将篮球向上弹起，在倒计时结束前精准投入移动的篮筐。',
        controls: '鼠标点击、触屏点击或按空格键弹球入筐',
      },
      wordle: {
        title: 'Wordle 猜单词',
        description: '在六次机会内根据绿色和黄色字母提示猜出隐藏的 5 字母英文单词。',
        controls: '键盘输入或点击字母键 A–Z · Enter 提交 · Backspace 删除',
      },
      'brick-breaker': {
        title: '打砖块',
        description: '用挡板反弹能量球击碎多层砖墙，接住宽挡板或多球强化道具。',
        controls: '左右方向键、A/D 或鼠标移动 · 空格发球',
      },
      'classic-snake': {
        title: '经典贪吃蛇',
        description: '操控小蛇在网格中穿行吃掉苹果，随着得分增加速度也会不断加快。',
        controls: '方向键或 WASD · P 或空格暂停',
      },
      'tile-2048': {
        title: '2048 滑块',
        description: '在 4×4 棋盘上滑动数字方块，合并相同数值直到拼出 2048。',
        controls: '方向键、WASD 或滑动 · 随时撤销上一步',
      },
      minesweeper: {
        title: '扫雷',
        description: '根据周围数字线索推理隐藏地雷的位置，支持 9×9、12×12 和 14×14 棋盘。',
        controls: '左键翻开 · 右键或插旗模式标记',
      },
      'memory-match': {
        title: '记忆翻牌',
        description: '在经典牌桌上每次翻开两张卡牌，用最少步数配对全部几何图案。',
        controls: '点击卡牌翻面 · 支持 4×4 或 5×4 布局',
      },
      'tic-tac-toe': {
        title: '井字棋',
        description: '独自挑战无敌极小极大算法电脑，或与好友在同一块 3×3 棋盘轮流对战。',
        controls: '点击空位落子 · 可切换单人电脑或双人本地对战',
      },
      'space-invaders': {
        title: '星际入侵者',
        description: '操控战机抵御成群外星入侵者、守卫可破坏掩体并击落高分飞碟。',
        controls: 'A/D 或左右方向键移动 · 空格键发射激光',
      },
      'asteroids-drift': {
        title: '陨石漂移',
        description: '驾驶矢量星际战机在太空漂移穿梭，击碎会分裂的晶体陨石群。',
        controls: 'A/D 旋转 · W 或上键推进 · 空格键开火',
      },
      'neon-pong': {
        title: '霓虹乒乓',
        description: '在七分制对决中挑战三档电脑难度或与好友同屏双人快节奏对攻。',
        controls: '鼠标/触控或 W/S 与方向键 · 可选单人 AI 或双人对战',
      },
      'mini-sudoku': {
        title: '数独工坊',
        description: '畅玩自动生成的 6×6 与 9×9 数独棋盘，支持草稿笔记、冲突提示和解题线索。',
        controls: '点击格子输入 1–9 或点按数字键盘 · 方向键切换格位',
      },
      'nonogram-picross': {
        title: '像素数织',
        description: '根据行列数字提示推理填充 5×5、8×8 与 10×10 棋盘，拼出隐藏像素画。',
        controls: '左键拖拽填色 · 右键或切换 X 工具做排除标记',
      },
      'lights-out': {
        title: '熄灯电路',
        description: '点击节点会同时翻转自身及上下左右四个邻居，把整块电路板全部熄灭即过关。',
        controls: '点击任意节点翻转十字区域 · 卡关可使用提示',
      },
      'connect-four': {
        title: '四子连珠',
        description: '向 7×6 棋盘投入红金棋子，率先在横、竖或斜向连成四子即可获胜。',
        controls: '点击列或按数字键 1–7 落子 · 可选智能 AI 或双人对战',
      },
      'checkers-duel': {
        title: '国际跳棋',
        description: '在 8×8 棋盘上吃子连跳并晋升王棋，支持人机对战与双人同屏博弈。',
        controls: '点击棋子后选择高亮落点 · 可切换单人电脑或双人模式',
      },
      'reversi-othello': {
        title: '黑白棋 (翻转棋)',
        description: '在 8×8 棋盘落子夹击对手棋子使其翻转，抢占四角赢下终局优势。',
        controls: '点击任意金色可落子提示点 · 支持策略电脑或双人对战',
      },
    },
  },
};

export function getLocalizedGame(game: GameEntry, lang: SiteLanguage): GameEntry {
  if (lang === 'en') return game;
  const t = TRANSLATIONS[lang];
  const override = t.games[game.id];
  return {
    ...game,
    title: override?.title || game.title,
    description: override?.description || game.description,
    controls: override?.controls || game.controls,
    players: t.playersLabel(game.players),
  };
}
