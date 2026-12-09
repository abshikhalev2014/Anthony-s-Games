(() => {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  const scoreEl = document.getElementById('score');
  const lengthEl = document.getElementById('length');
  const bestEl = document.getElementById('best');
  const soundBtn = document.getElementById('sound-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const overlay = document.getElementById('overlay');
  const overlayTitle = document.getElementById('overlay-title');
  const overlayDesc = document.getElementById('overlay-desc');
  const startBtn = document.getElementById('start-btn');

  const GRID = 20;
  const CELL = canvas.width / GRID;
  const BEST_KEY = 'arcade_snake_best';

  let audioCtx = null;
  let soundEnabled = true;

  function beep(freq, dur = 0.06, type = 'sine') {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {
      // Ignore audio errors
    }
  }

  let state = 'TITLE_MENU';
  let snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  let dir = { x: 1, y: 0 };
  let dirQueue = [];
  let food = { x: 15, y: 10 };
  let score = 0;
  let best = Number(localStorage.getItem(BEST_KEY) || 0);
  let lastTick = 0;
  let stepMs = 135;

  bestEl.textContent = String(best);

  function spawnFood() {
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    const empty = [];
    for (let x = 0; x < GRID; x++) {
      for (let y = 0; y < GRID; y++) {
        if (!occupied.has(`${x},${y}`)) empty.push({ x, y });
      }
    }
    if (empty.length > 0) {
      food = empty[Math.floor(Math.random() * empty.length)];
    }
  }

  function syncHud() {
    scoreEl.textContent = String(score);
    lengthEl.textContent = String(snake.length);
    if (score > best) {
      best = score;
      localStorage.setItem(BEST_KEY, String(best));
    }
    bestEl.textContent = String(best);
  }

  function startNewGame() {
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    dir = { x: 1, y: 0 };
    dirQueue = [];
    score = 0;
    stepMs = 135;
    spawnFood();
    syncHud();
    state = 'PLAYING';
    pauseBtn.textContent = 'Pause';
    overlay.classList.add('hidden');
    lastTick = performance.now();
    beep(520, 0.08);
  }

  function togglePause() {
    if (state === 'PLAYING') {
      state = 'PAUSED';
      pauseBtn.textContent = 'Resume';
      overlayTitle.textContent = 'Paused';
      overlayDesc.textContent = 'Press Resume or P to continue your run.';
      startBtn.textContent = 'Resume';
      overlay.classList.remove('hidden');
    } else if (state === 'PAUSED') {
      state = 'PLAYING';
      pauseBtn.textContent = 'Pause';
      overlay.classList.add('hidden');
      lastTick = performance.now();
    }
  }

  function queueDir(nx, ny) {
    if (state !== 'PLAYING') return;
    const prev = dirQueue.length > 0 ? dirQueue[dirQueue.length - 1] : dir;
    if (prev.x + nx === 0 && prev.y + ny === 0) return;
    if (prev.x === nx && prev.y === ny) return;
    if (dirQueue.length < 3) dirQueue.push({ x: nx, y: ny });
  }

  function step() {
    if (dirQueue.length > 0) {
      dir = dirQueue.shift();
    }
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID) {
      return endGame();
    }

    const willEat = head.x === food.x && head.y === food.y;
    const bodyToCheck = willEat ? snake : snake.slice(0, -1);
    if (bodyToCheck.some((seg) => seg.x === head.x && seg.y === head.y)) {
      return endGame();
    }

    snake.unshift(head);
    if (willEat) {
      score += 10;
      stepMs = Math.max(72, 135 - Math.floor(score / 40) * 5);
      spawnFood();
      syncHud();
      beep(660, 0.06);
    } else {
      snake.pop();
    }
  }

  function endGame() {
    state = 'GAME_OVER';
    beep(180, 0.2, 'sawtooth');
    overlayTitle.textContent = 'Game Over';
    overlayDesc.textContent = `You scored ${score} points and reached length ${snake.length}.`;
    startBtn.textContent = 'Play Again';
    overlay.classList.remove('hidden');
  }

  function draw() {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL, 0);
      ctx.lineTo(i * CELL, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * CELL);
      ctx.lineTo(canvas.width, i * CELL);
      ctx.stroke();
    }

    // Apple
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL * 0.36, 0, Math.PI * 2);
    ctx.fill();

    // Snake
    snake.forEach((seg, idx) => {
      const pad = idx === 0 ? 2 : 3;
      ctx.fillStyle = idx === 0 ? '#34d399' : '#10b981';
      ctx.beginPath();
      ctx.roundRect(seg.x * CELL + pad, seg.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, 5);
      ctx.fill();
    });
  }

  function loop(now) {
    if (state === 'PLAYING' && now - lastTick >= stepMs) {
      lastTick = now;
      step();
    }
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (e.key === 'ArrowUp' || key === 'w') {
      e.preventDefault();
      queueDir(0, -1);
    } else if (e.key === 'ArrowDown' || key === 's') {
      e.preventDefault();
      queueDir(0, 1);
    } else if (e.key === 'ArrowLeft' || key === 'a') {
      e.preventDefault();
      queueDir(-1, 0);
    } else if (e.key === 'ArrowRight' || key === 'd') {
      e.preventDefault();
      queueDir(1, 0);
    } else if (key === 'p' || e.key === ' ') {
      if (state === 'PLAYING' || state === 'PAUSED') {
        e.preventDefault();
        togglePause();
      }
    }
  });

  document.querySelectorAll('.dpad-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.getAttribute('data-dir');
      if (d === 'up') queueDir(0, -1);
      if (d === 'down') queueDir(0, 1);
      if (d === 'left') queueDir(-1, 0);
      if (d === 'right') queueDir(1, 0);
    });
  });

  startBtn.addEventListener('click', () => {
    if (state === 'PAUSED') togglePause();
    else startNewGame();
  });

  pauseBtn.addEventListener('click', togglePause);

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? 'Sound On' : 'Muted';
  });

  requestAnimationFrame(loop);
})();
