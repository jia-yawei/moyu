(() => {
  'use strict';

  const SAVE_KEY = 'moyu_acnh_save_v1';

  // ==================== DATA CATALOGS ====================
  const CREATURES = {
    // Fish (8)
    crucian:    { id: 'crucian',    type: 'fish', name: '鲫鱼',     ico: '🐟', price: 120, stars: 1, weight: 28, area: 'river', desc: '河里最常见的小鱼，呆萌又好钓。' },
    dace:       { id: 'dace',       type: 'fish', name: '溪哥',     ico: '🐠', price: 180, stars: 1, weight: 22, area: 'river', desc: '喜欢在木桥附近晒太阳的小家伙。' },
    koi:        { id: 'koi',        type: 'fish', name: '锦鲤',     ico: '🎏', price: 420, stars: 3, weight: 10, area: 'river', desc: '听说钓到它的人，今天下班准时！' },
    seabass:    { id: 'seabass',    type: 'fish', name: '鲈鱼',     ico: '🐟', price: 150, stars: 1, weight: 26, area: 'ocean', desc: '又是你啊鲈鱼……动森经典老朋友。' },
    clownfish:  { id: 'clownfish',  type: 'fish', name: '小丑鱼',   ico: '🐡', price: 280, stars: 2, weight: 16, area: 'ocean', desc: '橘白相间，在海浪里闪闪发光。' },
    snapper:    { id: 'snapper',    type: 'fish', name: '红鲷鱼',   ico: '🐠', price: 380, stars: 2, weight: 12, area: 'ocean', desc: '喜庆的珊瑚红，杂货铺很受欢迎。' },
    tuna:       { id: 'tuna',       type: 'fish', name: '金枪鱼',   ico: '🐋', price: 780, stars: 4, weight: 6,  area: 'ocean', desc: '力气超大的深海巨物，收杆超解压！' },
    oarfish:    { id: 'oarfish',    type: 'fish', name: '皇带鱼',   ico: '🐉', price: 1200,stars: 5, weight: 3,  area: 'ocean', desc: '传说中的深海银带，博物馆镇馆之宝！' },

    // Bugs (8)
    cabbage:    { id: 'cabbage',    type: 'bug',  name: '纹白蝶',   ico: '🦋', price: 100, stars: 1, weight: 28, desc: '在草地上慢悠悠飞舞的小白蝶。' },
    ladybug:    { id: 'ladybug',    type: 'bug',  name: '七星瓢虫', ico: '🐞', price: 140, stars: 1, weight: 24, desc: '圆滚滚的背壳像一颗小樱桃。' },
    honeybee:   { id: 'honeybee',   type: 'bug',  name: '小蜜蜂',   ico: '🐝', price: 190, stars: 1, weight: 20, desc: '忙着采花蜜，比打工人还敬业。' },
    monarch:    { id: 'monarch',    type: 'bug',  name: '帝王蝶',   ico: '🦋', price: 290, stars: 2, weight: 15, desc: '橘金色的翅膀在午后阳光下超美。' },
    morpho:     { id: 'morpho',     type: 'bug',  name: '大蓝闪蝶', ico: '🦋', price: 480, stars: 3, weight: 10, desc: '自带金属蓝光泽，像一片会飞的宝石。' },
    beetle:     { id: 'beetle',     type: 'bug',  name: '独角仙',   ico: '🪲', price: 560, stars: 3, weight: 8,  desc: '果树下的大力士，夏天最酷的伙伴。' },
    atlas:      { id: 'atlas',      type: 'bug',  name: '皇蛾',     ico: '🦋', price: 720, stars: 4, weight: 5,  desc: '巨大的温暖羽翼，傅达看了会发抖。' },
    rainbow:    { id: 'rainbow',    type: 'bug',  name: '彩虹锹形虫',ico: '🪲', price: 1100,stars: 5, weight: 3,  desc: '极其稀有的幻彩甲虫，遇上全靠缘分！' },
  };

  const ITEMS = {
    apple:   { id: 'apple',   type: 'fruit', name: '红苹果', ico: '🍎', price: 70 },
    peach:   { id: 'peach',   type: 'fruit', name: '水蜜桃', ico: '🍑', price: 90 },
    orange:  { id: 'orange',  type: 'fruit', name: '甜橘子', ico: '🍊', price: 80 },
    shell:   { id: 'shell',   type: 'shell', name: '螺旋海螺', ico: '🐚', price: 110 },
    coral:   { id: 'coral',   type: 'shell', name: '粉红珊瑚', ico: '🪸', price: 170 },
    pearl:   { id: 'pearl',   type: 'shell', name: '海边珍珠', ico: '🦪', price: 320 },
  };

  const FURNITURE = {
    bench:    { id: 'bench',    type: 'decor', name: '木头长椅', ico: '🪑', price: 280, desc: '摆在河边发呆专用', glow: false },
    lantern:  { id: 'lantern',  type: 'decor', name: '小石灯',   ico: '🏮', price: 350, desc: '黄昏和夜晚会发出暖光', glow: true },
    sunflower:{ id: 'sunflower',type: 'decor', name: '向日葵簇', ico: '🌻', price: 220, desc: '让小岛更有生机', glow: false },
    picnic:   { id: 'picnic',   type: 'decor', name: '野餐垫',   ico: '🧺', price: 420, desc: '午休野餐必备格纹布', glow: false },
    campfire: { id: 'campfire', type: 'decor', name: '温馨篝火', ico: '🔥', price: 520, desc: '噼啪作响的治愈火堆', glow: true },
    sakura:   { id: 'sakura',   type: 'decor', name: '樱花盆栽', ico: '🌸', price: 640, desc: '把春天留在岛上', glow: false },
    catstatue:{ id: 'catstatue',type: 'decor', name: '招财猫',   ico: '🐱', price: 880, desc: '听说能保佑发大财', glow: false },
  };

  const TOOLS = {
    rod:    { id: 'rod',    name: '高级碳素钓竿', ico: '🎣', price: 650, desc: '咬钩反应时间大幅延长，轻松钓大鱼' },
    net:    { id: 'net',    name: '黄金捕虫网',   ico: '🥅', price: 600, desc: '捕虫范围扩大，稀有蝴蝶更容易出现' },
    gloves: { id: 'gloves', name: '丰收摇树手套', ico: '🧤', price: 500, desc: '摇果树额外多掉 1 个果实，结果更快' },
  };

  const HOUSE_STAGES = [
    { level: 0, name: '露营帐篷', loan: 1200, desc: '狸克赞助的初阶帐篷，通风良好，适合听海浪入睡。' },
    { level: 1, name: '温馨木屋', loan: 3200, desc: '有了温暖的红屋顶和小烟囱，终于像个真正的家啦！' },
    { level: 2, name: '花园洋房', loan: 6800, desc: '宽敞的双层度假小屋，推开窗就能看到整片果林。' },
    { level: 3, name: '海景别墅', loan: 0,    desc: '岛主终极豪宅！房贷全清，从此实现躺平自由。' },
  ];

  const BOTTLE_NOTES = [
    '“致拾到这封信的岛主：今天也辛苦啦，记得多喝温水，别太拼命哦。”',
    '“工作就像海浪，退下去一波又会来一波，不如先在沙滩上晒会儿太阳。”',
    '“听说把烦心事装进漂流瓶丢进海里，海风就会帮你吹散一半！”',
    '“摸鱼不是偷懒，是为了让大脑保持可持续发展的必要散热机制。”',
    '“如果今天有点累，就来岛上听听树叶沙沙响，钓两条鲈鱼吧。”',
  ];

  const VILLAGERS_DATA = [
    {
      id: 'raymond',
      name: '杰克猫',
      fur: '#8c949e',
      ear: '#6e7680',
      shirt: '#4a5568',
      glasses: true,
      x: 245,
      y: 235,
      lines: [
        '哎呀，你看起来需要一杯冰美式……不过在岛上，喝椰子汁更合适。',
        '刚才统计了一下，我今天一共发了 47 分钟的呆，效率非常高。',
        '不管外面有多少待办事项，来到这座岛上就只有钓鱼和晒太阳。',
        '如果你钓到皇带鱼，记得先拿给傅达看，他会激动得羽毛乱飞的。',
      ],
    },
    {
      id: 'judy',
      name: '美玲熊',
      fur: '#f4c7d8',
      ear: '#e3a5bd',
      shirt: '#8fa8d6',
      glasses: false,
      x: 430,
      y: 310,
      lines: [
        '呜哇～今天的云朵像棉花糖一样软绵绵的呢！',
        '我刚数了数海边的小贝壳，每一颗都闪闪发亮的～',
        '累了的时候就摇摇果树吧，听着果子啪嗒掉下来超解压的！',
        '把小石灯摆在草地上，天黑以后整个小岛都会变得暖呼呼的哦。',
      ],
    },
    {
      id: 'dom',
      name: '茶茶丸',
      fur: '#f5efe6',
      ear: '#d6a49a',
      shirt: '#69a87a',
      glasses: false,
      x: 280,
      y: 345,
      lines: [
        '呀呼！我刚才绕着小岛跑了三圈，感觉肌肉都在发光！',
        '岛主你也来伸个懒腰吧，久坐对腰不好哦！',
        '听说杂货铺每天都有高价收购品，趁高价卖掉就能早点还清房贷啦！',
        '桥那边的河水清澈极了，经常能看到大锦鲤游过去呢！',
      ],
    },
  ];

  function getItemInfo(id) {
    return CREATURES[id] || ITEMS[id] || FURNITURE[id] || null;
  }

  // ==================== AUDIO SYNTH (COZY KALIMBA) ====================
  const sound = {
    enabled: false,
    ctx: null,
    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },
    playTone(freq, dur = 0.14, type = 'sine', vol = 0.11, delay = 0) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
    pickup() {
      this.playTone(587.3, 0.12, 'triangle', 0.11, 0);
      this.playTone(880.0, 0.16, 'triangle', 0.1, 0.06);
    },
    shake() {
      this.playTone(220, 0.09, 'sine', 0.09, 0);
      this.playTone(293.6, 0.1, 'sine', 0.08, 0.05);
    },
    nibble() {
      this.playTone(340, 0.07, 'sine', 0.08, 0);
    },
    bite() {
      this.playTone(523.2, 0.12, 'triangle', 0.14, 0);
      this.playTone(783.9, 0.16, 'triangle', 0.14, 0.06);
    },
    catchFanfare(rare = false) {
      const notes = rare ? [523, 659, 784, 1046, 1318] : [523, 659, 784, 1046];
      notes.forEach((f, i) => this.playTone(f, 0.2, 'triangle', 0.11, i * 0.075));
    },
    coin() {
      this.playTone(987.7, 0.1, 'sine', 0.1, 0);
      this.playTone(1318.5, 0.18, 'sine', 0.1, 0.06);
    },
  };

  // ==================== DOM REFS ====================
  const LOGICAL_W = 660;
  const LOGICAL_H = 500;
  const canvas = document.getElementById('islandCanvas');
  const ctx = canvas.getContext('2d');

  function setupRetinaCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  setupRetinaCanvas();
  window.addEventListener('resize', setupRetinaCanvas);

  const hudBells = document.getElementById('hudBells');
  const hudMuseum = document.getElementById('hudMuseum');
  const hudHouse = document.getElementById('hudHouse');
  const islandClock = document.getElementById('islandClock');
  const hotItemTag = document.getElementById('hotItemTag');
  const nookTabs = document.getElementById('nookTabs');
  const nookBody = document.getElementById('nookBody');
  const toastBanner = document.getElementById('toastBanner');
  const toastIco = document.getElementById('toastIco');
  const toastTitle = document.getElementById('toastTitle');
  const toastSub = document.getElementById('toastSub');
  const dialogueBox = document.getElementById('dialogueBox');
  const dlgName = document.getElementById('dlgName');
  const dlgText = document.getElementById('dlgText');
  const dlgClose = document.getElementById('dlgClose');
  const placeBanner = document.getElementById('placeBanner');
  const placeBannerText = document.getElementById('placeBannerText');
  const btnCancelPlace = document.getElementById('btnCancelPlace');
  const btnReelFab = document.getElementById('btnReelFab');
  const decorPopover = document.getElementById('decorPopover');
  const decorPopName = document.getElementById('decorPopName');
  const btnPackDecor = document.getElementById('btnPackDecor');
  const btnCloseDecor = document.getElementById('btnCloseDecor');
  const btnTimeToggle = document.getElementById('btnTimeToggle');
  const btnSound = document.getElementById('btnSound');
  const btnBoss = document.getElementById('btnBoss');
  const bossScreen = document.getElementById('bossScreen');
  const btnBossResume = document.getElementById('btnBossResume');

  // ==================== GAME STATE ====================
  const state = {
    bells: 300,
    houseLevel: 0,
    loanPaid: 0,
    bag: {}, // { itemId: count }
    museum: {}, // { creatureId: true }
    tools: { rod: false, net: false, gloves: false },
    decorations: [
      { id: 'lantern', x: 215, y: 158 },
      { id: 'sunflower', x: 112, y: 152 },
    ],
    activeTab: 'bag',
    timeOfDay: 'day', // 'day' | 'sunset' | 'night'
    hotItemId: 'koi',
    placingItemId: null,
    selectedDecorIndex: -1,
    bossMode: false,
  };

  // Player
  const player = {
    x: 220,
    y: 250,
    targetX: null,
    targetY: null,
    speed: 155,
    facing: 1, // 1 right, -1 left
    walkPhase: 0,
    pendingAction: null,
    netSwingTimer: 0,
    fishing: null, // { fish, bobberX, bobberY, phase: 'wait'|'bite', timer, nibblesLeft }
  };

  const keys = {};

  // World entities
  const trees = [
    { x: 112, y: 242, fruitId: 'apple',  fruits: 3, regrow: 0, shake: 0 },
    { x: 152, y: 332, fruitId: 'peach',  fruits: 3, regrow: 0, shake: 0 },
    { x: 268, y: 122, fruitId: 'orange', fruits: 3, regrow: 0, shake: 0 },
    { x: 306, y: 292, fruitId: 'apple',  fruits: 3, regrow: 0, shake: 0 },
    { x: 446, y: 186, fruitId: 'peach',  fruits: 3, regrow: 0, shake: 0 },
    { x: 548, y: 320, fruitId: 'orange', fruits: 3, regrow: 0, shake: 0 },
  ];

  const buildings = [
    { id: 'house',  x: 155, y: 118, w: 94, h: 72, label: '我的小屋' },
    { id: 'shop',   x: 505, y: 112, w: 96, h: 68, label: '狸克杂货铺' },
    { id: 'museum', x: 515, y: 236, w: 96, h: 68, label: '傅达博物馆' },
  ];

  const villagers = VILLAGERS_DATA.map((v) => ({
    ...v,
    tx: v.x,
    ty: v.y,
    waitTimer: 2 + Math.random() * 3,
    walkPhase: 0,
    facing: 1,
    giftCooldown: 0,
  }));

  const droppedItems = []; // { id, x, y, vx, vy, z, vz, age }
  const fishes = [];       // { id, area, x, y, angle, speed, size, alive }
  const bugs = [];         // { id, x, y, vx, vy, wing, changeTimer }
  const beachItems = [];   // { id, isBottle, x, y }
  const particles = [];    // { x, y, vx, vy, color, size, life, maxLife, text }
  const ripples = [];      // { x, y, r, maxR, alpha }
  const flowers = [];

  // Decorative background wildflowers
  for (let i = 0; i < 24; i++) {
    const fx = 95 + Math.random() * 470;
    const fy = 85 + Math.random() * 285;
    if (Math.abs(fx - 375) < 34) continue;
    if (fy < 165 && (fx < 225 || fx > 440)) continue;
    if (fy > 195 && fy < 280 && fx > 450) continue;
    flowers.push({
      x: fx,
      y: fy,
      color: ['#f7d060', '#f497a9', '#ffffff', '#98c1f7', '#d7a9f2'][i % 5],
    });
  }

  // ==================== STORAGE ====================
  function saveGame() {
    try {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          bells: state.bells,
          houseLevel: state.houseLevel,
          loanPaid: state.loanPaid,
          bag: state.bag,
          museum: state.museum,
          tools: state.tools,
          decorations: state.decorations,
          timeOfDay: state.timeOfDay,
        })
      );
    } catch (_) {}
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (typeof d.bells === 'number') state.bells = d.bells;
      if (typeof d.houseLevel === 'number') state.houseLevel = d.houseLevel;
      if (typeof d.loanPaid === 'number') state.loanPaid = d.loanPaid;
      if (d.bag) state.bag = d.bag;
      if (d.museum) state.museum = d.museum;
      if (d.tools) Object.assign(state.tools, d.tools);
      if (Array.isArray(d.decorations)) state.decorations = d.decorations;
      if (d.timeOfDay) state.timeOfDay = d.timeOfDay;
    } catch (_) {}
  }

  // ==================== HELPERS ====================
  function isWater(x, y) {
    // Ocean around island
    if (x < 68 || x > 592 || y < 56 || y > 442) return true;
    // River flowing vertically around x = 375, except wooden bridge y: 230..274
    const riverCenter = 372 + Math.sin(y * 0.022) * 14;
    if (Math.abs(x - riverCenter) < 22 && y > 50 && y < 405) {
      if (y >= 228 && y <= 276) return false; // Bridge is walkable!
      return true;
    }
    return false;
  }

  function isWalkable(x, y) {
    if (isWater(x, y)) return false;
    // Building footprints
    for (const b of buildings) {
      if (x > b.x - b.w / 2 - 6 && x < b.x + b.w / 2 + 6 && y > b.y - b.h / 2 + 8 && y < b.y + b.h / 2 - 2) {
        return false;
      }
    }
    return true;
  }

  function addBagItem(id, count = 1) {
    state.bag[id] = (state.bag[id] || 0) + count;
    saveGame();
    renderPanel();
  }

  function removeBagItem(id, count = 1) {
    if (!state.bag[id]) return false;
    state.bag[id] -= count;
    if (state.bag[id] <= 0) delete state.bag[id];
    saveGame();
    renderPanel();
    return true;
  }

  function getSellPrice(id) {
    const info = getItemInfo(id);
    if (!info) return 0;
    const base = info.type === 'decor' ? Math.round(info.price * 0.6) : info.price;
    return id === state.hotItemId ? Math.round(base * 1.5) : base;
  }

  let toastTimer = null;
  function showToast(ico, title, sub = '') {
    toastIco.textContent = ico;
    toastTitle.textContent = title;
    toastSub.textContent = sub;
    toastBanner.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.add('hidden');
    }, 2800);
  }

  function showDialogue(name, text) {
    dlgName.textContent = name;
    dlgText.textContent = text;
    dialogueBox.classList.remove('hidden');
  }

  function hideDialogue() {
    dialogueBox.classList.add('hidden');
  }

  function spawnParticles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 25 + Math.random() * 55;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        color,
        size: 3 + Math.random() * 3,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
      });
    }
  }

  function spawnFloatingText(x, y, text, color = '#3b352c') {
    particles.push({
      x,
      y,
      vx: 0,
      vy: -32,
      color,
      text,
      life: 1.0,
      maxLife: 1.0,
    });
  }

  function pickWeighted(list) {
    const total = list.reduce((s, item) => s + item.weight, 0);
    let r = Math.random() * total;
    for (const item of list) {
      r -= item.weight;
      if (r <= 0) return item;
    }
    return list[0];
  }

  // ==================== SPAWNERS ====================
  function spawnFish() {
    if (fishes.length >= 5) return;
    const isRiver = Math.random() < 0.45;
    let x, y;
    if (isRiver) {
      y = 95 + Math.random() * 280;
      if (y > 218 && y < 288) y = 155;
      x = 372 + Math.sin(y * 0.022) * 14 + (Math.random() - 0.5) * 12;
    } else {
      x = 110 + Math.random() * 440;
      y = 456 + Math.random() * 26;
    }
    const pool = Object.values(CREATURES).filter((c) => c.type === 'fish' && c.area === (isRiver ? 'river' : 'ocean'));
    const chosen = pickWeighted(pool);
    fishes.push({
      id: chosen.id,
      area: isRiver ? 'river' : 'ocean',
      x,
      y,
      angle: Math.random() * Math.PI * 2,
      speed: 10 + Math.random() * 10,
      size: 6 + chosen.stars * 1.8,
      hooked: false,
    });
  }

  function spawnBug() {
    if (bugs.length >= 4) return;
    let x = 95 + Math.random() * 465;
    let y = 90 + Math.random() * 280;
    if (!isWalkable(x, y)) {
      x = 240;
      y = 260;
    }
    const pool = Object.values(CREATURES)
      .filter((c) => c.type === 'bug')
      .map((c) => ({
        ...c,
        weight: state.tools.net && c.stars >= 3 ? c.weight * 1.7 : c.weight,
      }));
    const chosen = pickWeighted(pool);
    bugs.push({
      id: chosen.id,
      x,
      y,
      vx: (Math.random() - 0.5) * 28,
      vy: (Math.random() - 0.5) * 28,
      wing: Math.random() * 6,
      changeTimer: 1.5 + Math.random() * 2,
    });
  }

  function spawnBeachItem() {
    if (beachItems.length >= 4) return;
    const x = 95 + Math.random() * 470;
    const y = 398 + Math.random() * 34;
    if (Math.abs(x - 375) < 32) return;
    const isBottle = Math.random() < 0.22;
    const shellIds = ['shell', 'shell', 'coral', 'pearl'];
    beachItems.push({
      id: isBottle ? 'bottle' : shellIds[Math.floor(Math.random() * shellIds.length)],
      isBottle,
      x,
      y,
    });
  }

  // ==================== INTERACTIONS ====================
  function shakeTree(tree) {
    tree.shake = 0.45;
    sound.shake();
    spawnParticles(tree.x, tree.y - 24, '#79b86d', 7);
    if (tree.fruits <= 0) {
      spawnFloatingText(tree.x, tree.y - 40, '果子还在生长中...', '#7c7264');
      return;
    }
    const dropCount = tree.fruits + (state.tools.gloves ? 1 : 0);
    tree.fruits = 0;
    tree.regrow = state.tools.gloves ? 22 : 34;

    for (let i = 0; i < dropCount; i++) {
      const ang = (Math.PI * 2 * i) / dropCount + Math.random() * 0.5;
      droppedItems.push({
        id: tree.fruitId,
        x: tree.x + Math.cos(ang) * 14,
        y: tree.y + 8 + Math.sin(ang) * 8,
        vx: Math.cos(ang) * (28 + Math.random() * 18),
        vy: Math.sin(ang) * (16 + Math.random() * 12),
        z: 26,
        vz: 45 + Math.random() * 25,
        age: 0,
      });
    }
  }

  function startFishing(fish) {
    if (player.fishing) return;
    fish.hooked = true;
    player.facing = fish.x >= player.x ? 1 : -1;
    player.fishing = {
      fish,
      bobberX: fish.x,
      bobberY: fish.y,
      phase: 'wait',
      nibblesLeft: 1 + Math.floor(Math.random() * 3),
      timer: 0.9 + Math.random() * 0.9,
      biteWindow: state.tools.rod ? 1.45 : 0.95,
    };
    ripples.push({ x: fish.x, y: fish.y, r: 4, maxR: 22, alpha: 0.8 });
    sound.nibble();
  }

  function reelFishing() {
    const f = player.fishing;
    if (!f) return;
    if (f.phase === 'bite') {
      const creature = CREATURES[f.fish.id];
      const idx = fishes.indexOf(f.fish);
      if (idx >= 0) fishes.splice(idx, 1);
      addBagItem(creature.id, 1);
      const isNew = !state.museum[creature.id];
      sound.catchFanfare(creature.stars >= 3);
      spawnParticles(f.bobberX, f.bobberY, '#ffffff', 12);
      showToast(
        creature.ico,
        `钓到了 ${creature.name}！`,
        `${'★'.repeat(creature.stars)} · 价值 ${getSellPrice(creature.id)} 铃钱${isNew ? ' · 可捐赠博物馆!' : ''}`
      );
    } else {
      f.fish.hooked = false;
      spawnFloatingText(f.bobberX, f.bobberY - 12, '拉早啦，鱼游走了~', '#7c7264');
    }
    player.fishing = null;
    btnReelFab.classList.add('hidden');
  }

  function catchBug(bug) {
    const idx = bugs.indexOf(bug);
    if (idx < 0) return;
    bugs.splice(idx, 1);
    player.netSwingTimer = 0.25;
    player.facing = bug.x >= player.x ? 1 : -1;
    const creature = CREATURES[bug.id];
    addBagItem(creature.id, 1);
    const isNew = !state.museum[creature.id];
    sound.catchFanfare(creature.stars >= 3);
    spawnParticles(bug.x, bug.y, '#f7d060', 10);
    showToast(
      creature.ico,
      `捕到了 ${creature.name}！`,
      `${'★'.repeat(creature.stars)} · 价值 ${getSellPrice(creature.id)} 铃钱${isNew ? ' · 可捐赠博物馆!' : ''}`
    );
  }

  function pickBeachItem(item) {
    const idx = beachItems.indexOf(item);
    if (idx < 0) return;
    beachItems.splice(idx, 1);
    sound.pickup();
    if (item.isBottle) {
      const note = BOTTLE_NOTES[Math.floor(Math.random() * BOTTLE_NOTES.length)];
      const bonus = 80 + Math.floor(Math.random() * 120);
      state.bells += bonus;
      saveGame();
      updateHUD();
      showDialogue('漂流瓶来信 🍾', `${note}（瓶底还藏着 ${bonus} 铃钱！）`);
    } else {
      const info = ITEMS[item.id];
      addBagItem(item.id, 1);
      spawnFloatingText(item.x, item.y - 10, `+1 ${info.ico}`, '#3b774d');
    }
  }

  function talkToVillager(v) {
    const line = v.lines[Math.floor(Math.random() * v.lines.length)];
    let extra = '';
    if (v.giftCooldown <= 0 && Math.random() < 0.45) {
      v.giftCooldown = 45;
      if (Math.random() < 0.5) {
        const giftBells = 60 + Math.floor(Math.random() * 60);
        state.bells += giftBells;
        saveGame();
        updateHUD();
        extra = `（${v.name} 塞给你 ${giftBells} 铃钱当下午茶经费！）`;
      } else {
        const fid = ['apple', 'peach', 'orange'][Math.floor(Math.random() * 3)];
        addBagItem(fid, 1);
        extra = `（${v.name} 送了你一颗 ${ITEMS[fid].name} ${ITEMS[fid].ico}！）`;
      }
      sound.coin();
    } else {
      sound.nibble();
    }
    showDialogue(v.name, line + extra);
  }

  function findNearestWalkable(tx, ty) {
    if (isWalkable(tx, ty)) return { x: tx, y: ty };
    for (let r = 10; r <= 75; r += 8) {
      for (let a = 0; a < 16; a++) {
        const ang = (Math.PI * 2 * a) / 16;
        const nx = tx + Math.cos(ang) * r;
        const ny = ty + Math.sin(ang) * r;
        if (isWalkable(nx, ny)) return { x: nx, y: ny };
      }
    }
    return { x: player.x, y: player.y };
  }

  function triggerSpaceAction() {
    if (player.fishing) {
      reelFishing();
      return;
    }
    if (!dialogueBox.classList.contains('hidden')) {
      hideDialogue();
      return;
    }
    // Check nearby bug
    const reach = state.tools.net ? 62 : 46;
    for (const b of bugs) {
      if (Math.hypot(b.x - player.x, b.y - player.y) < reach) {
        catchBug(b);
        return;
      }
    }
    // Check nearby beach item
    for (const item of beachItems) {
      if (Math.hypot(item.x - player.x, item.y - player.y) < 42) {
        pickBeachItem(item);
        return;
      }
    }
    // Check nearby fish
    for (const f of fishes) {
      if (Math.hypot(f.x - player.x, f.y - player.y) < 72) {
        startFishing(f);
        return;
      }
    }
    // Check nearby tree
    for (const t of trees) {
      if (Math.hypot(t.x - player.x, t.y - player.y) < 52) {
        shakeTree(t);
        return;
      }
    }
    // Check nearby villager
    for (const v of villagers) {
      if (Math.hypot(v.x - player.x, v.y - player.y) < 52) {
        talkToVillager(v);
        return;
      }
    }
  }

  function hideDecorPopover() {
    state.selectedDecorIndex = -1;
    decorPopover.classList.add('hidden');
  }

  function showDecorPopover(index) {
    const dec = state.decorations[index];
    if (!dec || !FURNITURE[dec.id]) return;
    state.selectedDecorIndex = index;
    decorPopName.textContent = `${FURNITURE[dec.id].ico} ${FURNITURE[dec.id].name}`;
    decorPopover.classList.remove('hidden');
  }

  btnPackDecor.addEventListener('click', () => {
    const idx = state.selectedDecorIndex;
    if (idx >= 0 && idx < state.decorations.length) {
      const dec = state.decorations[idx];
      state.decorations.splice(idx, 1);
      addBagItem(dec.id, 1);
      sound.pickup();
      spawnFloatingText(dec.x, dec.y - 12, '已收回背包', '#4f9463');
      saveGame();
    }
    hideDecorPopover();
  });

  btnCloseDecor.addEventListener('click', hideDecorPopover);

  btnReelFab.addEventListener('click', (e) => {
    e.stopPropagation();
    reelFishing();
  });

  // ==================== CANVAS CLICK / TAP ====================
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 2) return; // Right-click handled by contextmenu
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
    const my = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
    const touchBoost = e.pointerType === 'touch' ? 10 : 0;

    if (!dialogueBox.classList.contains('hidden')) {
      hideDialogue();
      return;
    }

    hideDecorPopover();

    // If fishing, tapping anywhere reels in!
    if (player.fishing) {
      reelFishing();
      return;
    }

    // Placement mode
    if (state.placingItemId) {
      if (isWalkable(mx, my)) {
        const itemId = state.placingItemId;
        if (removeBagItem(itemId, 1)) {
          state.decorations.push({ id: itemId, x: mx, y: my });
          sound.pickup();
          spawnParticles(mx, my, '#f7d060', 8);
          saveGame();
        }
        if (!state.bag[itemId]) {
          cancelPlacement();
        }
      } else {
        spawnFloatingText(mx, my, '这里不能摆放哦', '#b55414');
      }
      return;
    }

    // Tactile tap ring
    ripples.push({ x: mx, y: my, r: 3, maxR: 16, alpha: 0.65 });

    // 1. Clicked a bug?
    for (const b of bugs) {
      if (Math.hypot(b.x - mx, b.y - my) < 24 + touchBoost) {
        const dest = findNearestWalkable(b.x, b.y);
        player.targetX = dest.x;
        player.targetY = dest.y;
        player.pendingAction = { type: 'bug', target: b };
        return;
      }
    }

    // 2. Clicked a fish shadow?
    for (const f of fishes) {
      if (Math.hypot(f.x - mx, f.y - my) < 26 + touchBoost) {
        const shore = findNearestWalkable(f.x, f.y);
        player.targetX = shore.x;
        player.targetY = shore.y;
        player.pendingAction = { type: 'fish', target: f };
        return;
      }
    }

    // 3. Clicked a beach item?
    for (const item of beachItems) {
      if (Math.hypot(item.x - mx, item.y - my) < 22 + touchBoost) {
        const dest = findNearestWalkable(item.x, item.y);
        player.targetX = dest.x;
        player.targetY = dest.y;
        player.pendingAction = { type: 'beach', target: item };
        return;
      }
    }

    // 4. Clicked a villager?
    for (const v of villagers) {
      if (Math.hypot(v.x - mx, v.y - my) < 26 + touchBoost) {
        const dest = findNearestWalkable(v.x, v.y + 24);
        player.targetX = dest.x;
        player.targetY = dest.y;
        player.pendingAction = { type: 'villager', target: v };
        return;
      }
    }

    // 5. Clicked a tree?
    for (const t of trees) {
      if (Math.hypot(t.x - mx, t.y - 16 - my) < 30 + touchBoost) {
        const dest = findNearestWalkable(t.x, t.y + 22);
        player.targetX = dest.x;
        player.targetY = dest.y;
        player.pendingAction = { type: 'tree', target: t };
        return;
      }
    }

    // 6. Clicked a building?
    for (const b of buildings) {
      if (Math.abs(mx - b.x) < b.w / 2 + 4 && Math.abs(my - b.y) < b.h / 2 + 4) {
        const dest = findNearestWalkable(b.x, b.y + b.h / 2 + 12);
        player.targetX = dest.x;
        player.targetY = dest.y;
        player.pendingAction = { type: 'building', target: b };
        return;
      }
    }

    // 7. Clicked a placed decoration?
    for (let i = state.decorations.length - 1; i >= 0; i--) {
      const dec = state.decorations[i];
      if (Math.hypot(dec.x - mx, dec.y - my) < 20 + touchBoost) {
        spawnParticles(dec.x, dec.y - 6, '#fde68a', 6);
        sound.nibble();
        showDecorPopover(i);
        return;
      }
    }

    // Otherwise walk to point
    const dest = findNearestWalkable(mx, my);
    player.targetX = dest.x;
    player.targetY = dest.y;
    player.pendingAction = null;
  });

  // Right-click to cancel placement or pick up decoration
  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    if (state.placingItemId) {
      cancelPlacement();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
    const my = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
    for (let i = state.decorations.length - 1; i >= 0; i--) {
      const dec = state.decorations[i];
      if (Math.hypot(dec.x - mx, dec.y - my) < 22) {
        state.decorations.splice(i, 1);
        addBagItem(dec.id, 1);
        sound.pickup();
        spawnFloatingText(dec.x, dec.y - 12, '已收回背包', '#4f9463');
        hideDecorPopover();
        saveGame();
        return;
      }
    }
  });

  function startPlacement(itemId) {
    state.placingItemId = itemId;
    placeBannerText.textContent = `点击草地摆放「${FURNITURE[itemId].name}」`;
    placeBanner.classList.remove('hidden');
  }

  function cancelPlacement() {
    state.placingItemId = null;
    placeBanner.classList.add('hidden');
  }

  btnCancelPlace.addEventListener('click', cancelPlacement);

  // ==================== UPDATE LOOP ====================
  let spawnTimer = 0;

  function update(dt) {
    if (state.bossMode) return;

    // Periodic entity spawning
    spawnTimer += dt;
    if (spawnTimer >= 2.8) {
      spawnTimer = 0;
      if (fishes.length < 4) spawnFish();
      if (bugs.length < 4) spawnBug();
      if (beachItems.length < 3 && Math.random() < 0.65) spawnBeachItem();
    }

    // Tree regrow & shake decay
    for (const t of trees) {
      if (t.shake > 0) t.shake = Math.max(0, t.shake - dt);
      if (t.fruits < 3) {
        t.regrow -= dt;
        if (t.regrow <= 0) {
          t.fruits = 3;
          spawnParticles(t.x, t.y - 24, '#a3d977', 5);
        }
      }
    }

    // Player movement (WASD cancels click target & fishing)
    let dx = 0;
    let dy = 0;
    if (keys['w'] || keys['arrowup']) dy -= 1;
    if (keys['s'] || keys['arrowdown']) dy += 1;
    if (keys['a'] || keys['arrowleft']) dx -= 1;
    if (keys['d'] || keys['arrowright']) dx += 1;

    if (dx !== 0 || dy !== 0) {
      if (player.fishing) {
        player.fishing.fish.hooked = false;
        player.fishing = null;
        btnReelFab.classList.add('hidden');
      }
      player.targetX = null;
      player.targetY = null;
      player.pendingAction = null;
      const len = Math.hypot(dx, dy);
      const nx = player.x + (dx / len) * player.speed * dt;
      const ny = player.y + (dy / len) * player.speed * dt;
      if (dx !== 0) player.facing = dx > 0 ? 1 : -1;
      if (isWalkable(nx, player.y)) player.x = nx;
      if (isWalkable(player.x, ny)) player.y = ny;
      player.walkPhase += dt * 11;
    } else if (player.targetX !== null && player.targetY !== null && !player.fishing) {
      const dist = Math.hypot(player.targetX - player.x, player.targetY - player.y);
      if (dist < 6) {
        player.x = player.targetX;
        player.y = player.targetY;
        player.targetX = null;
        player.targetY = null;
        if (player.pendingAction) {
          const act = player.pendingAction;
          player.pendingAction = null;
          if (act.type === 'tree') shakeTree(act.target);
          else if (act.type === 'fish') startFishing(act.target);
          else if (act.type === 'bug') catchBug(act.target);
          else if (act.type === 'beach') pickBeachItem(act.target);
          else if (act.type === 'villager') talkToVillager(act.target);
          else if (act.type === 'building') {
            if (act.target.id === 'shop') switchTab('shop');
            else if (act.target.id === 'museum') switchTab('museum');
            else if (act.target.id === 'house') switchTab('home');
          }
        }
      } else {
        const vx = ((player.targetX - player.x) / dist) * player.speed * dt;
        const vy = ((player.targetY - player.y) / dist) * player.speed * dt;
        if (Math.abs(vx) > 0.1) player.facing = vx > 0 ? 1 : -1;
        if (isWalkable(player.x + vx, player.y + vy)) {
          player.x += vx;
          player.y += vy;
        } else {
          player.targetX = null;
          player.targetY = null;
          player.pendingAction = null;
        }
        player.walkPhase += dt * 11;
      }
    }

    if (player.netSwingTimer > 0) player.netSwingTimer = Math.max(0, player.netSwingTimer - dt);

    // Update fishing state
    if (player.fishing) {
      const f = player.fishing;
      f.timer -= dt;
      if (f.phase === 'wait' && f.timer <= 0) {
        if (f.nibblesLeft > 0) {
          f.nibblesLeft--;
          f.timer = 0.75 + Math.random() * 0.85;
          ripples.push({ x: f.bobberX, y: f.bobberY, r: 4, maxR: 20, alpha: 0.75 });
          spawnFloatingText(f.bobberX, f.bobberY - 12, '点…', '#3b6f8c');
          sound.nibble();
        } else {
          f.phase = 'bite';
          f.timer = f.biteWindow;
          ripples.push({ x: f.bobberX, y: f.bobberY, r: 5, maxR: 34, alpha: 1 });
          btnReelFab.classList.remove('hidden');
          sound.bite();
        }
      } else if (f.phase === 'bite' && f.timer <= 0) {
        f.fish.hooked = false;
        player.fishing = null;
        btnReelFab.classList.add('hidden');
        spawnFloatingText(f.bobberX, f.bobberY - 14, '鱼跑掉啦~', '#7c7264');
      }
    }

    // Dropped fruits physics + auto-pickup
    for (let i = droppedItems.length - 1; i >= 0; i--) {
      const it = droppedItems[i];
      it.age += dt;
      if (it.z > 0 || it.vz > 0) {
        it.x += it.vx * dt;
        it.y += it.vy * dt;
        it.z += it.vz * dt;
        it.vz -= 220 * dt;
        if (it.z <= 0) {
          it.z = 0;
          it.vz = 0;
          it.vx = 0;
          it.vy = 0;
        }
      }
      if (it.age > 0.35 && Math.hypot(it.x - player.x, it.y - player.y) < 34) {
        const info = ITEMS[it.id];
        addBagItem(it.id, 1);
        sound.pickup();
        spawnFloatingText(it.x, it.y - 12, `+1 ${info.ico}`, '#3b774d');
        droppedItems.splice(i, 1);
      }
    }

    // Fishes swim gently
    for (const f of fishes) {
      if (f.hooked) continue;
      f.angle += (Math.random() - 0.5) * 1.4 * dt;
      const nx = f.x + Math.cos(f.angle) * f.speed * dt;
      const ny = f.y + Math.sin(f.angle) * f.speed * dt;
      if (f.area === 'ocean') {
        if (nx > 90 && nx < 570 && ny > 450 && ny < 486) {
          f.x = nx;
          f.y = ny;
        } else {
          f.angle += Math.PI * 0.8;
        }
      } else {
        const rc = 372 + Math.sin(ny * 0.022) * 14;
        if (Math.abs(nx - rc) < 14 && ny > 80 && ny < 390 && !(ny > 224 && ny < 280)) {
          f.x = nx;
          f.y = ny;
        } else {
          f.angle += Math.PI * 0.85;
        }
      }
    }

    // Bugs flutter gently
    for (const b of bugs) {
      b.wing += dt * 16;
      b.changeTimer -= dt;
      if (b.changeTimer <= 0) {
        b.changeTimer = 1.4 + Math.random() * 2;
        b.vx = (Math.random() - 0.5) * 32;
        b.vy = (Math.random() - 0.5) * 28;
      }
      const nx = b.x + b.vx * dt;
      const ny = b.y + b.vy * dt;
      if (nx > 90 && nx < 565 && ny > 85 && ny < 375) {
        b.x = nx;
        b.y = ny;
      } else {
        b.vx *= -1;
        b.vy *= -1;
      }
    }

    // Villagers wander
    for (const v of villagers) {
      if (v.giftCooldown > 0) v.giftCooldown -= dt;
      const dist = Math.hypot(v.tx - v.x, v.ty - v.y);
      if (dist < 4) {
        v.waitTimer -= dt;
        if (v.waitTimer <= 0) {
          v.waitTimer = 2.5 + Math.random() * 4;
          const nx = v.x + (Math.random() - 0.5) * 120;
          const ny = v.y + (Math.random() - 0.5) * 90;
          if (isWalkable(nx, ny) && nx > 100 && nx < 550 && ny > 160 && ny < 370) {
            v.tx = nx;
            v.ty = ny;
          }
        }
      } else {
        const spd = 34 * dt;
        const vx = ((v.tx - v.x) / dist) * spd;
        const vy = ((v.ty - v.y) / dist) * spd;
        if (isWalkable(v.x + vx, v.y + vy)) {
          v.x += vx;
          v.y += vy;
          v.facing = vx >= 0 ? 1 : -1;
          v.walkPhase += dt * 7;
        } else {
          v.tx = v.x;
          v.ty = v.y;
        }
      }
    }

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 28 * dt;
      rp.alpha -= 0.9 * dt;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.text) p.vy += 90 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  // ==================== RENDERING ====================
  function drawRoundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.closePath();
  }

  function render(nowMs) {
    const t = nowMs * 0.001;
    const W = LOGICAL_W;
    const H = LOGICAL_H;

    // 1. Ocean
    ctx.fillStyle = state.timeOfDay === 'night' ? '#3d6b82' : state.timeOfDay === 'sunset' ? '#6ca4bc' : '#7ec4d8';
    ctx.fillRect(0, 0, W, H);

    // Gentle ocean wave lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const wx = ((i * 95 + t * 14) % (W + 80)) - 40;
      const wy = i < 6 ? 18 + (i % 2) * 18 : 464 + (i % 2) * 18;
      ctx.beginPath();
      ctx.arc(wx, wy, 14, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // 2. Island Sand Beach
    ctx.fillStyle = '#efe0b9';
    drawRoundRect(68, 56, 524, 386, 54);
    ctx.fill();

    // Shore foam ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 3;
    drawRoundRect(65 + Math.sin(t * 2) * 1.5, 53 + Math.sin(t * 2) * 1.5, 530, 392, 56);
    ctx.stroke();

    // 3. Lush Grass Plateau
    ctx.fillStyle = state.timeOfDay === 'night' ? '#659467' : '#8bc47c';
    drawRoundRect(78, 66, 504, 326, 42);
    ctx.fill();

    // Subtle grass texture triangles (classic AC motif!)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let gx = 105; gx < 560; gx += 46) {
      for (let gy = 90; gy < 375; gy += 42) {
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 6, gy + 10);
        ctx.lineTo(gx - 6, gy + 10);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 4. Winding River
    ctx.strokeStyle = state.timeOfDay === 'night' ? '#4a7f99' : '#7ac3db';
    ctx.lineWidth = 40;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let ry = 50; ry <= 445; ry += 10) {
      const rx = 372 + Math.sin(ry * 0.022) * 14;
      if (ry === 50) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.stroke();

    // River sparkles
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 2;
    for (let ry = 85; ry < 410; ry += 55) {
      const rx = 372 + Math.sin(ry * 0.022) * 14;
      const offset = ((t * 18 + ry) % 40) - 20;
      ctx.beginPath();
      ctx.moveTo(rx - 6, ry + offset * 0.3);
      ctx.lineTo(rx + 6, ry + offset * 0.3);
      ctx.stroke();
    }

    // 5. Wooden Bridge over river (y: 230..274)
    const bridgeX = 342;
    const bridgeY = 230;
    ctx.fillStyle = '#b98b5b';
    drawRoundRect(bridgeX, bridgeY, 64, 44, 5);
    ctx.fill();
    ctx.strokeStyle = '#8b633c';
    ctx.lineWidth = 2;
    for (let bx = bridgeX + 8; bx < bridgeX + 60; bx += 10) {
      ctx.beginPath();
      ctx.moveTo(bx, bridgeY + 2);
      ctx.lineTo(bx, bridgeY + 42);
      ctx.stroke();
    }
    ctx.fillStyle = '#8b633c';
    ctx.fillRect(bridgeX, bridgeY - 2, 64, 4);
    ctx.fillRect(bridgeX, bridgeY + 42, 64, 4);

    // 6. Wildflowers
    for (const fl of flowers) {
      ctx.fillStyle = '#5a944d';
      ctx.fillRect(fl.x - 1, fl.y, 2, 5);
      ctx.fillStyle = fl.color;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Fish shadows & water ripples
    for (const f of fishes) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.fillStyle = 'rgba(22, 56, 74, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 0, f.size, f.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tail
      ctx.beginPath();
      ctx.moveTo(-f.size + 1, 0);
      ctx.lineTo(-f.size - 5, -4);
      ctx.lineTo(-f.size - 5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    for (const rp of ripples) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 8. Beach items (Shells & Message Bottles)
    ctx.font = '17px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const item of beachItems) {
      const bob = Math.sin(t * 2.5 + item.x) * 1.5;
      ctx.fillText(item.isBottle ? '🍾' : ITEMS[item.id].ico, item.x, item.y + bob);
    }

    // 9. Depth-sorted drawables (buildings, trees, decorations, dropped fruits, villagers, player)
    const drawList = [];

    for (const b of buildings) drawList.push({ y: b.y + b.h / 2, draw: () => drawBuilding(b) });
    for (const tr of trees) drawList.push({ y: tr.y + 12, draw: () => drawTree(tr, t) });
    for (const dec of state.decorations) drawList.push({ y: dec.y + 6, draw: () => drawDecoration(dec, t) });
    for (const it of droppedItems) drawList.push({ y: it.y, draw: () => drawDroppedItem(it) });
    for (const v of villagers) drawList.push({ y: v.y + 10, draw: () => drawVillager(v) });
    drawList.push({ y: player.y + 10, draw: () => drawPlayer(t) });

    drawList.sort((a, b) => a.y - b.y);
    for (const d of drawList) d.draw();

    // 10. Bugs (flying above grass)
    for (const b of bugs) {
      const flutter = Math.sin(b.wing) * 3;
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.beginPath();
      ctx.ellipse(b.x, b.y + 12, 5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(CREATURES[b.id].ico, b.x, b.y + flutter);
    }

    // 11. Fishing line & bobber
    if (player.fishing) {
      const f = player.fishing;
      const rodTipX = player.x + player.facing * 18;
      const rodTipY = player.y - 14;
      ctx.strokeStyle = '#7c5c3e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(player.x + player.facing * 7, player.y - 2);
      ctx.lineTo(rodTipX, rodTipY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rodTipX, rodTipY);
      ctx.lineTo(f.bobberX, f.bobberY);
      ctx.stroke();

      const sink = f.phase === 'bite' ? 4 : Math.sin(t * 6) * 1.5;
      ctx.fillStyle = '#e5534b';
      ctx.beginPath();
      ctx.arc(f.bobberX, f.bobberY + sink, 4.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.bobberX, f.bobberY + sink, 4.5, 0, Math.PI);
      ctx.fill();

      if (f.phase === 'bite') {
        ctx.fillStyle = '#e5534b';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', f.bobberX, f.bobberY - 18);
      }
    }

    // 12. Time-of-day atmospheric tint
    if (state.timeOfDay === 'sunset') {
      ctx.fillStyle = 'rgba(235, 138, 68, 0.16)';
      ctx.fillRect(0, 0, W, H);
    } else if (state.timeOfDay === 'night') {
      ctx.fillStyle = 'rgba(22, 34, 66, 0.34)';
      ctx.fillRect(0, 0, W, H);
      // Warm glow for glowing decorations
      for (const dec of state.decorations) {
        if (FURNITURE[dec.id] && FURNITURE[dec.id].glow) {
          const grad = ctx.createRadialGradient(dec.x, dec.y - 4, 4, dec.x, dec.y - 4, 52);
          grad.addColorStop(0, 'rgba(255, 224, 130, 0.45)');
          grad.addColorStop(1, 'rgba(255, 224, 130, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(dec.x, dec.y - 4, 52, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Fireflies at night
      for (let i = 0; i < 8; i++) {
        const fx = 120 + ((i * 73 + Math.sin(t + i) * 35) % 420);
        const fy = 120 + ((i * 51 + Math.cos(t * 0.8 + i) * 28) % 240);
        ctx.fillStyle = `rgba(253, 240, 150, ${0.4 + Math.sin(t * 4 + i) * 0.4})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 13. Particles & floating texts (always bright on top)
    for (const p of particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.text) {
        ctx.font = 'bold 12px "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(p.text, p.x + 1, p.y + 1);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawBuilding(b) {
    const x = b.x;
    const y = b.y;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y + 32, 46, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    if (b.id === 'house') {
      if (state.houseLevel === 0) {
        // Cozy Camping Tent
        ctx.fillStyle = '#f2c94c';
        ctx.beginPath();
        ctx.moveTo(x, y - 26);
        ctx.lineTo(x + 38, y + 26);
        ctx.lineTo(x - 38, y + 26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#d49d2a';
        ctx.beginPath();
        ctx.moveTo(x, y - 4);
        ctx.lineTo(x + 12, y + 26);
        ctx.lineTo(x - 12, y + 26);
        ctx.closePath();
        ctx.fill();
      } else {
        // Upgraded House (levels 1-3)
        const roofColors = ['#d96b59', '#5a8f7b', '#5278a8'];
        const wallW = state.houseLevel >= 2 ? 84 : 74;
        const wallH = state.houseLevel >= 3 ? 46 : 40;
        ctx.fillStyle = '#fff7e8';
        drawRoundRect(x - wallW / 2, y - 10, wallW, wallH, 6);
        ctx.fill();
        ctx.fillStyle = roofColors[state.houseLevel - 1] || '#d96b59';
        ctx.beginPath();
        ctx.moveTo(x - wallW / 2 - 8, y - 6);
        ctx.lineTo(x, y - 38);
        ctx.lineTo(x + wallW / 2 + 8, y - 6);
        ctx.closePath();
        ctx.fill();
        // Door & Warm Window
        ctx.fillStyle = '#8b5e3c';
        drawRoundRect(x - 8, y + 8, 16, 22, 4);
        ctx.fill();
        ctx.fillStyle = state.timeOfDay === 'night' ? '#ffe082' : '#9fd3e8';
        drawRoundRect(x + 14, y + 4, 15, 13, 3);
        ctx.fill();
        drawRoundRect(x - 29, y + 4, 15, 13, 3);
        ctx.fill();
      }
    } else if (b.id === 'shop') {
      // Nook's Cranny
      ctx.fillStyle = '#f8ecd5';
      drawRoundRect(x - 40, y - 8, 80, 38, 6);
      ctx.fill();
      ctx.fillStyle = '#4e9163';
      drawRoundRect(x - 45, y - 26, 90, 22, 8);
      ctx.fill();
      // Awning stripes
      ctx.fillStyle = '#e56b55';
      for (let sx = x - 36; sx < x + 36; sx += 18) {
        ctx.fillRect(sx, y - 7, 9, 8);
      }
      ctx.fillStyle = '#8b5e3c';
      drawRoundRect(x - 9, y + 8, 18, 22, 4);
      ctx.fill();
    } else if (b.id === 'museum') {
      // Museum
      ctx.fillStyle = '#e9e2d0';
      drawRoundRect(x - 42, y - 10, 84, 40, 5);
      ctx.fill();
      ctx.fillStyle = '#6f8596';
      ctx.beginPath();
      ctx.moveTo(x - 48, y - 8);
      ctx.lineTo(x, y - 34);
      ctx.lineTo(x + 48, y - 8);
      ctx.closePath();
      ctx.fill();
      // Pillars
      ctx.fillStyle = '#fdfaf2';
      ctx.fillRect(x - 32, y - 4, 6, 32);
      ctx.fillRect(x + 26, y - 4, 6, 32);
      ctx.fillStyle = '#7c5c3e';
      drawRoundRect(x - 10, y + 8, 20, 22, 4);
      ctx.fill();
    }

    // Label pill
    ctx.fillStyle = 'rgba(255, 253, 247, 0.88)';
    drawRoundRect(x - 32, y + 32, 64, 16, 8);
    ctx.fill();
    ctx.fillStyle = '#5c5244';
    ctx.font = 'bold 10px "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.id === 'house' ? HOUSE_STAGES[state.houseLevel].name : b.label, x, y + 40);
  }

  function drawTree(tr, t) {
    const wobble = tr.shake > 0 ? Math.sin(t * 50) * 4 * (tr.shake / 0.45) : 0;
    const x = tr.x + wobble;
    const y = tr.y;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.13)';
    ctx.beginPath();
    ctx.ellipse(tr.x, y + 10, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Trunk
    ctx.fillStyle = '#8d6644';
    drawRoundRect(tr.x - 5, y - 10, 10, 20, 3);
    ctx.fill();

    // Leafy canopy (3 overlapping circles)
    ctx.fillStyle = '#5ca364';
    ctx.beginPath();
    ctx.arc(x - 11, y - 18, 16, 0, Math.PI * 2);
    ctx.arc(x + 11, y - 18, 16, 0, Math.PI * 2);
    ctx.arc(x, y - 28, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#74bd79';
    ctx.beginPath();
    ctx.arc(x - 4, y - 28, 12, 0, Math.PI * 2);
    ctx.fill();

    // Fruits on tree
    if (tr.fruits > 0) {
      const fColor = tr.fruitId === 'apple' ? '#e5534b' : tr.fruitId === 'peach' ? '#f59ab0' : '#f2994a';
      const offsets = [
        [-10, -18],
        [10, -16],
        [0, -29],
      ];
      ctx.fillStyle = fColor;
      for (let i = 0; i < tr.fruits; i++) {
        ctx.beginPath();
        ctx.arc(x + offsets[i][0], y + offsets[i][1], 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawDecoration(dec, t) {
    const info = FURNITURE[dec.id];
    if (!info) return;
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(dec.x, dec.y + 8, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const flicker = dec.id === 'campfire' ? Math.sin(t * 14) * 1.2 : 0;
    ctx.fillText(info.ico, dec.x, dec.y - 2 + flicker);
  }

  function drawDroppedItem(it) {
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(it.x, it.y + 5, 7, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ITEMS[it.id].ico, it.x, it.y - it.z);
  }

  function drawVillager(v) {
    const hop = Math.abs(Math.sin(v.walkPhase)) * 2.5;
    const x = v.x;
    const y = v.y - hop;

    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.beginPath();
    ctx.ellipse(v.x, v.y + 10, 11, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = v.shirt;
    drawRoundRect(x - 8, y - 2, 16, 13, 6);
    ctx.fill();

    // Ears
    ctx.fillStyle = v.ear;
    ctx.beginPath();
    ctx.arc(x - 8, y - 16, 4.5, 0, Math.PI * 2);
    ctx.arc(x + 8, y - 16, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = v.fur;
    ctx.beginPath();
    ctx.arc(x, y - 9, 10.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#2d2926';
    ctx.beginPath();
    ctx.arc(x - 3.5 + v.facing * 1.2, y - 9.5, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 3.5 + v.facing * 1.2, y - 9.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Glasses for Raymond
    if (v.glasses) {
      ctx.strokeStyle = '#2d2926';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 6 + v.facing, y - 11.5, 4.5, 4);
      ctx.strokeRect(x + 1.5 + v.facing, y - 11.5, 4.5, 4);
    }

    // Rosy cheeks
    ctx.fillStyle = 'rgba(235, 120, 140, 0.45)';
    ctx.beginPath();
    ctx.arc(x - 6, y - 7, 2, 0, Math.PI * 2);
    ctx.arc(x + 6, y - 7, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawPlayer(t) {
    const isMoving =
      keys['w'] || keys['s'] || keys['a'] || keys['d'] ||
      keys['arrowup'] || keys['arrowdown'] || keys['arrowleft'] || keys['arrowright'] ||
      player.targetX !== null;
    const hop = isMoving ? Math.abs(Math.sin(player.walkPhase)) * 3 : 0;
    const x = player.x;
    const y = player.y - hop;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 11, 11, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Shirt
    ctx.fillStyle = '#4f9463';
    drawRoundRect(x - 8, y - 2, 16, 13, 6);
    ctx.fill();

    // Head
    ctx.fillStyle = '#ffe0bd';
    ctx.beginPath();
    ctx.arc(x, y - 10, 10.5, 0, Math.PI * 2);
    ctx.fill();

    // Cozy Hair / Hat
    ctx.fillStyle = '#5c4033';
    ctx.beginPath();
    ctx.arc(x, y - 12, 10.8, Math.PI, 0);
    ctx.fill();

    // Cute leaf sprout on head
    ctx.fillStyle = '#6db878';
    ctx.beginPath();
    ctx.ellipse(x + 3, y - 24, 4.5, 2.2, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#2d2926';
    ctx.beginPath();
    ctx.arc(x - 3.2 + player.facing * 1.5, y - 9.5, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 3.2 + player.facing * 1.5, y - 9.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Rosy cheeks
    ctx.fillStyle = 'rgba(235, 120, 130, 0.45)';
    ctx.beginPath();
    ctx.arc(x - 5.5, y - 7, 2, 0, Math.PI * 2);
    ctx.arc(x + 5.5, y - 7, 2, 0, Math.PI * 2);
    ctx.fill();

    // Net swing visual
    if (player.netSwingTimer > 0) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + player.facing * 16, y - 8, 16, -0.8, 0.9);
      ctx.stroke();
    }
  }

  // ==================== NOOKPHONE UI PANEL ====================
  function updateHUD() {
    hudBells.textContent = state.bells.toLocaleString('zh-CN');
    const donated = Object.keys(state.museum).length;
    const totalCreatures = Object.keys(CREATURES).length;
    hudMuseum.textContent = `${donated}/${totalCreatures}`;
    hudHouse.textContent = HOUSE_STAGES[state.houseLevel].name;

    const hot = getItemInfo(state.hotItemId);
    if (hot) {
      hotItemTag.textContent = `今日高价：${hot.ico} ${hot.name} ×1.5`;
    }
  }

  function switchTab(tab) {
    state.activeTab = tab;
    nookTabs.querySelectorAll('.nook-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    renderPanel();
  }

  function renderPanel() {
    updateHUD();
    if (state.activeTab === 'bag') renderBagTab();
    else if (state.activeTab === 'shop') renderShopTab();
    else if (state.activeTab === 'museum') renderMuseumTab();
    else renderHomeTab();
  }

  function renderBagTab() {
    const entries = Object.entries(state.bag).filter(([, cnt]) => cnt > 0);
    let totalSellable = 0;
    for (const [id, cnt] of entries) {
      const info = getItemInfo(id);
      if (info && info.type !== 'decor') {
        totalSellable += getSellPrice(id) * cnt;
      }
    }

    let html = `
      <div class="section-head">
        <span>随身口袋（${entries.reduce((s, [, c]) => s + c, 0)} 件）</span>
        <button class="btn-amber" id="btnSellAll" ${totalSellable === 0 ? 'disabled' : ''}>
          一键卖出 (+${totalSellable})
        </button>
      </div>
    `;

    if (!entries.length) {
      html += `<div class="empty-box">口袋空空如也～<br>去岛上点击 <strong>果树 / 鱼影 / 蝴蝶 / 贝壳</strong> 收集吧！</div>`;
    } else {
      html += '<div class="bag-list">';
      for (const [id, cnt] of entries) {
        const info = getItemInfo(id);
        if (!info) continue;
        const price = getSellPrice(id);
        const isHot = id === state.hotItemId;
        const canDonate = (info.type === 'fish' || info.type === 'bug') && !state.museum[id];

        html += `
          <div class="item-row">
            <div class="item-left">
              <span class="item-ico">${info.ico}</span>
              <div class="item-meta">
                <div class="item-name">
                  ${info.name} ×${cnt}
                  ${isHot ? '<span class="badge-hot">高价×1.5</span>' : ''}
                  ${canDonate ? '<span class="badge-new">可捐赠</span>' : ''}
                </div>
                <div class="item-sub">${info.type === 'decor' ? '小岛装饰 · 可摆放' : `单价 ${price} 铃钱`}</div>
              </div>
            </div>
            <div class="item-actions">
              ${
                info.type === 'decor'
                  ? `<button class="btn-leaf" data-place="${id}">摆放</button>`
                  : `
                    ${canDonate ? `<button class="btn-leaf" data-donate="${id}">捐赠</button>` : ''}
                    <button class="btn-outline" data-sell="${id}">卖出</button>
                  `
              }
            </div>
          </div>
        `;
      }
      html += '</div>';
    }

    nookBody.innerHTML = html;

    const btnSellAll = document.getElementById('btnSellAll');
    if (btnSellAll) {
      btnSellAll.addEventListener('click', () => {
        let earned = 0;
        for (const [id, cnt] of Object.entries(state.bag)) {
          const info = getItemInfo(id);
          if (info && info.type !== 'decor') {
            earned += getSellPrice(id) * cnt;
            delete state.bag[id];
          }
        }
        if (earned > 0) {
          state.bells += earned;
          sound.coin();
          saveGame();
          showToast('💰', `卖出获得 ${earned} 铃钱！`, '狸克非常满意你的货物');
          renderPanel();
        }
      });
    }

    nookBody.querySelectorAll('[data-sell]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sell;
        const price = getSellPrice(id);
        if (removeBagItem(id, 1)) {
          state.bells += price;
          sound.coin();
          saveGame();
          renderPanel();
        }
      });
    });

    nookBody.querySelectorAll('[data-donate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.donate;
        if (removeBagItem(id, 1)) {
          state.museum[id] = true;
          state.bells += 100; // Museum donation bonus
          sound.catchFanfare(true);
          saveGame();
          showToast('🏛️', `已捐赠「${CREATURES[id].name}」！`, '傅达非常开心，奖励 100 铃钱');
          renderPanel();
        }
      });
    });

    nookBody.querySelectorAll('[data-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startPlacement(btn.dataset.place);
      });
    });
  }

  function renderShopTab() {
    let html = `
      <div class="section-head">
        <span>狸克工具升级</span>
      </div>
      <div class="bag-list">
    `;

    for (const tool of Object.values(TOOLS)) {
      const owned = !!state.tools[tool.id];
      html += `
        <div class="tool-card">
          <div class="item-left">
            <span class="item-ico">${tool.ico}</span>
            <div class="item-meta">
              <div class="item-name">${tool.name}</div>
              <div class="item-sub">${tool.desc}</div>
            </div>
          </div>
          <button class="btn-leaf" data-buy-tool="${tool.id}" ${owned || state.bells < tool.price ? 'disabled' : ''}>
            ${owned ? '已拥有' : `${tool.price}`}
          </button>
        </div>
      `;
    }

    html += `
      </div>
      <div class="section-head" style="margin-top:6px;">
        <span>小岛装饰家具（购买后在背包摆放）</span>
      </div>
      <div class="bag-list">
    `;

    for (const dec of Object.values(FURNITURE)) {
      html += `
        <div class="item-row">
          <div class="item-left">
            <span class="item-ico">${dec.ico}</span>
            <div class="item-meta">
              <div class="item-name">${dec.name}</div>
              <div class="item-sub">${dec.desc}</div>
            </div>
          </div>
          <button class="btn-amber" data-buy-decor="${dec.id}" ${state.bells < dec.price ? 'disabled' : ''}>
            ${dec.price} 铃钱
          </button>
        </div>
      `;
    }
    html += '</div>';
    nookBody.innerHTML = html;

    nookBody.querySelectorAll('[data-buy-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = TOOLS[btn.dataset.buyTool];
        if (!tool || state.tools[tool.id] || state.bells < tool.price) return;
        state.bells -= tool.price;
        state.tools[tool.id] = true;
        sound.catchFanfare(false);
        saveGame();
        showToast(tool.ico, `已升级「${tool.name}」！`, tool.desc);
        renderPanel();
      });
    });

    nookBody.querySelectorAll('[data-buy-decor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dec = FURNITURE[btn.dataset.buyDecor];
        if (!dec || state.bells < dec.price) return;
        state.bells -= dec.price;
        addBagItem(dec.id, 1);
        sound.coin();
        saveGame();
        showToast(dec.ico, `买下了「${dec.name}」`, '去背包点击“摆放”装饰小岛吧！');
        renderPanel();
      });
    });
  }

  function renderMuseumTab() {
    const all = Object.values(CREATURES);
    const donated = Object.keys(state.museum).length;

    let html = `
      <div class="section-head">
        <span>傅达生物图鉴</span>
        <span>已收录 ${donated} / ${all.length}</span>
      </div>
      <div class="museum-grid">
    `;

    for (const c of all) {
      const unlocked = !!state.museum[c.id];
      html += `
        <div class="museum-card ${unlocked ? '' : 'locked'}">
          <div class="m-head">
            <span class="m-ico">${unlocked ? c.ico : '❔'}</span>
            <span class="m-stars">${'★'.repeat(c.stars)}</span>
          </div>
          <div class="m-name">${unlocked ? c.name : '未收录'}</div>
          <div class="m-desc">${unlocked ? c.desc : c.type === 'fish' ? (c.area === 'river' ? '栖息地：岛上小河' : '栖息地：南部海域') : '栖息地：草地与果林'}</div>
        </div>
      `;
    }

    html += '</div>';
    nookBody.innerHTML = html;
  }

  function renderHomeTab() {
    const cur = HOUSE_STAGES[state.houseLevel];
    const next = HOUSE_STAGES[state.houseLevel + 1];
    const isMax = !next;
    const remain = isMax ? 0 : Math.max(0, cur.loan - state.loanPaid);
    const pct = isMax ? 100 : Math.min(100, Math.round((state.loanPaid / cur.loan) * 100));

    let html = `
      <div class="house-card">
        <div class="section-head">
          <span>当前住所</span>
          <span>Lv.${state.houseLevel + 1} / ${HOUSE_STAGES.length}</span>
        </div>
        <div class="house-stage-name">🏠 ${cur.name}</div>
        <div class="house-desc">${cur.desc}</div>
        ${
          isMax
            ? `<div class="loan-row"><strong>🎉 恭喜！房贷已全部还清，岛主躺平自由！</strong></div>`
            : `
              <div class="loan-bar-track"><div class="loan-bar-fill" style="width:${pct}%"></div></div>
              <div class="loan-row">
                <span>下一阶段：<strong>${next.name}</strong></span>
                <span>还差 <strong>${remain}</strong> 铃钱</span>
              </div>
              <div style="display:flex; gap:8px; margin-top:4px;">
                <button class="btn-leaf" style="flex:1" id="btnPayPart" ${state.bells <= 0 ? 'disabled' : ''}>
                  还 300 铃钱
                </button>
                <button class="btn-amber" style="flex:1" id="btnPayAll" ${state.bells <= 0 ? 'disabled' : ''}>
                  尽量多还
                </button>
              </div>
            `
        }
      </div>

      <div class="house-card">
        <div class="section-head"><span>小岛统计</span></div>
        <div class="loan-row"><span>已摆放家具</span><strong>${state.decorations.length} 件</strong></div>
        <div class="loan-row"><span>已升级工具</span><strong>${Object.values(state.tools).filter(Boolean).length} / 3</strong></div>
        <div class="loan-row"><span>图鉴完成度</span><strong>${Math.round((Object.keys(state.museum).length / Object.keys(CREATURES).length) * 100)}%</strong></div>
      </div>
    `;

    nookBody.innerHTML = html;

    function payLoan(amount) {
      if (isMax || state.bells <= 0) return;
      const pay = Math.min(amount, state.bells, remain);
      if (pay <= 0) return;
      state.bells -= pay;
      state.loanPaid += pay;
      sound.coin();
      if (state.loanPaid >= cur.loan) {
        state.houseLevel++;
        state.loanPaid = 0;
        sound.catchFanfare(true);
        showToast('🏠', `小屋升级为「${HOUSE_STAGES[state.houseLevel].name}」！`, '快看看岛上焕然一新的房子吧！');
      } else {
        showToast('💰', `已偿还 ${pay} 铃钱房贷`, `距离升级还差 ${cur.loan - state.loanPaid} 铃钱`);
      }
      saveGame();
      renderPanel();
    }

    const btnPart = document.getElementById('btnPayPart');
    const btnAll = document.getElementById('btnPayAll');
    if (btnPart) btnPart.addEventListener('click', () => payLoan(300));
    if (btnAll) btnAll.addEventListener('click', () => payLoan(remain));
  }

  // ==================== CONTROLS & CLOCK ====================
  nookTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.nook-tab');
    if (!btn) return;
    switchTab(btn.dataset.tab);
  });

  dlgClose.addEventListener('click', hideDialogue);

  function updateTimeButton() {
    const map = {
      day: { btn: '☀️ 白天', label: '晴朗午后' },
      sunset: { btn: '🌇 黄昏', label: '橘色晚霞' },
      night: { btn: '🌙 夜晚', label: '星夜微风' },
    };
    const info = map[state.timeOfDay] || map.day;
    btnTimeToggle.textContent = info.btn;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    islandClock.textContent = `${info.label} · ${hh}:${mm}`;
  }

  btnTimeToggle.addEventListener('click', () => {
    const order = ['day', 'sunset', 'night'];
    state.timeOfDay = order[(order.indexOf(state.timeOfDay) + 1) % order.length];
    updateTimeButton();
    saveGame();
  });

  btnSound.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    btnSound.textContent = sound.enabled ? '🔊 音效开' : '🔇 静音';
    if (sound.enabled) sound.pickup();
  });

  function toggleBossMode() {
    state.bossMode = !state.bossMode;
    bossScreen.classList.toggle('hidden', !state.bossMode);
    document.title = state.bossMode ? 'Q4 重点项目推进备忘录' : '摸鱼森友会 · 无人岛日记';
  }

  btnBoss.addEventListener('click', toggleBossMode);
  btnBossResume.addEventListener('click', toggleBossMode);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      toggleBossMode();
      return;
    }
    if (state.bossMode) return;
    if (document.activeElement && document.activeElement.isContentEditable) return;

    const k = e.key.toLowerCase();
    keys[k] = true;

    if (e.key === ' ') {
      e.preventDefault();
      triggerSpaceAction();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  // ==================== BOOTSTRAP ====================
  loadGame();
  // Pick a fun daily hot item based on date
  const hotPool = Object.keys(CREATURES);
  const daySeed = new Date().getDate() + new Date().getMonth() * 31;
  state.hotItemId = hotPool[daySeed % hotPool.length];

  // Initial island life
  for (let i = 0; i < 4; i++) spawnFish();
  for (let i = 0; i < 3; i++) spawnBug();
  for (let i = 0; i < 3; i++) spawnBeachItem();

  updateTimeButton();
  setInterval(updateTimeButton, 30000);
  renderPanel();

  let lastTs = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render(ts);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
