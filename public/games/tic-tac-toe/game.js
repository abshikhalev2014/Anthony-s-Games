(() => {
  const boardEl = document.getElementById('board');
  const turnLabel = document.getElementById('turn-label');
  const scoreXEl = document.getElementById('score-x');
  const scoreOEl = document.getElementById('score-o');
  const scoreDEl = document.getElementById('score-d');
  const modeSelect = document.getElementById('mode-select');
  const restartBtn = document.getElementById('restart-btn');

  const WINS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let board = Array(9).fill('');
  let turn = 'X';
  let gameOver = false;
  let botThinking = false;
  let scores = { X: 0, O: 0, D: 0 };

  function checkWinner(b) {
    for (const line of WINS) {
      const [a, bIdx, c] = line;
      if (b[a] && b[a] === b[bIdx] && b[a] === b[c]) {
        return { winner: b[a], line };
      }
    }
    if (b.every((v) => v !== '')) return { winner: 'D', line: [] };
    return null;
  }

  function minimax(b, isMax) {
    const res = checkWinner(b);
    if (res) {
      if (res.winner === 'O') return 10;
      if (res.winner === 'X') return -10;
      return 0;
    }

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!b[i]) {
          b[i] = 'O';
          best = Math.max(best, minimax(b, false));
          b[i] = '';
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!b[i]) {
          b[i] = 'X';
          best = Math.min(best, minimax(b, true));
          b[i] = '';
        }
      }
      return best;
    }
  }

  function bestBotMove() {
    let bestScore = -Infinity;
    let move = -1;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        const score = minimax(board, false);
        board[i] = '';
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    }
    return move;
  }

  function finishRound(res) {
    gameOver = true;
    if (res.winner === 'D') {
      scores.D += 1;
      turnLabel.textContent = 'Draw Round';
    } else {
      scores[res.winner] += 1;
      turnLabel.textContent = `${res.winner} Wins!`;
    }
    scoreXEl.textContent = String(scores.X);
    scoreOEl.textContent = String(scores.O);
    scoreDEl.textContent = String(scores.D);
    render(res.line);
  }

  function makeMove(idx) {
    if (board[idx] || gameOver || botThinking) return;
    board[idx] = turn;

    const res = checkWinner(board);
    if (res) {
      finishRound(res);
      return;
    }

    turn = turn === 'X' ? 'O' : 'X';
    turnLabel.textContent = `${turn}'s Turn`;
    render();

    if (modeSelect.value === 'bot' && turn === 'O') {
      botThinking = true;
      turnLabel.textContent = 'Bot is thinking...';
      setTimeout(() => {
        const botIdx = bestBotMove();
        botThinking = false;
        if (botIdx !== -1 && !gameOver) {
          board[botIdx] = 'O';
          const botRes = checkWinner(board);
          if (botRes) {
            finishRound(botRes);
          } else {
            turn = 'X';
            turnLabel.textContent = "X's Turn";
            render();
          }
        }
      }, 480);
    }
  }

  function newRound() {
    board = Array(9).fill('');
    turn = 'X';
    gameOver = false;
    botThinking = false;
    turnLabel.textContent = "X's Turn";
    render();
  }

  function render(winLine = []) {
    boardEl.innerHTML = '';
    board.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cell';
      if (val) {
        btn.classList.add(val.toLowerCase());
        btn.textContent = val;
      }
      if (winLine.includes(idx)) btn.classList.add('win');
      btn.disabled = Boolean(val) || gameOver || botThinking;
      btn.setAttribute('aria-label', val ? `Cell ${idx + 1}: ${val}` : `Cell ${idx + 1}`);
      btn.addEventListener('click', () => makeMove(idx));
      boardEl.appendChild(btn);
    });
  }

  modeSelect.addEventListener('change', () => {
    scores = { X: 0, O: 0, D: 0 };
    scoreXEl.textContent = '0';
    scoreOEl.textContent = '0';
    scoreDEl.textContent = '0';
    newRound();
  });

  restartBtn.addEventListener('click', newRound);

  newRound();
})();
