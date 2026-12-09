(() => {
  const gridEl = document.getElementById('grid');
  const movesEl = document.getElementById('moves');
  const pairsEl = document.getElementById('pairs');
  const timerEl = document.getElementById('timer');
  const sizeSelect = document.getElementById('size-select');
  const restartBtn = document.getElementById('restart-btn');
  const banner = document.getElementById('banner');
  const bannerText = document.getElementById('banner-text');
  const playAgainBtn = document.getElementById('play-again-btn');

  const SYMBOLS = ['♠', '♥', '♦', '♣', '★', '☀', '☾', '▲', '◆', '●'];
  const COLORS = {
    '♠': '#0f172a',
    '♥': '#dc2626',
    '♦': '#dc2626',
    '♣': '#0f172a',
    '★': '#d97706',
    '☀': '#ea580c',
    '☾': '#2563eb',
    '▲': '#059669',
    '◆': '#4338ca',
    '●': '#0d9488',
  };

  let cards = [];
  let flippedIndices = [];
  let lock = false;
  let moves = 0;
  let matchedPairs = 0;
  let totalPairs = 8;
  let seconds = 0;
  let timerId = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      seconds += 1;
      timerEl.textContent = `${seconds}s`;
    }, 1000);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function initGame() {
    const count = Number(sizeSelect.value || 16);
    totalPairs = count / 2;
    const cols = count === 20 ? 5 : 4;
    gridEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    const chosen = SYMBOLS.slice(0, totalPairs);
    const deck = shuffle([...chosen, ...chosen]);

    cards = deck.map((symbol, idx) => ({
      id: idx,
      symbol,
      flipped: false,
      matched: false,
    }));

    flippedIndices = [];
    lock = false;
    moves = 0;
    matchedPairs = 0;
    seconds = 0;
    stopTimer();

    movesEl.textContent = '0';
    pairsEl.textContent = `0 / ${totalPairs}`;
    timerEl.textContent = '0s';
    banner.classList.add('hidden');
    render();
  }

  function flipCard(idx) {
    const card = cards[idx];
    if (lock || card.flipped || card.matched) return;

    if (moves === 0 && flippedIndices.length === 0 && !timerId) {
      startTimer();
    }

    card.flipped = true;
    flippedIndices.push(idx);
    render();

    if (flippedIndices.length === 2) {
      moves += 1;
      movesEl.textContent = String(moves);
      const [firstIdx, secondIdx] = flippedIndices;
      const first = cards[firstIdx];
      const second = cards[secondIdx];

      if (first.symbol === second.symbol) {
        first.matched = true;
        second.matched = true;
        matchedPairs += 1;
        pairsEl.textContent = `${matchedPairs} / ${totalPairs}`;
        flippedIndices = [];
        render();

        if (matchedPairs === totalPairs) {
          stopTimer();
          bannerText.textContent = `Cleared in ${moves} moves and ${seconds}s!`;
          banner.classList.remove('hidden');
        }
      } else {
        lock = true;
        setTimeout(() => {
          first.flipped = false;
          second.flipped = false;
          flippedIndices = [];
          lock = false;
          render();
        }, 620);
      }
    }
  }

  function render() {
    gridEl.innerHTML = '';
    cards.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card';
      btn.setAttribute('aria-label', card.flipped || card.matched ? card.symbol : 'Hidden card');

      if (card.matched) btn.classList.add('matched');
      else if (card.flipped) btn.classList.add('flipped');

      if (card.flipped || card.matched) {
        btn.textContent = card.symbol;
        btn.style.color = COLORS[card.symbol] || '#0f172a';
      } else {
        const mark = document.createElement('span');
        mark.className = 'card-back-mark';
        btn.appendChild(mark);
      }

      btn.addEventListener('click', () => flipCard(idx));
      gridEl.appendChild(btn);
    });
  }

  sizeSelect.addEventListener('change', initGame);
  restartBtn.addEventListener('click', initGame);
  playAgainBtn.addEventListener('click', initGame);

  initGame();
})();
