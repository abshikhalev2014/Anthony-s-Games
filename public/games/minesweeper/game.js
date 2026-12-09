(() => {
  const boardEl = document.getElementById('board');
  const minesLeftEl = document.getElementById('mines-left');
  const timerEl = document.getElementById('timer');
  const statusEl = document.getElementById('status-text');
  const difficultyEl = document.getElementById('difficulty');
  const flagModeBtn = document.getElementById('flag-mode-btn');
  const restartBtn = document.getElementById('restart-btn');

  const CONFIGS = {
    easy: { size: 9, mines: 10, cellPx: 38 },
    medium: { size: 12, mines: 22, cellPx: 32 },
    hard: { size: 14, mines: 34, cellPx: 28 },
  };

  let size = 9;
  let totalMines = 10;
  let grid = [];
  let firstClick = true;
  let gameOver = false;
  let flagMode = false;
  let flagsCount = 0;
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
      timerEl.textContent = String(seconds);
    }, 1000);
  }

  function initBoard() {
    const cfg = CONFIGS[difficultyEl.value] || CONFIGS.easy;
    size = cfg.size;
    totalMines = cfg.mines;
    firstClick = true;
    gameOver = false;
    flagsCount = 0;
    seconds = 0;
    stopTimer();

    timerEl.textContent = '0';
    minesLeftEl.textContent = String(totalMines);
    statusEl.textContent = 'Playing';
    statusEl.className = 'status-text';

    grid = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => ({
        r,
        c,
        mine: false,
        revealed: false,
        flagged: false,
        adjacent: 0,
      }))
    );

    boardEl.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    boardEl.style.setProperty('--cell-size', `${cfg.cellPx}px`);
    render();
  }

  function placeMines(safeR, safeC) {
    let placed = 0;
    while (placed < totalMines) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
      if (!grid[r][c].mine) {
        grid[r][c].mine = true;
        placed += 1;
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c].mine) continue;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr][nc].mine) {
              count += 1;
            }
          }
        }
        grid[r][c].adjacent = count;
      }
    }
  }

  function revealCell(r, c) {
    const cell = grid[r][c];
    if (cell.revealed || cell.flagged || gameOver) return;

    if (firstClick) {
      firstClick = false;
      placeMines(r, c);
      startTimer();
    }

    cell.revealed = true;

    if (cell.mine) {
      gameOver = true;
      stopTimer();
      revealAllMines();
      statusEl.textContent = 'Mine Hit';
      statusEl.className = 'status-text lost';
      render();
      return;
    }

    if (cell.adjacent === 0) {
      const queue = [[r, c]];
      while (queue.length > 0) {
        const [cr, cc] = queue.shift();
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
              const neighbor = grid[nr][nc];
              if (!neighbor.revealed && !neighbor.flagged && !neighbor.mine) {
                neighbor.revealed = true;
                if (neighbor.adjacent === 0) queue.push([nr, nc]);
              }
            }
          }
        }
      }
    }

    checkWin();
    render();
  }

  function toggleFlag(r, c) {
    const cell = grid[r][c];
    if (cell.revealed || gameOver) return;
    cell.flagged = !cell.flagged;
    flagsCount += cell.flagged ? 1 : -1;
    minesLeftEl.textContent = String(totalMines - flagsCount);
    render();
  }

  function revealAllMines() {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c].mine) grid[r][c].revealed = true;
      }
    }
  }

  function checkWin() {
    let safeUnrevealed = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c].mine && !grid[r][c].revealed) safeUnrevealed += 1;
      }
    }
    if (safeUnrevealed === 0) {
      gameOver = true;
      stopTimer();
      statusEl.textContent = `Cleared in ${seconds}s`;
      statusEl.className = 'status-text won';
    }
  }

  function render() {
    boardEl.innerHTML = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = grid[r][c];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cell';

        if (cell.revealed) {
          btn.classList.add('revealed');
          if (cell.mine) {
            btn.classList.add('mine');
            btn.textContent = '*';
          } else if (cell.adjacent > 0) {
            btn.classList.add(`n${cell.adjacent}`);
            btn.textContent = String(cell.adjacent);
          }
        } else if (cell.flagged) {
          btn.classList.add('flagged');
          btn.textContent = 'F';
        }

        btn.addEventListener('click', () => {
          if (flagMode) toggleFlag(r, c);
          else revealCell(r, c);
        });

        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          toggleFlag(r, c);
        });

        boardEl.appendChild(btn);
      }
    }
  }

  flagModeBtn.addEventListener('click', () => {
    flagMode = !flagMode;
    flagModeBtn.textContent = flagMode ? 'Flag Mode' : 'Reveal Mode';
    flagModeBtn.classList.toggle('active', flagMode);
  });

  difficultyEl.addEventListener('change', initBoard);
  restartBtn.addEventListener('click', initBoard);

  initBoard();
})();
