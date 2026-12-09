(() => {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  const scoreEl = document.getElementById('score');
  const levelEl = document.getElementById('level');
  const livesEl = document.getElementById('lives');
  const bestEl = document.getElementById('best');
  const soundBtn = document.getElementById('sound-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const overlay = document.getElementById('overlay');
  const overlayTitle = document.getElementById('overlay-title');
  const overlayDesc = document.getElementById('overlay-desc');
  const startBtn = document.getElementById('start-btn');

  const W = canvas.width;
  const H = canvas.height;
  const BEST_KEY = 'arcade_brick_breaker_best';

  let audioCtx = null;
  let soundEnabled = true;

  function playTone(freq, duration = 0.07, type = 'triangle', gainVal = 0.08) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Audio unavailable
    }
  }

  let state = 'TITLE_MENU'; // TITLE_MENU | PLAYING | PAUSED | GAME_OVER
  let score = 0;
  let level = 1;
  let lives = 3;
  let best = Number(localStorage.getItem(BEST_KEY) || 0);
  bestEl.textContent = String(best);

  const paddle = {
    w: 110,
    h: 14,
    x: (W - 110) / 2,
    y: H - 34,
    speed: 7,
    wideTimer: 0,
  };

  let balls = [];
  let bricks = [];
  let powerUps = [];
  const keys = { left: false, right: false };

  const ROW_COLORS = ['#f87171', '#fb923c', '#facc15', '#34d399', '#60a5fa'];

  function createBall(attached = true) {
    return {
      x: paddle.x + paddle.w / 2,
      y: paddle.y - 8,
      r: 8,
      vx: (Math.random() > 0.5 ? 1 : -1) * (3.6 + level * 0.35),
      vy: -(4.4 + level * 0.35),
      attached,
    };
  }

  function buildBricks() {
    bricks = [];
    const cols = 9;
    const rows = Math.min(4 + level, 6);
    const padX = 10;
    const padY = 10;
    const marginX = 36;
    const topOffset = 46;
    const bw = (W - marginX * 2 - padX * (cols - 1)) / cols;
    const bh = 22;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hp = r === 0 && level > 1 ? 2 : 1;
        bricks.push({
          x: marginX + c * (bw + padX),
          y: topOffset + r * (bh + padY),
          w: bw,
          h: bh,
          hp,
          maxHp: hp,
          color: ROW_COLORS[r % ROW_COLORS.length],
          points: (rows - r) * 10,
        });
      }
    }
  }

  function syncHud() {
    scoreEl.textContent = String(score);
    levelEl.textContent = String(level);
    livesEl.textContent = String(lives);
    if (score > best) {
      best = score;
      localStorage.setItem(BEST_KEY, String(best));
    }
    bestEl.textContent = String(best);
  }

  function startNewGame() {
    score = 0;
    level = 1;
    lives = 3;
    paddle.w = 110;
    paddle.wideTimer = 0;
    paddle.x = (W - paddle.w) / 2;
    powerUps = [];
    buildBricks();
    balls = [createBall(false)];
    state = 'PLAYING';
    pauseBtn.textContent = 'Pause';
    overlay.classList.add('hidden');
    syncHud();
    playTone(520, 0.1);
  }

  function nextLevel() {
    level += 1;
    paddle.w = 110;
    paddle.wideTimer = 0;
    paddle.x = (W - paddle.w) / 2;
    powerUps = [];
    buildBricks();
    balls = [createBall(false)];
    syncHud();
    playTone(660, 0.14);
  }

  function showOverlay(title, desc, btnLabel) {
    overlayTitle.textContent = title;
    overlayDesc.textContent = desc;
    startBtn.textContent = btnLabel;
    overlay.classList.remove('hidden');
  }

  function togglePause() {
    if (state === 'PLAYING') {
      state = 'PAUSED';
      pauseBtn.textContent = 'Resume';
      showOverlay('Game Paused', 'Take a breather. Resume whenever you are ready.', 'Resume');
    } else if (state === 'PAUSED') {
      state = 'PLAYING';
      pauseBtn.textContent = 'Pause';
      overlay.classList.add('hidden');
    }
  }

  function update() {
    if (state !== 'PLAYING') return;

    if (paddle.wideTimer > 0) {
      paddle.wideTimer -= 1;
      if (paddle.wideTimer === 0) {
        paddle.w = 110;
        paddle.x = Math.min(paddle.x, W - paddle.w - 8);
      }
    }

    if (keys.left) paddle.x -= paddle.speed;
    if (keys.right) paddle.x += paddle.speed;
    paddle.x = Math.max(8, Math.min(W - paddle.w - 8, paddle.x));

    for (let i = powerUps.length - 1; i >= 0; i--) {
      const p = powerUps[i];
      p.y += 2.6;
      if (
        p.x + p.w > paddle.x &&
        p.x < paddle.x + paddle.w &&
        p.y + p.h > paddle.y &&
        p.y < paddle.y + paddle.h
      ) {
        if (p.kind === 'WIDE') {
          paddle.w = 156;
          paddle.wideTimer = 600;
          paddle.x = Math.min(paddle.x, W - paddle.w - 8);
        } else if (p.kind === 'MULTI' && balls.length < 4) {
          const ref = balls[0] || createBall(false);
          balls.push({
            x: ref.x,
            y: ref.y,
            r: 8,
            vx: -ref.vx || 4,
            vy: -Math.abs(ref.vy || 4.5),
            attached: false,
          });
        }
        playTone(740, 0.12);
        powerUps.splice(i, 1);
      } else if (p.y > H) {
        powerUps.splice(i, 1);
      }
    }

    for (let bIdx = balls.length - 1; bIdx >= 0; bIdx--) {
      const ball = balls[bIdx];
      if (ball.attached) {
        ball.x = paddle.x + paddle.w / 2;
        ball.y = paddle.y - ball.r;
        continue;
      }

      ball.x += ball.vx;
      ball.y += ball.vy;

      if (ball.x - ball.r <= 8) {
        ball.x = 8 + ball.r;
        ball.vx = Math.abs(ball.vx);
        playTone(300, 0.04);
      } else if (ball.x + ball.r >= W - 8) {
        ball.x = W - 8 - ball.r;
        ball.vx = -Math.abs(ball.vx);
        playTone(300, 0.04);
      }

      if (ball.y - ball.r <= 8) {
        ball.y = 8 + ball.r;
        ball.vy = Math.abs(ball.vy);
        playTone(300, 0.04);
      }

      // Paddle collision
      if (
        ball.vy > 0 &&
        ball.y + ball.r >= paddle.y &&
        ball.y - ball.r <= paddle.y + paddle.h &&
        ball.x >= paddle.x - 4 &&
        ball.x <= paddle.x + paddle.w + 4
      ) {
        const hitPos = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        const speed = Math.hypot(ball.vx, ball.vy);
        const angle = hitPos * (Math.PI / 3);
        ball.vx = speed * Math.sin(angle);
        ball.vy = -Math.abs(speed * Math.cos(angle));
        ball.y = paddle.y - ball.r;
        playTone(420, 0.05);
      }

      // Brick collision
      for (let i = bricks.length - 1; i >= 0; i--) {
        const br = bricks[i];
        const closestX = Math.max(br.x, Math.min(ball.x, br.x + br.w));
        const closestY = Math.max(br.y, Math.min(ball.y, br.y + br.h));
        const dx = ball.x - closestX;
        const dy = ball.y - closestY;
        if (dx * dx + dy * dy <= ball.r * ball.r) {
          if (Math.abs(dx) > Math.abs(dy)) {
            ball.vx = -ball.vx;
          } else {
            ball.vy = -ball.vy;
          }
          br.hp -= 1;
          if (br.hp <= 0) {
            score += br.points;
            if (Math.random() < 0.16) {
              powerUps.push({
                x: br.x + br.w / 2 - 14,
                y: br.y + br.h / 2,
                w: 28,
                h: 14,
                kind: Math.random() < 0.55 ? 'WIDE' : 'MULTI',
              });
            }
            bricks.splice(i, 1);
            playTone(580, 0.07);
          } else {
            playTone(480, 0.05);
          }
          syncHud();
          break;
        }
      }

      if (ball.y - ball.r > H) {
        balls.splice(bIdx, 1);
      }
    }

    if (balls.length === 0) {
      lives -= 1;
      syncHud();
      playTone(180, 0.22, 'sawtooth', 0.06);
      if (lives <= 0) {
        state = 'GAME_OVER';
        showOverlay('Game Over', `Final score: ${score} points on level ${level}.`, 'Play Again');
      } else {
        paddle.w = 110;
        paddle.wideTimer = 0;
        paddle.x = (W - paddle.w) / 2;
        balls = [createBall(true)];
      }
    }

    if (bricks.length === 0 && state === 'PLAYING') {
      nextLevel();
    }
  }

  function draw() {
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, W, H);

    // Subtle border guide
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, W - 16, H - 16);

    // Bricks
    for (const br of bricks) {
      ctx.fillStyle = br.color;
      ctx.beginPath();
      ctx.roundRect(br.x, br.y, br.w, br.h, 5);
      ctx.fill();

      if (br.hp > 1) {
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // Power-ups
    for (const p of powerUps) {
      ctx.fillStyle = p.kind === 'WIDE' ? '#38bdf8' : '#a78bfa';
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 4);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.kind === 'WIDE' ? 'WIDE' : '+1', p.x + p.w / 2, p.y + p.h / 2 + 0.5);
    }

    // Paddle
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 7);
    ctx.fill();

    // Balls
    for (const ball of balls) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state === 'PLAYING' && balls.some((b) => b.attached)) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Press Space or Click to launch', W / 2, H - 64);
    }
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  function launchAttachedBalls() {
    for (const b of balls) {
      b.attached = false;
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (state === 'PLAYING') {
        e.preventDefault();
        launchAttachedBalls();
      }
    }
    if (e.key === 'p' || e.key === 'P') {
      if (state === 'PLAYING' || state === 'PAUSED') togglePause();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  });

  function movePaddleToClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = W / rect.width;
    const x = (clientX - rect.left) * scaleX;
    paddle.x = Math.max(8, Math.min(W - paddle.w - 8, x - paddle.w / 2));
  }

  canvas.addEventListener('mousemove', (e) => {
    if (state === 'PLAYING') movePaddleToClientX(e.clientX);
  });

  canvas.addEventListener('click', () => {
    if (state === 'PLAYING') launchAttachedBalls();
  });

  canvas.addEventListener(
    'touchmove',
    (e) => {
      if (state === 'PLAYING' && e.touches[0]) {
        e.preventDefault();
        movePaddleToClientX(e.touches[0].clientX);
      }
    },
    { passive: false }
  );

  canvas.addEventListener('touchstart', () => {
    if (state === 'PLAYING') launchAttachedBalls();
  });

  startBtn.addEventListener('click', () => {
    if (state === 'PAUSED') {
      togglePause();
    } else {
      startNewGame();
    }
  });

  pauseBtn.addEventListener('click', togglePause);

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? 'Sound On' : 'Muted';
  });

  buildBricks();
  balls = [createBall(false)];
  loop();
})();
