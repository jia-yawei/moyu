(() => {
  'use strict';

  const MINI_SAVE_KEY = 'moyu_minigames_v1';

  // ==================== SHARED AUDIO & HELPERS ====================
  const btnSound = document.getElementById('btnSound');
  const btnTimeToggle = document.getElementById('btnTimeToggle');
  const islandHud = document.getElementById('islandHud');
  const brandIcon = document.getElementById('brandIcon');
  const brandTitle = document.getElementById('brandTitle');
  const gameSwitcher = document.getElementById('gameSwitcher');

  let activeGame = 'island';
  let audioCtx = null;

  function isSoundOn() {
    return btnSound && btnSound.textContent.includes('开');
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function vibrate(ms = 10) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  const miniStats = {
    bubbleTotal: 0,
    bricksBest: 0,
    muyuTotal: 0,
  };

  function loadMiniStats() {
    try {
      const raw = localStorage.getItem(MINI_SAVE_KEY);
      if (!raw) return;
      Object.assign(miniStats, JSON.parse(raw));
    } catch (_) {}
  }

  function saveMiniStats() {
    try {
      localStorage.setItem(MINI_SAVE_KEY, JSON.stringify(miniStats));
    } catch (_) {}
  }

  loadMiniStats();

  // ==================== GAME SWITCHER ====================
  const BRAND_MAP = {
    island: { ico: '🍃', title: '摸鱼森友会' },
    bubble: { ico: '🫧', title: '无限泡泡纸' },
    bricks: { ico: '🔮', title: '碎玉弹珠' },
    muyu:   { ico: '🪵', title: '赛博木鱼' },
  };

  function switchGame(gameId) {
    activeGame = gameId;
    gameSwitcher.querySelectorAll('.game-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.game === gameId);
    });
    document.querySelectorAll('.game-view').forEach((v) => {
      v.classList.toggle('hidden', v.id !== `view-${gameId}`);
    });

    const b = BRAND_MAP[gameId] || BRAND_MAP.island;
    brandIcon.textContent = b.ico;
    brandTitle.textContent = b.title;
    islandHud.classList.toggle('hidden', gameId !== 'island');
    btnTimeToggle.classList.toggle('hidden', gameId !== 'island');

    if (gameId === 'bricks') {
      bricksGame.ensureInit();
    }
  }

  gameSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('.game-tab');
    if (!btn) return;
    switchGame(btn.dataset.game);
  });

  // ==================== GAME 2: INFINITE BUBBLE WRAP ====================
  const bubbleBoard = document.getElementById('bubbleBoard');
  const bubbleTotalEl = document.getElementById('bubbleTotal');
  const bubbleBoardProgEl = document.getElementById('bubbleBoardProg');
  const bubbleComboEl = document.getElementById('bubbleCombo');
  const bubbleSoundMode = document.getElementById('bubbleSoundMode');
  const btnBubbleReset = document.getElementById('btnBubbleReset');

  const BUBBLE_COUNT = 48;
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];
  let bubbleStates = [];
  let bubblePoppedInBoard = 0;
  let bubbleCombo = 0;
  let bubbleComboTimer = null;
  let isBubbleDragging = false;

  function playBubbleSound(stepIdx = 0) {
    if (!isSoundOn()) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const mode = bubbleSoundMode.value;

    if (mode === 'kalimba') {
      const freq = PENTATONIC[stepIdx % PENTATONIC.length];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (mode === 'keycap') {
      // Crisp mechanical switch click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1400 + Math.random() * 400, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.025);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } else {
      // Classic bubble pop
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const base = 280 + Math.random() * 140;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 2.4, now + 0.045);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  }

  function updateBubbleUI() {
    bubbleTotalEl.textContent = miniStats.bubbleTotal.toLocaleString('zh-CN');
    bubbleBoardProgEl.textContent = `${bubblePoppedInBoard}/${BUBBLE_COUNT}`;
    bubbleComboEl.textContent = String(bubbleCombo);
  }

  function buildBubbleBoard() {
    bubblePoppedInBoard = 0;
    bubbleStates = Array.from({ length: BUBBLE_COUNT }, () => ({
      popped: false,
      gold: Math.random() < 0.09,
    }));

    bubbleBoard.innerHTML = '';
    bubbleStates.forEach((b, idx) => {
      const el = document.createElement('div');
      el.className = `bubble-cell${b.gold ? ' gold' : ''}`;
      el.dataset.idx = String(idx);
      if (b.gold) el.textContent = '🌟';
      bubbleBoard.appendChild(el);
    });
    updateBubbleUI();
  }

  function popBubbleAt(idx, fromChain = false) {
    const b = bubbleStates[idx];
    if (!b || b.popped) return;
    b.popped = true;
    bubblePoppedInBoard++;
    bubbleCombo++;
    miniStats.bubbleTotal++;

    const el = bubbleBoard.children[idx];
    if (el) el.classList.add('popped');

    playBubbleSound(bubbleCombo);
    if (!fromChain) vibrate(10);

    clearTimeout(bubbleComboTimer);
    bubbleComboTimer = setTimeout(() => {
      bubbleCombo = 0;
      updateBubbleUI();
    }, 1400);

    // Gold bubble chain explosion
    if (b.gold) {
      const cols = window.innerWidth <= 680 ? 6 : 8;
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nc >= 0 && nc < cols) {
            const nIdx = nr * cols + nc;
            if (nIdx >= 0 && nIdx < BUBBLE_COUNT && !bubbleStates[nIdx].popped) {
              setTimeout(() => popBubbleAt(nIdx, true), 45);
            }
          }
        }
      }
    }

    saveMiniStats();
    updateBubbleUI();

    if (bubblePoppedInBoard >= BUBBLE_COUNT) {
      setTimeout(() => {
        buildBubbleBoard();
      }, 420);
    }
  }

  bubbleBoard.addEventListener('pointerdown', (e) => {
    isBubbleDragging = true;
    const cell = e.target.closest('.bubble-cell');
    if (cell) popBubbleAt(Number(cell.dataset.idx));
  });

  bubbleBoard.addEventListener('pointermove', (e) => {
    if (!isBubbleDragging) return;
    const target = document.elementFromPoint(e.clientX, e.clientY);
    if (!target) return;
    const cell = target.closest('.bubble-cell');
    if (cell) popBubbleAt(Number(cell.dataset.idx));
  });

  window.addEventListener('pointerup', () => {
    isBubbleDragging = false;
  });

  btnBubbleReset.addEventListener('click', buildBubbleBoard);
  buildBubbleBoard();

  // ==================== GAME 3: BRICK BREAKER ROGUELIKE ====================
  const brkCanvas = document.getElementById('bricksCanvas');
  const brkCtx = brkCanvas.getContext('2d');
  const brkWaveEl = document.getElementById('brkWave');
  const brkBallsEl = document.getElementById('brkBalls');
  const brkScoreEl = document.getElementById('brkScore');
  const brkBestEl = document.getElementById('brkBest');
  const btnBrkFast = document.getElementById('btnBrkFast');
  const btnBrkRecall = document.getElementById('btnBrkRecall');
  const btnBrkRestart = document.getElementById('btnBrkRestart');
  const brkPerkOverlay = document.getElementById('brkPerkOverlay');
  const brkPerkList = document.getElementById('brkPerkList');
  const brkOverOverlay = document.getElementById('brkOverOverlay');
  const brkOverText = document.getElementById('brkOverText');
  const btnBrkAgain = document.getElementById('btnBrkAgain');
  const brkActivePerksEl = document.getElementById('brkActivePerks');

  const BRK_W = 440;
  const BRK_H = 520;
  const BRK_COLS = 7;
  const BRK_PAD = 8;
  const BRK_CELL_W = (BRK_W - BRK_PAD * (BRK_COLS + 1)) / BRK_COLS;
  const BRK_CELL_H = 38;
  const BRK_TOP = 34;
  const BRK_FLOOR = BRK_H - 22;

  const BRK_PERK_POOL = [
    { id: 'moreBalls', name: '弹幕扩容', desc: '永久增加 +4 颗弹珠', apply: (g) => { g.ballCount += 4; } },
    { id: 'heavy',     name: '重型弹头', desc: '所有弹珠基础伤害 +1', apply: (g) => { g.damage += 1; } },
    { id: 'blast',     name: '爆裂冲击', desc: '击中时 +18% 概率触发周围溅射', apply: (g) => { g.blastChance = Math.min(0.75, g.blastChance + 0.18); } },
    { id: 'crit',      name: '穿透暴击', desc: '暴击率 +20%（造成双倍伤害）', apply: (g) => { g.critChance = Math.min(0.85, g.critChance + 0.2); } },
    { id: 'clean',     name: '底层清扫', desc: '最底行砖块血量立刻减半，且弹珠 +2', apply: (g) => {
      g.ballCount += 2;
      let maxRow = -1;
      g.blocks.forEach((b) => { if (b.row > maxRow) maxRow = b.row; });
      g.blocks.forEach((b) => { if (b.row === maxRow) b.hp = Math.max(1, Math.ceil(b.hp / 2)); });
    }},
  ];

  const bricksGame = {
    initialized: false,
    wave: 1,
    score: 0,
    ballCount: 8,
    damage: 1,
    critChance: 0.05,
    blastChance: 0,
    perks: {},
    shooterX: BRK_W / 2,
    nextShooterX: null,
    aimAngle: -Math.PI / 2,
    isAiming: false,
    shooting: false,
    ballsToLaunch: 0,
    launchTimer: 0,
    launchAngle: -Math.PI / 2,
    fastMode: false,
    over: false,
    pickingPerk: false,
    blocks: [],
    balls: [],
    particles: [],
    lasers: [],
    shake: 0,
    combo: 0,

    setupCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      brkCanvas.width = BRK_W * dpr;
      brkCanvas.height = BRK_H * dpr;
      brkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    ensureInit() {
      if (!this.initialized) {
        this.setupCanvas();
        this.reset();
        this.initialized = true;
      }
    },

    reset() {
      this.wave = 1;
      this.score = 0;
      this.ballCount = 8;
      this.damage = 1;
      this.critChance = 0.05;
      this.blastChance = 0;
      this.perks = {};
      this.shooterX = BRK_W / 2;
      this.nextShooterX = null;
      this.shooting = false;
      this.ballsToLaunch = 0;
      this.fastMode = false;
      this.over = false;
      this.pickingPerk = false;
      this.blocks = [];
      this.balls = [];
      this.particles = [];
      this.lasers = [];
      this.combo = 0;

      brkPerkOverlay.classList.add('hidden');
      brkOverOverlay.classList.add('hidden');
      btnBrkFast.disabled = true;
      btnBrkRecall.disabled = true;
      btnBrkFast.textContent = '⚡ ×3';

      this.spawnRow();
      this.syncUI();
    },

    syncUI() {
      brkWaveEl.textContent = String(this.wave);
      brkBallsEl.textContent = String(this.ballCount);
      brkScoreEl.textContent = this.score.toLocaleString('zh-CN');
      brkBestEl.textContent = miniStats.bricksBest.toLocaleString('zh-CN');

      const entries = Object.entries(this.perks);
      if (!entries.length) {
        brkActivePerksEl.textContent = '暂无，推进至第 3 波解锁';
      } else {
        brkActivePerksEl.innerHTML = entries
          .map(([name, cnt]) => `<span class="brk-chip">${name}${cnt > 1 ? ` ×${cnt}` : ''}</span>`)
          .join('');
      }
    },

    spawnRow() {
      // Shift existing rows down
      for (const b of this.blocks) {
        b.row += 1;
        b.y = BRK_TOP + b.row * (BRK_CELL_H + BRK_PAD);
        if (b.row >= 9 && b.kind !== 'plus') {
          this.over = true;
        }
      }
      if (this.over) {
        brkOverText.textContent = `存活 ${this.wave} 波 · 得分 ${this.score.toLocaleString('zh-CN')}`;
        brkOverOverlay.classList.remove('hidden');
        return;
      }

      // Remove plus pickups that reached bottom
      this.blocks = this.blocks.filter((b) => b.row < 9);

      const cols = Array.from({ length: BRK_COLS }, (_, i) => i).sort(() => Math.random() - 0.5);
      const count = 3 + Math.min(3, Math.floor(this.wave / 3) + (Math.random() < 0.5 ? 1 : 0));

      // Guaranteed +1 ball pickup
      const plusCol = cols[0];
      this.blocks.push({
        col: plusCol,
        row: 0,
        x: BRK_PAD + plusCol * (BRK_CELL_W + BRK_PAD),
        y: BRK_TOP,
        w: BRK_CELL_W,
        h: BRK_CELL_H,
        hp: 1,
        maxHp: 1,
        kind: 'plus',
        flash: 0,
      });

      for (let i = 1; i <= count && i < cols.length; i++) {
        const col = cols[i];
        const roll = Math.random();
        let kind = 'normal';
        if (roll < 0.1) kind = 'bomb';
        else if (roll < 0.18) kind = 'laser';
        const baseHp = Math.max(1, Math.round(this.wave * (1.25 + Math.random() * 0.7)));
        this.blocks.push({
          col,
          row: 0,
          x: BRK_PAD + col * (BRK_CELL_W + BRK_PAD),
          y: BRK_TOP,
          w: BRK_CELL_W,
          h: BRK_CELL_H,
          hp: kind === 'normal' ? baseHp : Math.max(2, Math.round(baseHp * 0.75)),
          maxHp: baseHp,
          kind,
          flash: 0,
        });
      }
    },

    fire(angle) {
      if (this.shooting || this.over || this.pickingPerk) return;
      const clamped = Math.max(-Math.PI + 0.18, Math.min(-0.18, angle));
      this.shooting = true;
      this.launchAngle = clamped;
      this.ballsToLaunch = this.ballCount;
      this.launchTimer = 0;
      this.nextShooterX = null;
      this.fastMode = false;
      this.combo = 0;
      btnBrkFast.disabled = false;
      btnBrkRecall.disabled = false;
      btnBrkFast.textContent = '⚡ ×3';
    },

    recallAll() {
      if (!this.shooting) return;
      this.ballsToLaunch = 0;
      this.balls = [];
      this.finishTurn();
    },

    hitBlock(b, dmg) {
      if (b.hp <= 0) return;
      if (b.kind === 'plus') {
        b.hp = 0;
        this.ballCount += 1;
        this.spawnBurst(b.x + b.w / 2, b.y + b.h / 2, '#4f9463', 8);
        playBubbleSound(this.combo);
        this.syncUI();
        return;
      }

      const isCrit = Math.random() < this.critChance;
      const finalDmg = isCrit ? dmg * 2 : dmg;
      b.hp -= finalDmg;
      b.flash = 0.12;
      this.combo++;
      this.score += finalDmg * 5;
      if (this.score > miniStats.bricksBest) {
        miniStats.bricksBest = this.score;
        saveMiniStats();
      }

      if (Math.random() < this.blastChance) {
        this.explodeAround(b, Math.max(1, Math.ceil(finalDmg * 0.7)));
      }

      if (b.hp <= 0) {
        this.spawnBurst(b.x + b.w / 2, b.y + b.h / 2, b.kind === 'bomb' ? '#d96b59' : '#6ea880', 10);
        if (b.kind === 'bomb') {
          this.shake = 0.18;
          vibrate(18);
          this.explodeAround(b, Math.max(3, this.wave * 2));
        } else if (b.kind === 'laser') {
          this.lasers.push({ y: b.y + b.h / 2, life: 0.22 });
          for (const other of this.blocks) {
            if (other !== b && other.row === b.row && other.hp > 0) {
              other.hp -= Math.max(2, this.wave * 2);
              other.flash = 0.15;
            }
          }
        }
      }
      playBubbleSound(this.combo);
      this.syncUI();
    },

    explodeAround(center, dmg) {
      for (const other of this.blocks) {
        if (other === center || other.hp <= 0 || other.kind === 'plus') continue;
        if (Math.abs(other.row - center.row) <= 1 && Math.abs(other.col - center.col) <= 1) {
          other.hp -= dmg;
          other.flash = 0.15;
        }
      }
    },

    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 90;
        this.particles.push({
          x, y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          color,
          r: 2.5 + Math.random() * 2.5,
          life: 0.35 + Math.random() * 0.2,
        });
      }
    },

    finishTurn() {
      this.shooting = false;
      this.fastMode = false;
      btnBrkFast.disabled = true;
      btnBrkRecall.disabled = true;
      if (this.nextShooterX !== null) {
        this.shooterX = Math.max(24, Math.min(BRK_W - 24, this.nextShooterX));
      }
      this.wave += 1;
      this.spawnRow();
      this.syncUI();

      if (!this.over && this.wave % 3 === 0) {
        this.openPerkPicker();
      }
    },

    openPerkPicker() {
      this.pickingPerk = true;
      const choices = [...BRK_PERK_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
      brkPerkList.innerHTML = '';
      for (const p of choices) {
        const btn = document.createElement('button');
        btn.className = 'brk-perk-btn';
        btn.innerHTML = `<strong>${p.name}</strong><span>${p.desc}</span>`;
        btn.addEventListener('click', () => {
          p.apply(this);
          this.perks[p.name] = (this.perks[p.name] || 0) + 1;
          this.pickingPerk = false;
          brkPerkOverlay.classList.add('hidden');
          this.syncUI();
        });
        brkPerkList.appendChild(btn);
      }
      brkPerkOverlay.classList.remove('hidden');
    },

    update(dt) {
      if (activeGame !== 'bricks' || !this.initialized) return;
      if (this.shake > 0) this.shake = Math.max(0, this.shake - dt);

      for (const b of this.blocks) {
        if (b.flash > 0) b.flash = Math.max(0, b.flash - dt);
      }
      for (let i = this.lasers.length - 1; i >= 0; i--) {
        this.lasers[i].life -= dt;
        if (this.lasers[i].life <= 0) this.lasers.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.life <= 0) this.particles.splice(i, 1);
      }

      if (!this.shooting) return;

      const mult = this.fastMode ? 3 : 1;
      const stepDt = dt * mult;

      // Launch queued balls
      if (this.ballsToLaunch > 0) {
        this.launchTimer -= stepDt;
        if (this.launchTimer <= 0) {
          this.launchTimer = 0.055;
          this.ballsToLaunch--;
          const spd = 470;
          this.balls.push({
            x: this.shooterX,
            y: BRK_FLOOR,
            vx: Math.cos(this.launchAngle) * spd,
            vy: Math.sin(this.launchAngle) * spd,
            r: 6,
          });
        }
      }

      // Sub-step balls for rock-solid collision
      const subSteps = 5 * mult;
      const subDt = (dt * mult) / subSteps;

      for (let s = 0; s < subSteps; s++) {
        for (let i = this.balls.length - 1; i >= 0; i--) {
          const ball = this.balls[i];
          ball.x += ball.vx * subDt;
          ball.y += ball.vy * subDt;

          // Walls
          if (ball.x - ball.r < 0) {
            ball.x = ball.r;
            ball.vx = Math.abs(ball.vx);
          } else if (ball.x + ball.r > BRK_W) {
            ball.x = BRK_W - ball.r;
            ball.vx = -Math.abs(ball.vx);
          }
          if (ball.y - ball.r < 0) {
            ball.y = ball.r;
            ball.vy = Math.abs(ball.vy);
          }

          // Floor return
          if (ball.y > BRK_FLOOR + 6) {
            if (this.nextShooterX === null) this.nextShooterX = ball.x;
            this.balls.splice(i, 1);
            continue;
          }

          // Block collisions
          for (const b of this.blocks) {
            if (b.hp <= 0) continue;
            if (b.kind === 'plus') {
              const cx = b.x + b.w / 2;
              const cy = b.y + b.h / 2;
              if (Math.hypot(ball.x - cx, ball.y - cy) < ball.r + 13) {
                this.hitBlock(b, 1);
              }
              continue;
            }
            const closestX = Math.max(b.x, Math.min(ball.x, b.x + b.w));
            const closestY = Math.max(b.y, Math.min(ball.y, b.y + b.h));
            const dx = ball.x - closestX;
            const dy = ball.y - closestY;
            if (dx * dx + dy * dy <= ball.r * ball.r) {
              if (Math.abs(dx) > Math.abs(dy)) ball.vx = dx >= 0 ? Math.abs(ball.vx) : -Math.abs(ball.vx);
              else ball.vy = dy >= 0 ? Math.abs(ball.vy) : -Math.abs(ball.vy);
              // Prevent horizontal infinite loops
              if (Math.abs(ball.vy) < 40) ball.vy = ball.vy >= 0 ? 55 : -55;
              this.hitBlock(b, this.damage);
              break;
            }
          }
        }
      }

      this.blocks = this.blocks.filter((b) => b.hp > 0);
      if (this.ballsToLaunch === 0 && this.balls.length === 0) {
        this.finishTurn();
      }
    },

    render() {
      if (activeGame !== 'bricks' || !this.initialized) return;
      brkCtx.save();
      if (this.shake > 0) {
        brkCtx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
      }

      brkCtx.fillStyle = '#faf8f2';
      brkCtx.fillRect(0, 0, BRK_W, BRK_H);

      // Danger line
      const dangerY = BRK_TOP + 9 * (BRK_CELL_H + BRK_PAD) - 4;
      brkCtx.strokeStyle = 'rgba(201, 106, 91, 0.25)';
      brkCtx.setLineDash([5, 5]);
      brkCtx.beginPath();
      brkCtx.moveTo(10, dangerY);
      brkCtx.lineTo(BRK_W - 10, dangerY);
      brkCtx.stroke();
      brkCtx.setLineDash([]);

      // Aim trajectory preview
      if (!this.shooting && !this.over && !this.pickingPerk && this.isAiming) {
        brkCtx.strokeStyle = 'rgba(79, 148, 99, 0.55)';
        brkCtx.lineWidth = 2;
        brkCtx.setLineDash([6, 6]);
        brkCtx.beginPath();
        brkCtx.moveTo(this.shooterX, BRK_FLOOR);
        brkCtx.lineTo(
          this.shooterX + Math.cos(this.aimAngle) * 240,
          BRK_FLOOR + Math.sin(this.aimAngle) * 240
        );
        brkCtx.stroke();
        brkCtx.setLineDash([]);
      }

      // Blocks
      for (const b of this.blocks) {
        if (b.kind === 'plus') {
          brkCtx.fillStyle = '#e6f4ec';
          brkCtx.strokeStyle = '#4f9463';
          brkCtx.lineWidth = 2;
          brkCtx.beginPath();
          brkCtx.arc(b.x + b.w / 2, b.y + b.h / 2, 13, 0, Math.PI * 2);
          brkCtx.fill();
          brkCtx.stroke();
          brkCtx.fillStyle = '#2f7a55';
          brkCtx.font = 'bold 12px sans-serif';
          brkCtx.textAlign = 'center';
          brkCtx.textBaseline = 'middle';
          brkCtx.fillText('+1', b.x + b.w / 2, b.y + b.h / 2);
          continue;
        }

        const ratio = Math.min(1, b.hp / Math.max(1, this.wave * 2));
        let fill = b.kind === 'bomb' ? '#e88b7a' : b.kind === 'laser' ? '#7b9acc' : ratio > 0.65 ? '#d4945a' : ratio > 0.35 ? '#87b58e' : '#a9c7a0';
        if (b.flash > 0) fill = '#ffffff';

        brkCtx.fillStyle = fill;
        brkCtx.beginPath();
        brkCtx.roundRect(b.x, b.y, b.w, b.h, 8);
        brkCtx.fill();

        brkCtx.fillStyle = b.flash > 0 ? '#3b352c' : '#ffffff';
        brkCtx.font = 'bold 13px sans-serif';
        brkCtx.textAlign = 'center';
        brkCtx.textBaseline = 'middle';
        const prefix = b.kind === 'bomb' ? '✦' : b.kind === 'laser' ? '⚡' : '';
        brkCtx.fillText(`${prefix}${b.hp}`, b.x + b.w / 2, b.y + b.h / 2);
      }

      // Lasers
      for (const l of this.lasers) {
        brkCtx.fillStyle = `rgba(91, 130, 196, ${l.life * 3.5})`;
        brkCtx.fillRect(0, l.y - 6, BRK_W, 12);
      }

      // Shooter dot
      brkCtx.fillStyle = '#4f9463';
      brkCtx.beginPath();
      brkCtx.arc(this.shooterX, BRK_FLOOR, 7, 0, Math.PI * 2);
      brkCtx.fill();

      // Balls
      brkCtx.fillStyle = '#3b4a5e';
      for (const ball of this.balls) {
        brkCtx.beginPath();
        brkCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        brkCtx.fill();
      }

      // Particles
      for (const p of this.particles) {
        brkCtx.fillStyle = p.color;
        brkCtx.globalAlpha = Math.max(0, p.life * 2);
        brkCtx.beginPath();
        brkCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        brkCtx.fill();
      }
      brkCtx.globalAlpha = 1;
      brkCtx.restore();
    },
  };

  function updateAimFromPointer(e) {
    const rect = brkCanvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * BRK_W;
    const my = ((e.clientY - rect.top) / rect.height) * BRK_H;
    const ang = Math.atan2(my - BRK_FLOOR, mx - bricksGame.shooterX);
    bricksGame.aimAngle = Math.max(-Math.PI + 0.18, Math.min(-0.18, ang));
  }

  brkCanvas.addEventListener('pointerdown', (e) => {
    if (bricksGame.shooting || bricksGame.over || bricksGame.pickingPerk) return;
    bricksGame.isAiming = true;
    updateAimFromPointer(e);
  });

  brkCanvas.addEventListener('pointermove', (e) => {
    if (!bricksGame.isAiming) return;
    updateAimFromPointer(e);
  });

  window.addEventListener('pointerup', () => {
    if (!bricksGame.isAiming) return;
    bricksGame.isAiming = false;
    bricksGame.fire(bricksGame.aimAngle);
  });

  btnBrkFast.addEventListener('click', () => {
    bricksGame.fastMode = !bricksGame.fastMode;
    btnBrkFast.textContent = bricksGame.fastMode ? '⚡ 加速中' : '⚡ ×3';
  });
  btnBrkRecall.addEventListener('click', () => bricksGame.recallAll());
  btnBrkRestart.addEventListener('click', () => bricksGame.reset());
  btnBrkAgain.addEventListener('click', () => bricksGame.reset());

  // ==================== GAME 4: CYBER WOODEN FISH ====================
  const muyuTotalEl = document.getElementById('muyuTotal');
  const muyuSessionEl = document.getElementById('muyuSession');
  const muyuThemeEl = document.getElementById('muyuTheme');
  const btnMuyuAuto = document.getElementById('btnMuyuAuto');
  const btnMuyuKnock = document.getElementById('btnMuyuKnock');
  const muyuFloatLayer = document.getElementById('muyuFloatLayer');
  const worryInput = document.getElementById('worryInput');
  const btnShredWorry = document.getElementById('btnShredWorry');

  const MUYU_LABELS = {
    merit:   '功德',
    offwork: '准点下班',
    nobug:   '永无 Bug',
    rich:    '暴富',
  };

  let muyuSession = 0;
  let muyuAutoId = null;

  function playMuyuSound(isCrit = false) {
    if (!isSoundOn()) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const startFreq = isCrit ? 520 : 410 + (Math.random() - 0.5) * 20;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.09);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function updateMuyuUI() {
    muyuTotalEl.textContent = miniStats.muyuTotal.toLocaleString('zh-CN');
    muyuSessionEl.textContent = String(muyuSession);
  }

  function knockMuyu() {
    const isCrit = Math.random() < 0.08;
    const add = isCrit ? 10 : 1;
    miniStats.muyuTotal += add;
    muyuSession += 1;
    saveMiniStats();
    updateMuyuUI();

    btnMuyuKnock.classList.remove('knocked');
    void btnMuyuKnock.offsetWidth;
    btnMuyuKnock.classList.add('knocked');
    setTimeout(() => btnMuyuKnock.classList.remove('knocked'), 85);

    playMuyuSound(isCrit);
    vibrate(isCrit ? 20 : 8);

    const label = MUYU_LABELS[muyuThemeEl.value] || '功德';
    const el = document.createElement('div');
    el.className = `muyu-float-text${isCrit ? ' crit' : ''}`;
    el.textContent = isCrit ? `✨ 暴击 ${label} +${add}` : `${label} +${add}`;
    el.style.left = `${45 + (Math.random() - 0.5) * 24}%`;
    el.style.top = '46%';
    muyuFloatLayer.appendChild(el);
    setTimeout(() => el.remove(), 960);
  }

  btnMuyuKnock.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    knockMuyu();
  });

  btnMuyuAuto.addEventListener('click', () => {
    if (muyuAutoId) {
      clearInterval(muyuAutoId);
      muyuAutoId = null;
      btnMuyuAuto.textContent = '🤖 自动敲: 关';
    } else {
      muyuAutoId = setInterval(() => {
        if (activeGame === 'muyu') knockMuyu();
      }, 650);
      btnMuyuAuto.textContent = '🤖 自动敲: 开';
      knockMuyu();
    }
  });

  function shredWorry() {
    const text = worryInput.value.trim();
    if (!text) return;
    worryInput.value = '';
    const chars = Array.from(text);
    chars.forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = 'shred-piece';
      span.textContent = ch;
      span.style.left = `${50 + (idx - chars.length / 2) * 3}%`;
      span.style.top = '52%';
      span.style.setProperty('--dx', `${(Math.random() - 0.5) * 240}px`);
      span.style.setProperty('--dy', `${-60 - Math.random() * 140}px`);
      span.style.setProperty('--rot', `${(Math.random() - 0.5) * 540}deg`);
      muyuFloatLayer.appendChild(span);
      setTimeout(() => span.remove(), 900);
    });

    miniStats.muyuTotal += 5;
    saveMiniStats();
    updateMuyuUI();
    playMuyuSound(true);
    vibrate(25);

    const done = document.createElement('div');
    done.className = 'muyu-float-text crit';
    done.textContent = '💥 烦心事已粉碎！心态 +5';
    done.style.left = '50%';
    done.style.top = '42%';
    muyuFloatLayer.appendChild(done);
    setTimeout(() => done.remove(), 1000);
  }

  btnShredWorry.addEventListener('click', shredWorry);
  worryInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') shredWorry();
  });

  window.addEventListener('keydown', (e) => {
    if (activeGame === 'muyu' && e.key === ' ' && document.activeElement !== worryInput) {
      e.preventDefault();
      knockMuyu();
    }
  });

  updateMuyuUI();

  // ==================== ANIMATION LOOP FOR BRICKS ====================
  let lastT = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastT) / 1000);
    lastT = ts;
    bricksGame.update(dt);
    bricksGame.render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
