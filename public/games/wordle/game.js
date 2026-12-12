(() => {
  const MAX_ROWS = 6;
  const WORD_LEN = 5;
  const STATS_KEY = 'anthonys_wordle_stats_v1';

  const WORDS = [
    'ABOUT', 'ABOVE', 'ACTOR', 'ACUTE', 'ADAPT', 'ADMIT', 'ADOPT', 'ADULT', 'AFTER', 'AGAIN',
    'AGENT', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT', 'ALIEN', 'ALIGN', 'ALIVE', 'ALLOW',
    'ALONE', 'ALONG', 'ALTER', 'AMBER', 'AMONG', 'ANGEL', 'ANGER', 'ANGLE', 'ANGRY', 'ANKLE',
    'APPLE', 'APPLY', 'ARENA', 'ARGUE', 'ARISE', 'ARMOR', 'AROMA', 'ARROW', 'ASIDE', 'ASSET',
    'AUDIO', 'AUDIT', 'AVOID', 'AWARD', 'AWARE', 'BADGE', 'BAKER', 'BASIC', 'BASIN', 'BASIS',
    'BEACH', 'BEARD', 'BEAST', 'BEGIN', 'BEING', 'BENCH', 'BERRY', 'BIRTH', 'BLACK', 'BLADE',
    'BLAME', 'BLANK', 'BLAST', 'BLAZE', 'BLEED', 'BLEND', 'BLESS', 'BLIND', 'BLINK', 'BLOCK',
    'BLOOM', 'BLOWN', 'BOARD', 'BOOST', 'BOOTH', 'BOUND', 'BRAIN', 'BRAKE', 'BRAND', 'BRASS',
    'BRAVE', 'BREAD', 'BREAK', 'BREED', 'BRICK', 'BRIDE', 'BRIEF', 'BRING', 'BROAD', 'BROKE',
    'BROWN', 'BRUSH', 'BUILD', 'BUILT', 'BUNCH', 'BURST', 'CABIN', 'CABLE', 'CAMEL', 'CANAL',
    'CANDY', 'CANOE', 'CARGO', 'CARRY', 'CARVE', 'CATCH', 'CAUSE', 'CEDAR', 'CHAIN', 'CHAIR',
    'CHALK', 'CHAMP', 'CHANT', 'CHAOS', 'CHARM', 'CHART', 'CHASE', 'CHEAP', 'CHEAT', 'CHECK',
    'CHEEK', 'CHEER', 'CHESS', 'CHEST', 'CHIEF', 'CHILD', 'CHILL', 'CHINA', 'CHIPS', 'CHOIR',
    'CHOSE', 'CHUNK', 'CIVIL', 'CLAIM', 'CLAMP', 'CLASH', 'CLASS', 'CLEAN', 'CLEAR', 'CLERK',
    'CLICK', 'CLIFF', 'CLIMB', 'CLING', 'CLOCK', 'CLONE', 'CLOSE', 'CLOTH', 'CLOUD', 'CLOWN',
    'COACH', 'COAST', 'COBRA', 'COLOR', 'COMET', 'COMIC', 'CORAL', 'COUCH', 'COUGH', 'COULD',
    'COUNT', 'COURT', 'COVER', 'CRACK', 'CRAFT', 'CRANE', 'CRASH', 'CRATE', 'CRAWL', 'CRAZE',
    'CRAZY', 'CREAM', 'CREEK', 'CREEP', 'CREST', 'CRIME', 'CRISP', 'CROSS', 'CROWD', 'CROWN',
    'CRUSH', 'CRUST', 'CURVE', 'CYCLE', 'DAILY', 'DAIRY', 'DANCE', 'DATED', 'DEALT', 'DEATH',
    'DEBUT', 'DECAY', 'DECOR', 'DELAY', 'DELTA', 'DENSE', 'DEPOT', 'DEPTH', 'DERBY', 'DESK',
    'DEVIL', 'DIARY', 'DIGIT', 'DINER', 'DIRTY', 'DISCO', 'DITCH', 'DIVER', 'DIZZY', 'DODGE',
    'DOING', 'DONOR', 'DOUBT', 'DOUGH', 'DRAFT', 'DRAIN', 'DRAMA', 'DRANK', 'DRAWN', 'DREAD',
    'DREAM', 'DRESS', 'DRIED', 'DRIFT', 'DRILL', 'DRINK', 'DRIVE', 'DRONE', 'DROVE', 'DRUNK',
    'DRYER', 'DUCKS', 'DWARF', 'EAGER', 'EAGLE', 'EARLY', 'EARTH', 'EASEL', 'EATEN', 'EBONY',
    'EDGES', 'EERIE', 'EIGHT', 'ELBOW', 'ELDER', 'ELECT', 'ELITE', 'EMBER', 'EMPTY', 'ENEMY',
    'ENJOY', 'ENTER', 'ENTRY', 'EQUAL', 'EQUIP', 'ERASE', 'ERROR', 'ERUPT', 'ESSAY', 'ETHIC',
    'EVADE', 'EVENT', 'EVERY', 'EXACT', 'EXCEL', 'EXIST', 'EXTRA', 'FABLE', 'FACET', 'FAINT',
    'FAIRY', 'FAITH', 'FALSE', 'FANCY', 'FATAL', 'FAULT', 'FAVOR', 'FEAST', 'FENCE', 'FERRY',
    'FETCH', 'FEVER', 'FIBER', 'FIELD', 'FIERY', 'FIFTH', 'FIFTY', 'FIGHT', 'FINAL', 'FINCH',
    'FIRST', 'FIXED', 'FLAIR', 'FLAME', 'FLANK', 'FLASH', 'FLASK', 'FLEET', 'FLESH', 'FLICK',
    'FLING', 'FLINT', 'FLOAT', 'FLOCK', 'FLOOD', 'FLOOR', 'FLORA', 'FLOUR', 'FLOWN', 'FLUID',
    'FLUKE', 'FLUSH', 'FLUTE', 'FOCUS', 'FOGGY', 'FORCE', 'FORGE', 'FORTH', 'FORTY', 'FORUM',
    'FOUND', 'FRAME', 'FRANK', 'FRAUD', 'FRESH', 'FRIED', 'FRONT', 'FROST', 'FROZE', 'FRUIT',
    'FULLY', 'FUNGI', 'FUNNY', 'FUZZY', 'GAUGE', 'GHOST', 'GIANT', 'GIVEN', 'GLADE', 'GLAND',
    'GLARE', 'GLASS', 'GLEAM', 'GLIDE', 'GLINT', 'GLOBE', 'GLOOM', 'GLORY', 'GLOSS', 'GLOVE',
    'GOING', 'GRACE', 'GRADE', 'GRAIN', 'GRAND', 'GRANT', 'GRAPE', 'GRAPH', 'GRASP', 'GRASS',
    'GRAVE', 'GRAVY', 'GRAZE', 'GREAT', 'GREED', 'GREEN', 'GREET', 'GRIEF', 'GRILL', 'GRIND',
    'GRIPE', 'GROAN', 'GROOM', 'GROPE', 'GROSS', 'GROUP', 'GROVE', 'GROWL', 'GROWN', 'GUARD',
    'GUESS', 'GUEST', 'GUIDE', 'GUILD', 'GUILT', 'HABIT', 'HANDY', 'HAPPY', 'HARDY', 'HARSH',
    'HASTE', 'HASTY', 'HATCH', 'HAVEN', 'HAZEL', 'HEART', 'HEATH', 'HEAVE', 'HEAVY', 'HEDGE',
    'HEIST', 'HELLO', 'HENCE', 'HERON', 'HINGE', 'HOBBY', 'HOIST', 'HOLLY', 'HOMER', 'HONEY',
    'HONOR', 'HORSE', 'HOTEL', 'HOUND', 'HOUSE', 'HOVER', 'HUMAN', 'HUMID', 'HUMOR', 'HURRY',
    'HUSKY', 'HYPER', 'ICING', 'IDEAL', 'IMAGE', 'IMPLY', 'INDEX', 'INNER', 'INPUT', 'IRONY',
    'ISSUE', 'IVORY', 'JELLY', 'JEWEL', 'JOINT', 'JOKER', 'JOLLY', 'JOUST', 'JUDGE', 'JUICE',
    'JUICY', 'JUMBO', 'JUMPY', 'KARMA', 'KAYAK', 'KEBAB', 'KNACK', 'KNEEL', 'KNIFE', 'KNOCK',
    'KNOWN', 'KOALA', 'LABEL', 'LABOR', 'LADEN', 'LANCE', 'LARGE', 'LASER', 'LATCH', 'LATER',
    'LAUGH', 'LAYER', 'LEACH', 'LEARN', 'LEASE', 'LEAST', 'LEAVE', 'LEDGE', 'LEGAL', 'LEMON',
    'LEMUR', 'LEVEL', 'LEVER', 'LIGHT', 'LILAC', 'LIMIT', 'LINEN', 'LINER', 'LIONS', 'LIVER',
    'LLAMA', 'LOBBY', 'LOCAL', 'LODGE', 'LOFTY', 'LOGIC', 'LOOSE', 'LORRY', 'LOTUS', 'LOVER',
    'LOWER', 'LOYAL', 'LUCID', 'LUCKY', 'LUNAR', 'LUNCH', 'LUNGE', 'LYRIC', 'MACRO', 'MAGIC',
    'MAGMA', 'MAJOR', 'MAKER', 'MANGO', 'MANOR', 'MAPLE', 'MARCH', 'MARRY', 'MARSH', 'MASON',
    'MATCH', 'MAYBE', 'MAYOR', 'MEALY', 'MEANT', 'MEDAL', 'MEDIA', 'MELON', 'MERCY', 'MERGE',
    'MERIT', 'MERRY', 'METAL', 'METER', 'METRO', 'MICRO', 'MIDST', 'MIGHT', 'MIMIC', 'MINCE',
    'MINER', 'MINOR', 'MINTY', 'MINUS', 'MIRTH', 'MISTY', 'MODEL', 'MOIST', 'MOLAR', 'MONEY',
    'MONTH', 'MOODY', 'MOOSE', 'MORAL', 'MOSSY', 'MOTEL', 'MOTOR', 'MOTTO', 'MOUND', 'MOUNT',
    'MOURN', 'MOUSE', 'MOUTH', 'MOVIE', 'MUDDY', 'MURAL', 'MUSIC', 'MYTHS', 'NAIVE', 'NASAL',
    'NASTY', 'NAVAL', 'NERVE', 'NEVER', 'NEWER', 'NEWLY', 'NICHE', 'NIGHT', 'NINJA', 'NINTH',
    'NOBLE', 'NOISE', 'NOISY', 'NORTH', 'NOTCH', 'NOTES', 'NOVEL', 'NUDGE', 'NURSE', 'NYLON',
    'OASIS', 'OCEAN', 'OFFER', 'OFTEN', 'OLIVE', 'OMEGA', 'ONION', 'ONSET', 'OPERA', 'OPTIC',
    'ORBIT', 'ORDER', 'ORGAN', 'OTHER', 'OTTER', 'OUGHT', 'OUNCE', 'OUTER', 'OVARY', 'OWNED',
    'OWNER', 'OXIDE', 'OZONE', 'PADDY', 'PAGAN', 'PAINT', 'PANEL', 'PANIC', 'PAPER', 'PARKA',
    'PARTY', 'PASTA', 'PASTE', 'PATCH', 'PATIO', 'PAUSE', 'PEACE', 'PEACH', 'PEARL', 'PECAN',
    'PEDAL', 'PENNY', 'PERCH', 'PERIL', 'PERKY', 'PESTO', 'PETAL', 'PETTY', 'PHASE', 'PHONE',
    'PHOTO', 'PIANO', 'PIECE', 'PILOT', 'PINCH', 'PINEY', 'PINKY', 'PIPER', 'PIXEL', 'PIZZA',
    'PLACE', 'PLAID', 'PLAIN', 'PLANE', 'PLANK', 'PLANT', 'PLATE', 'PLAZA', 'PLEAD', 'PLEAT',
    'PLUCK', 'PLUMB', 'PLUME', 'PLUMP', 'PLUSH', 'POINT', 'POISE', 'POKER', 'POLAR', 'POLKA',
    'POPPY', 'PORCH', 'POSER', 'POUCH', 'POUND', 'POWER', 'PRANK', 'PRESS', 'PRICE', 'PRIDE',
    'PRIME', 'PRINT', 'PRIOR', 'PRISM', 'PRIZE', 'PROBE', 'PRONE', 'PROOF', 'PROSE', 'PROUD',
    'PROVE', 'PROWL', 'PRUNE', 'PULSE', 'PUNCH', 'PUPIL', 'PUPPY', 'PURGE', 'PURSE', 'QUACK',
    'QUAIL', 'QUAKE', 'QUALM', 'QUART', 'QUASH', 'QUEEN', 'QUERY', 'QUEST', 'QUEUE', 'QUICK',
    'QUIET', 'QUILL', 'QUILT', 'QUIRK', 'QUITE', 'QUOTA', 'QUOTE', 'RABBI', 'RACER', 'RADAR',
    'RADIO', 'RAINY', 'RAISE', 'RALLY', 'RANCH', 'RANGE', 'RAPID', 'RATIO', 'RAZOR', 'REACH',
    'REACT', 'READY', 'REALM', 'REBEL', 'RECAP', 'REFER', 'REIGN', 'RELAX', 'RELAY', 'RELIC',
    'REMIT', 'RENEW', 'REPAY', 'REPEL', 'REPLY', 'RESET', 'RESIN', 'RETRO', 'RIDER', 'RIDGE',
    'RIFLE', 'RIGHT', 'RIGID', 'RINSE', 'RISEN', 'RISKY', 'RIVAL', 'RIVER', 'ROAST', 'ROBIN',
    'ROBOT', 'ROCKY', 'RODEO', 'ROGUE', 'ROOST', 'ROTOR', 'ROUGE', 'ROUGH', 'ROUND', 'ROUTE',
    'ROVER', 'ROYAL', 'RUGBY', 'RULER', 'RUMOR', 'RURAL', 'RUSTY', 'SADLY', 'SAINT', 'SALAD',
    'SALON', 'SALSA', 'SALTY', 'SANDY', 'SAUCE', 'SAUNA', 'SAVOR', 'SAVVY', 'SCALE', 'SCALP',
    'SCARE', 'SCARF', 'SCARY', 'SCENE', 'SCENT', 'SCOLD', 'SCOOP', 'SCOPE', 'SCORE', 'SCORN',
    'SCOUT', 'SCRAM', 'SCRAP', 'SCREW', 'SCRUB', 'SEIZE', 'SENSE', 'SERUM', 'SERVE', 'SEVEN',
    'SEVER', 'SHADE', 'SHADY', 'SHAFT', 'SHAKE', 'SHAKY', 'SHALL', 'SHAME', 'SHAPE', 'SHARD',
    'SHARE', 'SHARK', 'SHARP', 'SHAVE', 'SHAWL', 'SHEAR', 'SHEEN', 'SHEEP', 'SHEER', 'SHEET',
    'SHELF', 'SHELL', 'SHIFT', 'SHINE', 'SHINY', 'SHIRE', 'SHIRT', 'SHOCK', 'SHONE', 'SHOOK',
    'SHOOT', 'SHORE', 'SHORT', 'SHOUT', 'SHOVE', 'SHOWN', 'SHOWY', 'SHRUB', 'SHRUG', 'SHUCK',
    'SHUNT', 'SIEGE', 'SIGHT', 'SIGMA', 'SILKY', 'SILLY', 'SINCE', 'SIREN', 'SIXTH', 'SIXTY',
    'SKATE', 'SKIER', 'SKILL', 'SKIMP', 'SKIRT', 'SKULL', 'SKUNK', 'SLACK', 'SLANT', 'SLASH',
    'SLATE', 'SLEEK', 'SLEEP', 'SLEET', 'SLICE', 'SLICK', 'SLIDE', 'SLIME', 'SLING', 'SLINK',
    'SLOPE', 'SLOTH', 'SLUMP', 'SLUNG', 'SLURP', 'SMACK', 'SMALL', 'SMART', 'SMASH', 'SMEAR',
    'SMELL', 'SMELT', 'SMILE', 'SMIRK', 'SMITE', 'SMITH', 'SMOKE', 'SMOKY', 'SNACK', 'SNAIL',
    'SNAKE', 'SNARE', 'SNARL', 'SNEAK', 'SNIFF', 'SNORE', 'SNORT', 'SNOUT', 'SNOWY', 'SNUCK',
    'SOAPY', 'SOBER', 'SOLAR', 'SOLID', 'SOLVE', 'SONAR', 'SONIC', 'SORRY', 'SOUND', 'SOUTH',
    'SPACE', 'SPADE', 'SPARE', 'SPARK', 'SPASM', 'SPAWN', 'SPEAK', 'SPEAR', 'SPECK', 'SPEED',
    'SPELL', 'SPEND', 'SPENT', 'SPICE', 'SPICY', 'SPIED', 'SPIKE', 'SPILL', 'SPINE', 'SPINY',
    'SPIRE', 'SPITE', 'SPLIT', 'SPOIL', 'SPOKE', 'SPOOF', 'SPOOK', 'SPOOL', 'SPOON', 'SPORT',
    'SPOUT', 'SPRAY', 'SPREE', 'SPRIG', 'SPUNK', 'SPURN', 'SQUAD', 'SQUAT', 'SQUID', 'STACK',
    'STAFF', 'STAGE', 'STAIN', 'STAIR', 'STAKE', 'STALE', 'STALK', 'STALL', 'STAMP', 'STAND',
    'STANK', 'STARE', 'STARK', 'START', 'STASH', 'STATE', 'STAVE', 'STEAD', 'STEAK', 'STEAL',
    'STEAM', 'STEEL', 'STEEP', 'STEER', 'STERN', 'STICK', 'STIFF', 'STILL', 'STILT', 'STING',
    'STINK', 'STINT', 'STOCK', 'STOIC', 'STOKE', 'STOLE', 'STOMP', 'STONE', 'STONY', 'STOOD',
    'STOOL', 'STOOP', 'STORE', 'STORK', 'STORM', 'STORY', 'STOUT', 'STOVE', 'STRAP', 'STRAW',
    'STRAY', 'STRIP', 'STRUT', 'STUCK', 'STUDY', 'STUFF', 'STUMP', 'STUNG', 'STUNK', 'STUNT',
    'STYLE', 'SUAVE', 'SUGAR', 'SUITE', 'SULKY', 'SUNNY', 'SUPER', 'SURGE', 'SUSHI', 'SWAMP',
    'SWARM', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL', 'SWEPT', 'SWIFT', 'SWINE', 'SWING',
    'SWIPE', 'SWIRL', 'SWISH', 'SWOON', 'SWOOP', 'SWORD', 'SWORE', 'SWORN', 'SWUNG', 'SYRUP',
    'TABLE', 'TABOO', 'TACIT', 'TACKY', 'TAFFY', 'TAINT', 'TAKEN', 'TALLY', 'TALON', 'TANGO',
    'TANGY', 'TAPER', 'TAPIR', 'TARDY', 'TASTE', 'TASTY', 'TAUNT', 'TAWNY', 'TEACH', 'TEARY',
    'TEASE', 'TEDDY', 'TEETH', 'TEMPO', 'TENOR', 'TENSE', 'TENTH', 'TEPID', 'TERMS', 'TERRA',
    'TERSE', 'THANK', 'THEFT', 'THEIR', 'THEME', 'THERE', 'THESE', 'THICK', 'THIEF', 'THIGH',
    'THING', 'THINK', 'THIRD', 'THORN', 'THOSE', 'THREE', 'THREW', 'THROB', 'THROW', 'THUMB',
    'THUMP', 'THYME', 'TIARA', 'TIBIA', 'TIDAL', 'TIGER', 'TIGHT', 'TILDE', 'TIMER', 'TIMID',
    'TIPSY', 'TITAN', 'TITLE', 'TOAST', 'TODAY', 'TODDY', 'TOKEN', 'TONAL', 'TONGA', 'TONIC',
    'TOOTH', 'TOPAZ', 'TOPIC', 'TORCH', 'TORSO', 'TOTAL', 'TOTEM', 'TOUCH', 'TOUGH', 'TOWEL',
    'TOWER', 'TOXIC', 'TOXIN', 'TRACE', 'TRACK', 'TRACT', 'TRADE', 'TRAIL', 'TRAIN', 'TRAIT',
    'TRAMP', 'TRASH', 'TRAWL', 'TREAD', 'TREAT', 'TREND', 'TRIAD', 'TRIAL', 'TRIBE', 'TRICK',
    'TRIED', 'TRIPE', 'TRITE', 'TROLL', 'TROOP', 'TROPE', 'TROUT', 'TROVE', 'TRUCE', 'TRUCK',
    'TRULY', 'TRUMP', 'TRUNK', 'TRUSS', 'TRUST', 'TRUTH', 'TRYST', 'TUBAL', 'TUBER', 'TULIP',
    'TUMOR', 'TUNIC', 'TURBO', 'TUTOR', 'TWANG', 'TWEAK', 'TWEED', 'TWEET', 'TWICE', 'TWIGS',
    'TWILL', 'TWINE', 'TWIRL', 'TWIST', 'TWIXT', 'ULTRA', 'UMBRA', 'UNCLE', 'UNDER', 'UNDID',
    'UNDUE', 'UNFED', 'UNFIT', 'UNIFY', 'UNION', 'UNITE', 'UNITY', 'UNLIT', 'UNMET', 'UNSET',
    'UNTIE', 'UNTIL', 'UNWED', 'UNZIP', 'UPPER', 'UPSET', 'URBAN', 'URINE', 'USAGE', 'USHER',
    'USING', 'USUAL', 'USURP', 'UTTER', 'VAGUE', 'VALET', 'VALID', 'VALOR', 'VALUE', 'VALVE',
    'VAPID', 'VAPOR', 'VAULT', 'VAUNT', 'VEGAN', 'VENOM', 'VENUE', 'VERGE', 'VERSE', 'VERSO',
    'VERVE', 'VICAR', 'VIDEO', 'VIGIL', 'VIGOR', 'VILLA', 'VINYL', 'VIOLA', 'VIPER', 'VIRAL',
    'VIRUS', 'VISIT', 'VISOR', 'VISTA', 'VITAL', 'VIVID', 'VIXEN', 'VOCAL', 'VODKA', 'VOGUE',
    'VOICE', 'VOILA', 'VOMIT', 'VOTER', 'VOUCH', 'VOWEL', 'VYING', 'WACKY', 'WAFER', 'WAGER',
    'WAGON', 'WAIST', 'WAIVE', 'WALTZ', 'WARTY', 'WASTE', 'WATCH', 'WATER', 'WAVER', 'WAXEN',
    'WEARY', 'WEAVE', 'WEDGE', 'WEEDY', 'WEIGH', 'WEIRD', 'WELCH', 'WELSH', 'WENCH', 'WHACK',
    'WHALE', 'WHARF', 'WHEAT', 'WHEEL', 'WHELP', 'WHERE', 'WHICH', 'WHIFF', 'WHILE', 'WHINE',
    'WHINY', 'WHIRL', 'WHISK', 'WHITE', 'WHOLE', 'WHOOP', 'WHOSE', 'WIDEN', 'WIDER', 'WIDOW',
    'WIDTH', 'WIELD', 'WIGHT', 'WILLY', 'WIMPY', 'WINCE', 'WINCH', 'WINDY', 'WISER', 'WISPY',
    'WITCH', 'WITTY', 'WOKEN', 'WOMAN', 'WOMEN', 'WOODY', 'WOOER', 'WOOZY', 'WORDY', 'WORLD',
    'WORRY', 'WORSE', 'WORST', 'WORTH', 'WOULD', 'WOUND', 'WOVEN', 'WRACK', 'WRATH', 'WREAK',
    'WRECK', 'WREST', 'WRING', 'WRIST', 'WRITE', 'WRONG', 'WROTE', 'WRUNG', 'WRYLY', 'YACHT',
    'YEARN', 'YEAST', 'YIELD', 'YOUNG', 'YOUTH', 'ZEBRA', 'ZESTY', 'ZONAL'
  ];

  const KEYBOARD_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
  ];

  const WIN_PRAISE = ['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'];

  const boardEl = document.getElementById('board');
  const keyboardEl = document.getElementById('keyboard');
  const toastEl = document.getElementById('toast');
  const overlayEl = document.getElementById('overlay');
  const overlayKickerEl = document.getElementById('overlay-kicker');
  const overlayTitleEl = document.getElementById('overlay-title');
  const overlayWordEl = document.getElementById('overlay-word');
  const overlayDescEl = document.getElementById('overlay-desc');
  const streakEl = document.getElementById('streak');
  const winsEl = document.getElementById('wins');
  const soundBtn = document.getElementById('sound-btn');
  const newGameBtn = document.getElementById('new-game-btn');
  const playAgainBtn = document.getElementById('play-again-btn');

  let targetWord = '';
  let grid = [];
  let rowIndex = 0;
  let colIndex = 0;
  let gameOver = false;
  let soundEnabled = true;
  let audioCtx = null;
  let toastTimer = null;
  let keyStatuses = {};
  let stats = loadStats();

  function loadStats() {
    try {
      const saved = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      return {
        wins: Number(saved.wins) || 0,
        streak: Number(saved.streak) || 0,
      };
    } catch {
      return { wins: 0, streak: 0 };
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage failures in sandboxed contexts
    }
    streakEl.textContent = String(stats.streak);
    winsEl.textContent = String(stats.wins);
  }

  function playTone(freq, duration, delay = 0, type = 'sine', gainVal = 0.05) {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const start = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration);
    } catch {
      // Audio unavailable
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 1500);
  }

  function buildBoard() {
    boardEl.innerHTML = '';
    for (let r = 0; r < MAX_ROWS; r++) {
      const rowEl = document.createElement('div');
      rowEl.className = 'row';
      rowEl.dataset.row = String(r);
      for (let c = 0; c < WORD_LEN; c++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.row = String(r);
        tile.dataset.col = String(c);
        rowEl.appendChild(tile);
      }
      boardEl.appendChild(rowEl);
    }
  }

  function buildKeyboard() {
    keyboardEl.innerHTML = '';
    KEYBOARD_ROWS.forEach((keys) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'key-row';
      keys.forEach((key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = key.length > 1 ? 'key wide' : 'key';
        btn.dataset.key = key;
        btn.textContent = key === 'BACK' ? 'DEL' : key;
        btn.addEventListener('click', () => handleInput(key));
        rowEl.appendChild(btn);
      });
      keyboardEl.appendChild(rowEl);
    });
  }

  function getTile(r, c) {
    return boardEl.querySelector(`.tile[data-row="${r}"][data-col="${c}"]`);
  }

  function refreshKeyStyles() {
    const buttons = keyboardEl.querySelectorAll('.key');
    buttons.forEach((btn) => {
      const k = btn.dataset.key;
      btn.classList.remove('correct', 'present', 'absent');
      if (k && keyStatuses[k]) {
        btn.classList.add(keyStatuses[k]);
      }
    });
  }

  function upgradeKeyStatus(letter, nextState) {
    const rank = { absent: 1, present: 2, correct: 3 };
    const current = keyStatuses[letter];
    if (!current || rank[nextState] > rank[current]) {
      keyStatuses[letter] = nextState;
    }
  }

  function evaluateGuess(guess, target) {
    const result = Array(WORD_LEN).fill('absent');
    const counts = {};

    for (let i = 0; i < WORD_LEN; i++) {
      const ch = target[i];
      counts[ch] = (counts[ch] || 0) + 1;
    }

    for (let i = 0; i < WORD_LEN; i++) {
      if (guess[i] === target[i]) {
        result[i] = 'correct';
        counts[guess[i]]--;
      }
    }

    for (let i = 0; i < WORD_LEN; i++) {
      if (result[i] === 'correct') continue;
      const ch = guess[i];
      if (counts[ch] > 0) {
        result[i] = 'present';
        counts[ch]--;
      }
    }

    return result;
  }

  function looksPlausibleWord(guess) {
    if (WORDS.includes(guess)) return true;
    if (!/^[A-Z]{5}$/.test(guess)) return false;
    if (!/[AEIOUY]/.test(guess)) return false;
    if (/(.)\1\1\1/.test(guess)) return false;
    return true;
  }

  function shakeCurrentRow() {
    const rowEl = boardEl.querySelector(`.row[data-row="${rowIndex}"]`);
    if (!rowEl) return;
    rowEl.classList.remove('shake');
    void rowEl.offsetWidth;
    rowEl.classList.add('shake');
  }

  function showResultModal(won) {
    if (won) {
      overlayKickerEl.textContent = 'PUZZLE SOLVED';
      overlayTitleEl.textContent = WIN_PRAISE[Math.min(rowIndex, WIN_PRAISE.length - 1)];
      overlayDescEl.textContent = `Solved in ${rowIndex + 1} ${rowIndex === 0 ? 'guess' : 'guesses'}.`;
    } else {
      overlayKickerEl.textContent = 'OUT OF GUESSES';
      overlayTitleEl.textContent = 'Better Luck Next Time';
      overlayDescEl.textContent = 'The secret word is shown above. Try a fresh board!';
    }
    overlayWordEl.textContent = targetWord;
    overlayEl.classList.remove('hidden');
  }

  function submitGuess() {
    if (colIndex < WORD_LEN) {
      shakeCurrentRow();
      showToast('Not enough letters');
      playTone(170, 0.1, 0, 'triangle', 0.05);
      return;
    }

    const guess = grid[rowIndex].join('');
    if (!looksPlausibleWord(guess)) {
      shakeCurrentRow();
      showToast('Enter a valid 5-letter word');
      playTone(170, 0.1, 0, 'triangle', 0.05);
      return;
    }

    const states = evaluateGuess(guess, targetWord);
    const activeRow = rowIndex;
    const isWin = states.every((s) => s === 'correct');

    for (let c = 0; c < WORD_LEN; c++) {
      const tile = getTile(activeRow, c);
      const state = states[c];
      setTimeout(() => {
        tile.classList.add('reveal', state);
        playTone(state === 'correct' ? 540 : state === 'present' ? 420 : 280, 0.08, 0, 'sine', 0.035);
      }, c * 90);
      upgradeKeyStatus(guess[c], state);
    }

    setTimeout(() => {
      refreshKeyStyles();
      if (isWin) {
        gameOver = true;
        stats.wins += 1;
        stats.streak += 1;
        saveStats();
        [523, 659, 784, 1046].forEach((freq, i) => playTone(freq, 0.16, i * 0.08, 'triangle', 0.06));
        setTimeout(() => showResultModal(true), 240);
      } else if (activeRow + 1 >= MAX_ROWS) {
        gameOver = true;
        stats.streak = 0;
        saveStats();
        playTone(220, 0.25, 0, 'sawtooth', 0.04);
        setTimeout(() => showResultModal(false), 240);
      } else {
        rowIndex += 1;
        colIndex = 0;
      }
    }, WORD_LEN * 95 + 60);
  }

  function handleInput(rawKey) {
    if (gameOver) {
      if (rawKey === 'ENTER') startNewGame();
      return;
    }

    const key = rawKey.toUpperCase();
    if (key === 'ENTER') {
      submitGuess();
      return;
    }

    if (key === 'BACK' || key === 'BACKSPACE' || key === 'DEL') {
      if (colIndex > 0) {
        colIndex -= 1;
        grid[rowIndex][colIndex] = '';
        const tile = getTile(rowIndex, colIndex);
        tile.textContent = '';
        tile.classList.remove('filled');
        playTone(240, 0.04, 0, 'sine', 0.025);
      }
      return;
    }

    if (/^[A-Z]$/.test(key) && colIndex < WORD_LEN) {
      grid[rowIndex][colIndex] = key;
      const tile = getTile(rowIndex, colIndex);
      tile.textContent = key;
      tile.classList.add('filled');
      colIndex += 1;
      playTone(360 + colIndex * 22, 0.045, 0, 'sine', 0.03);
    }
  }

  function startNewGame() {
    targetWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    grid = Array.from({ length: MAX_ROWS }, () => Array(WORD_LEN).fill(''));
    rowIndex = 0;
    colIndex = 0;
    gameOver = false;
    keyStatuses = {};
    overlayEl.classList.add('hidden');
    buildBoard();
    refreshKeyStyles();
  }

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      handleInput('ENTER');
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleInput('BACK');
    } else if (/^[a-zA-Z]$/.test(e.key)) {
      handleInput(e.key.toUpperCase());
    }
  });

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? 'Sound On' : 'Sound Off';
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  });

  newGameBtn.addEventListener('click', startNewGame);
  playAgainBtn.addEventListener('click', startNewGame);

  saveStats();
  buildKeyboard();
  startNewGame();
})();
