(() => {
  const gridEl = document.getElementById('grid');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const undoBtn = document.getElementById('undo-btn');
  const restartBtn = document.getElementById('restart-btn');
  const overlay = document.getElementById('overlay');
  const overlayTitle = document.getElementById('overlay-title');
  const overlayDesc = document.getElementById('overlay-desc');
  const continueBtn = document.getElementById('continue-btn');
  const playAgainBtn = document.getElementById('play-again-btn');

  const BEST_KEY = 'arcade_2048_best';
  let board = [];
  let score = 0;
  let best = Number(localStorage.getItem(BEST_KEY) || 0);
  let prevState = null;
  let wonAcknowledged = false;

  bestEl.textContent = String(best);

  function emptyBoard() {
    return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  }

  function addRandomTile(b) {
    const empty = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (b[r][c] === 0) empty.push([r, c]);
      }
    }
    if (empty.length === 0) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    b[r][c] = Math.random() < 0.9 ? 2 : 4;
  }

  function startNewGame() {
    board = emptyBoard();
    score = 0;
    prevState = null;
    wonAcknowledged = false;
    addRandomTile(board);
    addRandomTile(board);
    overlay.classList.add('hidden');
    render();
  }

  function slideLine(line) {
    const nonZero = line.filter((v) => v !== 0);
    let gained = 0;
    const merged = [];
    for (let i = 0; i < nonZero.length; i++) {
      if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
        const val = nonZero[i] * 2;
        merged.push(val);
        gained += val;
        i += 1;
      } else {
        merged.push(nonZero[i]);
      }
    }
    while (merged.length < 4) merged.push(0);
    return { merged, gained };
  }

  function rotateClockwise(b) {
    const next = emptyBoard();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        next[c][3 - r] = b[r][c];
      }
    }
    return next;
  }

  function move(dir) {
    // 0: left, 1: up, 2: right, 3: down
    const snapshot = board.map((row) => [...row]);
    const prevScore = score;
    let working = board.map((row) => [...row]);
    const rotations = (4 - dir) % 4;

    for (let i = 0; i < rotations; i++) working = rotateClockwise(working);

    let changed = false;
    let gainedTotal = 0;
    for (let r = 0; r < 4; r++) {
      const { merged, gained } = slideLine(working[r]);
      if (merged.some((v, idx) => v !== working[r][idx])) changed = true;
      working[r] = merged;
      gainedTotal += gained;
    }

    for (let i = 0; i < (4 - rotations) % 4; i++) working = rotateClockwise(working);

    if (!changed) return;

    prevState = { board: snapshot, score: prevScore };
    board = working;
    score += gainedTotal;
    addRandomTile(board);
    render();
    checkEndState();
  }

  function canMove() {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (board[r][c] === 0) return true;
        if (r + 1 < 4 && board[r][c] === board[r + 1][c]) return true;
        if (c + 1 < 4 && board[r][c] === board[r][c + 1]) return true;
      }
    }
    return false;
  }

  function checkEndState() {
    if (!wonAcknowledged && board.some((row) => row.some((v) => v >= 2048))) {
      wonAcknowledged = true;
      overlayTitle.textContent = 'You Reached 2048';
      overlayDesc.textContent = `Score: ${score}. Keep going or start a new board.`;
      continueBtn.style.display = 'inline-block';
      overlay.classList.remove('hidden');
      return;
    }

    if (!canMove()) {
      overlayTitle.textContent = 'No Moves Left';
      overlayDesc.textContent = `Final score: ${score}.`;
      continueBtn.style.display = 'none';
      overlay.classList.remove('hidden');
    }
  }

  function render() {
    gridEl.innerHTML = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const val = board[r][c];
        const cell = document.createElement('div');
        cell.className = 'cell';
        if (val > 0) {
          cell.setAttribute('data-v', String(val));
          cell.textContent = String(val);
        }
        gridEl.appendChild(cell);
      }
    }

    scoreEl.textContent = String(score);
    if (score > best) {
      best = score;
      localStorage.setItem(BEST_KEY, String(best));
    }
    bestEl.textContent = String(best);
    undoBtn.disabled = !prevState;
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (e.key === 'ArrowLeft' || k === 'a') {
      e.preventDefault();
      move(0);
    } else if (e.key === 'ArrowUp' || k === 'w') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowRight' || k === 'd') {
      e.preventDefault();
      move(2);
    } else if (e.key === 'ArrowDown' || k === 's') {
      e.preventDefault();
      move(3);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  const wrap = document.querySelector('.board-wrap');

  wrap.addEventListener('touchstart', (e) => {
    if (e.touches[0]) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  });

  wrap.addEventListener('touchend', (e) => {
    if (!e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 2 : 0);
    else move(dy > 0 ? 3 : 1);
  });

  undoBtn.addEventListener('click', () => {
    if (!prevState) return;
    board = prevState.board;
    score = prevState.score;
    prevState = null;
    overlay.classList.add('hidden');
    render();
  });

  restartBtn.addEventListener('click', startNewGame);
  playAgainBtn.addEventListener('click', startNewGame);
  continueBtn.addEventListener('click', () => overlay.classList.add('hidden'));

  startNewGame();
})();
