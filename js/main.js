/* ============================================================================
 * js/main.js (V7) — Open-Air Norwegian Salangen Snowy Town, 10m Christmas Tree,
 *                   Choreographed 4-Act Santa Moon-to-Tree Gift Delivery &
 *                   5-Layer 3D Voyage (feat. Individual Botanical Sanctuary!)
 * 2026 Merry Christmas Edition
 * ============================================================================ */
(() => {
  'use strict';

  /* =========================================================================
   * 1. ACTIVE RECIPIENT PROFILE (5 BESPOKE RECIPIENTS) & THEMES
   * ========================================================================= */
  let activeProfile = window.getActiveProfile();

  const THEMES = {
    aurora: {
      name: '萨兰极光',
      sky: ['#030816', '#0a1830', '#122844', '#183552'],
      aurora: [[32, 224, 162], [86, 174, 255], [242, 134, 186], [255, 210, 128]],
      pineDeep: '#061d14', pineMid: '#124831', pineLight: '#247451', pineFrost: '#d8eefc',
      baubles: ['ruby', 'gold', 'emerald', 'pearl', 'rosegold', 'ruby'],
      garland: '#f7d484', ribbon2: '#d42c44', glowTint: 'rgba(255, 208, 124, 0.25)',
      mountainFar: '#0c1c34', mountainMid: '#091528', mountainNear: '#060f1e',
      snowLit: '#6b87ad', snowMid: '#3d587c', snowDeep: '#1d324f',
      stardustTarget: 0, heavyFlocked: false
    },
    snowladen: {
      name: '厚雪萨兰',
      sky: ['#040b1a', '#0d1f3a', '#173458', '#204268'],
      aurora: [[124, 228, 255], [216, 246, 255], [246, 172, 206], [255, 232, 178]],
      pineDeep: '#0d2628', pineMid: '#1c4a47', pineLight: '#356f68', pineFrost: '#ffffff',
      baubles: ['ruby', 'gold', 'ice', 'pearl', 'ruby', 'gold'],
      garland: '#ffe4a2', ribbon2: '#dc344b', glowTint: 'rgba(225, 242, 255, 0.28)',
      mountainFar: '#10243e', mountainMid: '#0c1a30', mountainNear: '#081324',
      snowLit: '#819ec2', snowMid: '#4e6c92', snowDeep: '#243c5c',
      stardustTarget: 0, heavyFlocked: true
    },
    crystal: {
      name: '冰雪琉璃',
      sky: ['#040a1c', '#0c1d3a', '#163256', '#22466e'],
      aurora: [[112, 222, 255], [168, 236, 255], [146, 158, 255], [238, 250, 255]],
      pineDeep: '#0d2338', pineMid: '#1e4868', pineLight: '#3e7aa2', pineFrost: '#f0faff',
      baubles: ['ice', 'sapphire', 'pearl', 'gold', 'ice', 'pearl'],
      garland: '#dcf4ff', ribbon2: '#7ccaff', glowTint: 'rgba(150, 224, 255, 0.26)',
      mountainFar: '#122844', mountainMid: '#0c1c32', mountainNear: '#071324',
      snowLit: '#799bc2', snowMid: '#456791', snowDeep: '#1f3859',
      stardustTarget: 0, heavyFlocked: true
    },
    velvet: {
      name: '繁花暮紫',
      sky: ['#0f0718', '#20102d', '#31173b', '#3e1f42'],
      aurora: [[250, 132, 172], [255, 198, 152], [184, 112, 232], [255, 226, 194]],
      pineDeep: '#0c2122', pineMid: '#1b4040', pineLight: '#306460', pineFrost: '#f9dbe4',
      baubles: ['rosegold', 'pearl', 'ruby', 'gold', 'plum', 'rosegold'],
      garland: '#f8c4a6', ribbon2: '#ec82a6', glowTint: 'rgba(255, 174, 184, 0.27)',
      mountainFar: '#1e122c', mountainMid: '#160c20', mountainNear: '#0e0716',
      snowLit: '#7a688c', snowMid: '#4c3c60', snowDeep: '#281d38',
      stardustTarget: 0, heavyFlocked: false
    },
    stardust: {
      name: '星尘幻境',
      sky: ['#020510', '#081026', '#0d1b3a', '#132548'],
      aurora: [[88, 236, 224], [255, 214, 122], [244, 134, 196], [150, 122, 255]],
      pineDeep: '#081a2a', pineMid: '#153e58', pineLight: '#2d708c', pineFrost: '#fff4d4',
      baubles: ['gold', 'ice', 'pearl', 'rosegold', 'gold', 'sapphire'],
      garland: '#ffe498', ribbon2: '#72f2e4', glowTint: 'rgba(255, 222, 136, 0.28)',
      mountainFar: '#0b162c', mountainMid: '#081022', mountainNear: '#050a16',
      snowLit: '#637ea6', snowMid: '#374f74', snowDeep: '#182844',
      stardustTarget: 1, heavyFlocked: false
    }
  };

  let DEFAULT_WISHES = activeProfile.wishes;
  let BLESSING_TICKER = activeProfile.ticker;

  const GIFT_VISUALS = [
    { id: 0, angle: 0.42, dist: 1.12, w: 0.29, h: 0.25, d: 0.29, colorTop: '#dc354d', colorFront: '#b82238', colorSide: '#821426', ribbon: '#f6d482', effect: 'aurora' },
    { id: 1, angle: 1.54, dist: 1.14, w: 0.31, h: 0.22, d: 0.26, colorTop: '#1f7454', colorFront: '#16583f', colorSide: '#0e3c2b', ribbon: '#f8d688', effect: 'santa' },
    { id: 2, angle: 3.38, dist: 1.10, w: 0.26, h: 0.28, d: 0.26, colorTop: '#264b8c', colorFront: '#1c386c', colorSide: '#12264a', ribbon: '#fae2a2', effect: 'fireworks' },
    { id: 3, angle: 4.52, dist: 1.13, w: 0.30, h: 0.23, d: 0.28, colorTop: '#e6b85e', colorFront: '#c69438', colorSide: '#8e661e', ribbon: '#bc263c', effect: 'train' },
    { id: 4, angle: 5.56, dist: 1.11, w: 0.27, h: 0.24, d: 0.27, colorTop: '#f2e8d6', colorFront: '#d8c9b0', colorSide: '#ab997f', ribbon: '#cc2e45', effect: 'swirl' }
  ];
  let GIFT_CONFIGS = GIFT_VISUALS.map((v, i) => ({ ...v, ...activeProfile.gifts[i] }));

  // Monumental ~10-Meter Outdoor Town-Square Christmas Tree Proportions!
  // Streetlamps ~0.95 units (~2.6m), Town Chalets ~1.3 units (~3.8m), Main Tree = 3.72 units (~10m)!
  const MAIN_TREE_TOP = 3.72;
  const SNOW_TREE_OFFSET = { x: -1.32, z: 0.44, height: 1.42, maxR: 0.44 };
  const PLAZA_LAMP_LEFT = { x: -1.78, z: 0.88, height: 1.02 };
  const PLAZA_LAMP_RIGHT = { x: 1.76, z: 0.72, height: 1.02 };
  const BENCH_POS = { x: 1.56, z: 1.05 };
  const TRAIN_RADIUS = 1.48;

  const getStorageKey = () => 'celestial_noel_2026_v7_' + activeProfile.id;

  const appState = {
    theme: 'aurora',
    lightMode: 'breathe',
    ignited: false,
    ignitionProgress: 0,
    stardustMorph: 0,
    autoRotate: true,
    zenMode: false,
    decorMode: false,
    decorTool: 'bauble_ruby',
    wishCraft: 'lantern',
    recipient: activeProfile.name,
    sender: '',
    openedGifts: new Set(),
    wishes: [],
    userDecor: [],
    brushDots: [],
    auroraBoost: 0,
    swirlEnergy: 0,
    trainBoost: 0,
    starBurst: 0,
    musicBeat: 0,
    musicNotePhase: 0,
    shakeEnabled: false,
    treeShakeActive: false,
    treeSwayX: 0, treeSwayVelX: 0,
    treeSwayZ: 0, treeSwayVelZ: 0,
    treeShakeHoldTick: 0,
    chimePostSpin: 0,
    holdCharge: 0, holdX: 0, holdY: 0,
    tickerIdx: 0
  };

  /* =========================================================================
   * 2. SUBSYSTEMS & OPEN-AIR WIDE-ANGLE CAMERA FRAMING
   * ========================================================================= */
  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d', { alpha: false });
  const audio = new window.HolidayAudioEngine();
  const sprites = new window.SpriteFactory(THEMES.aurora);
  const portals = new window.PortalSystem(sprites, activeProfile);
  const fwEngine = new window.FireworksEngine(sprites, audio);

  audio.onBeatCallback = (b) => { appState.musicBeat = Math.max(appState.musicBeat, b); appState.musicNotePhase += 0.65; };

  portals.onZoneChange = (zone) => {
    syncPortalUI();
    audio.playChime(zone.index * 2);
    if (zone.id === 'flowers') {
      showToast('已步入「繁花 · 独立花朵花园」· 点任意一朵进入高清特写，再点一下优雅绽放！');
    } else if (zone.id === 'paris') {
      showToast('已抵达巴黎山坡远眺点 · 满天星烟花正于埃菲尔铁塔夜空华丽绽放！');
    } else {
      showToast(`已穿越至第 0${zone.index + 1} 层 3D 世界 ·「${zone.title}」`);
    }
  };
  portals.onFlowerFocusChange = () => syncFlowerBarUI();

  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

  const cam = {
    rotY: 0.42, velY: 0,
    rotX: 0.11, targetRotX: 0.11, // Subtle upward-heroic outdoor perspective so 10m tree feels grand & tall!
    zoom: 1.0, targetZoom: 1.0,
    centerY: 1.72,
    fovScale: 820,
    camDist: 6.8,
    screenCX: W * 0.5,
    screenCY: H * 0.48
  };

  function updateLayout() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';

    // Expansive outdoor square framing: 10m Christmas tree rises proudly in center while Salangen snowy town breathes widely on left & right!
    const isPortrait = H > W * 1.05;
    const unitByH = (H * (isPortrait ? 0.62 : 0.67)) / 4.35;
    const unitByW = (W * (isPortrait ? 0.86 : 0.56)) / 3.45;
    const pxPerUnit = Math.max(66, Math.min(unitByH, unitByW));
    cam.fovScale = pxPerUnit * cam.camDist;
    cam.screenCX = W * 0.5;
    cam.screenCY = H * (isPortrait ? 0.48 : 0.465);
  }

  // Towering 10-Meter Fraser Fir silhouette up to y = 3.72!
  function treeRadiusAt(y) {
    const t = Math.max(0, Math.min(1, (y - 0.28) / (MAIN_TREE_TOP - 0.28)));
    const baseCone = Math.pow(1 - t, 0.94) * 1.18;
    const tierWave = Math.pow(Math.abs(Math.sin(t * Math.PI * 9.5)), 0.72) * 0.125 * (1 - t * 0.62);
    return Math.max(0.03, baseCone + tierWave);
  }

  function snowTreeRadiusAt(y) {
    const t = Math.max(0, Math.min(1, (y - 0.12) / (SNOW_TREE_OFFSET.height - 0.12)));
    const base = Math.pow(1 - t, 0.92) * SNOW_TREE_OFFSET.maxR;
    const tier = Math.pow(Math.abs(Math.sin(t * Math.PI * 5.4)), 0.75) * 0.058 * (1 - t * 0.55);
    return Math.max(0.02, base + tier);
  }

  function transformTreePoint(wx, wy, wz, sdx, sdy, sdz, heightFactor = 1) {
    const hRatio = Math.max(0, Math.min(1.25, wy / MAIN_TREE_TOP)) * heightFactor;
    const bend = Math.pow(hRatio, 1.48);
    let x = wx + appState.treeSwayX * bend;
    let y = wy;
    let z = wz + appState.treeSwayZ * bend;
    const sc = portals.scatterProgress;
    if (sc > 0.001) {
      const eased = sc * sc * (3 - 2 * sc);
      x += sdx * 4.7 * eased;
      y += sdy * 2.0 * eased;
      z += sdz * 4.7 * eased;
    }
    return [x, y, z];
  }

  function project3D(wx, wy, wz) {
    const cosY = Math.cos(cam.rotY), sinY = Math.sin(cam.rotY);
    const cosX = Math.cos(cam.rotX), sinX = Math.sin(cam.rotX);
    const x1 = wx * cosY + wz * sinY;
    const z1 = -wx * sinY + wz * cosY;
    const y0 = wy - cam.centerY;
    const y2 = y0 * cosX - z1 * sinX;
    const z2 = y0 * sinX + z1 * cosX;
    const dist = cam.camDist / cam.zoom;
    const denom = Math.max(0.85, dist - z2);
    const persp = cam.fovScale / denom;
    return { sx: cam.screenCX + x1 * persp, sy: cam.screenCY - y2 * persp, z: z2, p: persp };
  }

  function screenToTreeSurface(px, py) {
    const dist = cam.camDist / cam.zoom;
    const approxP = cam.fovScale / dist;
    let wy = cam.centerY + (cam.screenCY - py) / approxP;
    if (wy < 0.28 || wy > MAIN_TREE_TOP) return null;
    let x1 = 0, z1 = 0, r = 0;
    for (let i = 0; i < 3; i++) {
      r = treeRadiusAt(wy);
      const approxZ2 = (wy - cam.centerY) * Math.sin(cam.rotX) + z1 * Math.cos(cam.rotX);
      const persp = cam.fovScale / Math.max(0.85, dist - approxZ2);
      x1 = (px - cam.screenCX) / persp;
      if (Math.abs(x1) > r * 1.12) return null;
      const clampedX = Math.max(-r * 0.96, Math.min(r * 0.96, x1));
      z1 = Math.sqrt(Math.max(0.005, r * r - clampedX * clampedX));
      const y2 = (cam.screenCY - py) / persp;
      wy = cam.centerY + (y2 + z1 * Math.sin(cam.rotX)) / Math.cos(cam.rotX);
      if (wy < 0.25 || wy > MAIN_TREE_TOP + 0.05) return null;
    }
    const cosY = Math.cos(cam.rotY), sinY = Math.sin(cam.rotY);
    return { wx: x1 * cosY - z1 * sinY, wy, wz: x1 * sinY + z1 * cosY };
  }

  function getMoonScreenPos() {
    const parallaxX = Math.sin(cam.rotY) * 14;
    const mx = W * (W > H ? 0.145 : 0.18) - parallaxX * 0.32;
    const my = H * (W > H ? 0.18 : 0.165);
    const mr = Math.min(W, H) * (W > H ? 0.041 : 0.046);
    return { x: mx, y: my, r: mr };
  }

  /* =========================================================================
   * 3. SALANGEN NORWEGIAN SNOWY TOWN + 10M TREE + 4-ACT SANTA CEREMONY DATA
   * ========================================================================= */
  const isMobileScreen = Math.min(window.innerWidth, window.innerHeight) < 600;
  const FROND_COUNT = isMobileScreen ? 1120 : 1540;

  const skyStars = [];
  const salangenHouses = [];
  const townChimneySmoke = [];
  const townSnowPines = [];
  const pineFronds = [];
  const snowTreeFronds = [];
  const snowCushions = [];
  const icicleNodes = [];
  const fairyLights = [];
  const garlandPoints = [];
  const velvetRibbonPts = [];
  const ornaments = [];
  const christmasBells = [];
  const treeFragments = [];
  const stardustRibbon = [];
  const snowParticles = [];
  const fallingSnowClumps = [];
  const bellWaves = [];
  const musicNotes = [];
  const fireflies = [];
  const sparkles = [];
  const fireworks = [];
  const shootingStars = [];
  const wishComets = [];
  const trainSmoke = [];
  const ripples = [];

  // 5 Gifts with 3D Spinning Drop Animation Physics!
  const gifts = GIFT_CONFIGS.map(g => ({
    ...g,
    targetWx: Math.cos(g.angle) * g.dist,
    targetWz: Math.sin(g.angle) * g.dist,
    wx: Math.cos(g.angle) * g.dist,
    wy: 0.02,
    wz: Math.sin(g.angle) * g.dist,
    dropState: 'waiting', // 'waiting' (in Santa's sleigh!) | 'falling' | 'landed'
    dropTimer: 0,
    dropDur: 1.15,
    startWx: 0, startWy: 2.2, startWz: 0,
    spinAngle: g.angle + 0.55,
    tilt: 0,
    bounce: 0,
    openAnim: 0
  }));

  // Choreographed 4-Act Santa Moon -> Salangen Town -> 10m Tree Orbit & Gift Drops -> "Merry Christmas!" Farewell!
  const santaCeremony = {
    active: false,
    elapsed: 0,
    duration: 16.4,
    phase: 'idle', // 'moon' | 'town' | 'orbit' | 'farewell'
    // Screen-space pose for Acts 1 & 2 (wide sky & town loop)
    sx: 0, sy: 0, scale: 0.5, dir: 1, bank: 0, alpha: 1,
    // World-space 3D pose for Acts 3 & 4 (true 3D depth-sorted orbit around 10m tree!)
    in3D: false,
    wx: 0, wy: 2.4, wz: 0,
    trail: [], // golden comet sparkles behind Santa
    droppedMask: [false, false, false, false, false],
    spokeGreeting: false,
    greetingAlpha: 0,
    greetingTimer: 0,
    greetingAnchorX: 0,
    greetingAnchorY: 0,
    bellTick: 0
  };

  let interactiveHits = [];

  function initWorldData() {
    for (let i = 0; i < 230; i++) {
      skyStars.push({
        x: Math.random(), y: Math.random() * 0.56,
        r: 0.55 + Math.pow(Math.random(), 2.3) * 1.9,
        phase: Math.random() * Math.PI * 2, speed: 0.8 + Math.random() * 2.2,
        tint: Math.random() < 0.25 ? '#ffe9be' : (Math.random() < 0.28 ? '#ffc6dc' : '#ffffff')
      });
    }

    // Authentic Salangen (Troms, Norway) Snowy Coastal Wooden Village Chalets framing left & right of open town square!
    // Multi-row depth: far fjord-edge cottages + mid-ground Nordic red/ochre/blue/white wooden town houses!
    const houseSpecs = [
      // Left side of Salangen Town Square (far -> near)
      { nx: 0.035, row: 0, w: 48, h: 30, roofH: 22, wall: '#7c222a', trim: '#f2f5f9', wins: 2, chimney: true },
      { nx: 0.115, row: 0, w: 56, h: 34, roofH: 25, wall: '#a8742c', trim: '#f4f6fa', wins: 3, chimney: true },
      { nx: 0.195, row: 0, w: 46, h: 28, roofH: 20, wall: '#28405a', trim: '#eef4fa', wins: 2, chimney: false },
      { nx: 0.265, row: 0, w: 40, h: 25, roofH: 18, wall: '#8f2932', trim: '#f0f5fa', wins: 2, chimney: true },
      { nx: 0.065, row: 1, w: 74, h: 48, roofH: 34, wall: '#942832', trim: '#ffffff', wins: 3, chimney: true },
      { nx: 0.168, row: 1, w: 66, h: 42, roofH: 30, wall: '#c7d2de', trim: '#ffffff', wins: 2, chimney: true },
      { nx: 0.258, row: 1, w: 58, h: 38, roofH: 26, wall: '#b07b32', trim: '#fffaf0', wins: 2, chimney: false },

      // Right side of Salangen Town Square (far -> near)
      { nx: 0.725, row: 0, w: 42, h: 26, roofH: 19, wall: '#2a4562', trim: '#eef5fc', wins: 2, chimney: false },
      { nx: 0.798, row: 0, w: 52, h: 32, roofH: 23, wall: '#8c2630', trim: '#f5f8fc', wins: 2, chimney: true },
      { nx: 0.882, row: 0, w: 58, h: 35, roofH: 26, wall: '#b37d30', trim: '#fffaf2', wins: 3, chimney: true },
      { nx: 0.958, row: 0, w: 48, h: 30, roofH: 21, wall: '#88242e', trim: '#f2f6fa', wins: 2, chimney: false },
      { nx: 0.742, row: 1, w: 60, h: 39, roofH: 28, wall: '#8e2731', trim: '#ffffff', wins: 2, chimney: true },
      { nx: 0.835, row: 1, w: 72, h: 46, roofH: 33, wall: '#2c4864', trim: '#ffffff', wins: 3, chimney: true },
      { nx: 0.935, row: 1, w: 68, h: 44, roofH: 31, wall: '#9e2b36', trim: '#ffffff', wins: 2, chimney: true }
    ];
    houseSpecs.forEach((h, idx) => {
      salangenHouses.push({ ...h, phase: idx * 1.13 + Math.random() });
    });

    // Snow-laden Nordic spruce silhouettes lining the fjord shoreline & behind village houses
    const pineSpots = [
      [0.015, 0, 56], [0.082, 0, 48], [0.155, 0, 44], [0.232, 0, 42], [0.305, 0, 38], [0.348, 0, 32],
      [0.652, 0, 32], [0.692, 0, 38], [0.765, 0, 44], [0.845, 0, 48], [0.920, 0, 52], [0.985, 0, 58],
      [0.012, 1, 86], [0.125, 1, 68], [0.312, 1, 56], [0.688, 1, 56], [0.888, 1, 70], [0.988, 1, 88]
    ];
    pineSpots.forEach(([nx, row, h]) => townSnowPines.push({ nx, row, h }));

    const goldenAngle = 2.399963229728653;

    // 1. Towering 10-Meter Main Outdoor Christmas Tree Pine Fronds (up to y = 3.72!)
    for (let i = 0; i < FROND_COUNT; i++) {
      const u = i / FROND_COUNT;
      const t = 1 - Math.pow(1 - u, 0.72);
      const wy = 0.30 + t * (MAIN_TREE_TOP - 0.32);
      const maxR = treeRadiusAt(wy);
      const isInner = (i % 4 === 0);
      const rad = maxR * (isInner ? (0.34 + Math.random() * 0.42) : (0.76 + Math.random() * 0.27));
      const ang = i * goldenAngle + (Math.random() - 0.5) * 0.18;
      pineFronds.push({
        wx: Math.cos(ang) * rad, wy: wy + (Math.random() - 0.5) * 0.05, wz: Math.sin(ang) * rad,
        t, spriteIdx: isInner ? (i % 2) : (2 + (i % 4)),
        scale: (0.25 + (1 - t) * 0.175) * (0.85 + Math.random() * 0.34),
        rot: (Math.random() - 0.5) * 0.65, phase: Math.random() * Math.PI * 2,
        sdx: Math.cos(ang) * (0.75 + Math.random() * 0.65), sdy: (t - 0.45) * 1.2, sdz: Math.sin(ang) * (0.75 + Math.random() * 0.65)
      });
    }

    // 2. Companion Heavily Snow-Laden Spruce Tree standing right in the snowy plaza!
    const stCount = isMobileScreen ? 160 : 220;
    for (let i = 0; i < stCount; i++) {
      const u = i / stCount;
      const t = 1 - Math.pow(1 - u, 0.78);
      const wy = 0.14 + t * (SNOW_TREE_OFFSET.height - 0.14);
      const maxR = snowTreeRadiusAt(wy);
      const rad = maxR * (0.45 + Math.random() * 0.58);
      const ang = i * goldenAngle + 0.7;
      snowTreeFronds.push({
        wx: SNOW_TREE_OFFSET.x + Math.cos(ang) * rad, wy, wz: SNOW_TREE_OFFSET.z + Math.sin(ang) * rad,
        t, spriteIdx: i % 6, scale: (0.145 + (1 - t) * 0.098) * (0.88 + Math.random() * 0.28),
        rot: (Math.random() - 0.5) * 0.5, phase: Math.random() * Math.PI * 2,
        sdx: Math.cos(ang) - 0.9, sdy: (t - 0.3) * 0.9, sdz: Math.sin(ang) + 0.55
      });
    }

    // 3. 116 HARMONIOUS SEPARATED CHRISTMAS TREE FRAGMENTS (66 Luminous Glass Orbs + 32 Pine/Snow Sprigs + 18 Jewel Baubles!)
    //    Cohesive, round, crystal-clear constellation when Right-Clicking to shatter!
    for (let i = 0; i < 66; i++) {
      const ang = (i / 66) * Math.PI * 2 + (i % 5) * 0.21;
      const tier = ((i * 7) % 11) / 10;
      const startY = 0.35 + tier * 3.15;
      const startR = treeRadiusAt(startY) * (0.65 + (i % 3) * 0.14);
      const outR = 1.95 + (i % 4) * 0.56 + Math.random() * 0.42;
      const outY = -0.15 + tier * 3.95 + (Math.random() - 0.5) * 0.42;
      treeFragments.push({
        fragKind: 'orb',
        startX: Math.cos(ang) * startR, startY, startZ: Math.sin(ang) * startR,
        endX: Math.cos(ang) * outR, endY: outY, endZ: Math.sin(ang) * outR * 0.88,
        orbIdx: i % 6,
        scale: 0.078 + (i % 5) * 0.024, // Graduated jewel micro-spheres!
        orbitSpd: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 4) * 0.05),
        rotSpeed: 0, phase: Math.random() * Math.PI * 2
      });
    }
    for (let i = 0; i < 32; i++) {
      const ang = (i / 32) * Math.PI * 2 + (i % 3) * 0.14;
      const tier = (i % 5) / 4;
      const startY = 0.45 + tier * 2.95;
      const startR = treeRadiusAt(startY) * 0.95;
      const outR = 2.68 + (i % 3) * 0.55 + Math.random() * 0.32;
      const outY = -0.05 + tier * 3.65 + (Math.random() - 0.5) * 0.4;
      treeFragments.push({
        fragKind: 'bough',
        startX: Math.cos(ang) * startR, startY, startZ: Math.sin(ang) * startR,
        endX: Math.cos(ang) * outR, endY: outY, endZ: Math.sin(ang) * outR * 0.86,
        pineIdx: 2 + (i % 4),
        ornKind: i % 3 === 0 ? 'bell' : (i % 3 === 1 ? 'bauble' : 'snowflake'),
        baubleColor: ['ruby', 'gold', 'emerald', 'ice'][i % 4],
        hasSnow: i % 2 === 0,
        scale: 0.24 + (i % 3) * 0.045,
        orbitSpd: 0.08,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.09),
        phase: Math.random() * Math.PI * 2
      });
    }
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2 + 0.18;
      const tier = (i % 6) / 5;
      const startY = 0.48 + tier * 2.85;
      const startR = treeRadiusAt(startY) * 1.02;
      const outR = 2.28 + (i % 3) * 0.48;
      const outY = 0.15 + tier * 3.55;
      treeFragments.push({
        fragKind: 'jewel',
        startX: Math.cos(ang) * startR, startY, startZ: Math.sin(ang) * startR,
        endX: Math.cos(ang) * outR, endY: outY, endZ: Math.sin(ang) * outR * 0.88,
        jewelType: i % 3 === 0 ? 'crystal' : (i % 3 === 1 ? 'snowflake' : 'bauble'),
        baubleColor: ['gold', 'pearl', 'ice', 'ruby'][i % 4],
        scale: 0.145 + (i % 3) * 0.025,
        orbitSpd: -0.10,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.22,
        phase: Math.random() * Math.PI * 2
      });
    }

    // 4. Interactive Plush 3D Snow Cushions (230 on 10m Main Tree + 72 on Companion Snow Tree!)
    const cushionCountMain = isMobileScreen ? 165 : 230;
    for (let i = 0; i < cushionCountMain; i++) {
      const t = 0.04 + (i / cushionCountMain) * 0.89;
      const wy = 0.34 + t * (MAIN_TREE_TOP - 0.44);
      const r = treeRadiusAt(wy) * (0.86 + Math.random() * 0.18);
      const ang = i * goldenAngle * 1.15 + 0.3;
      snowCushions.push({
        tree: 'main', wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r,
        variant: i % 4, scale: (0.18 + (1 - t) * 0.11) * (0.85 + Math.random() * 0.3), amount: 1.0,
        sdx: Math.cos(ang) * 1.1, sdy: (t - 0.4) * 1.1, sdz: Math.sin(ang) * 1.1
      });
    }
    for (let i = 0; i < 72; i++) {
      const t = 0.04 + (i / 72) * 0.88;
      const wy = 0.18 + t * (SNOW_TREE_OFFSET.height - 0.20);
      const r = snowTreeRadiusAt(wy) * (0.82 + Math.random() * 0.22);
      const ang = i * goldenAngle + 0.2;
      snowCushions.push({
        tree: 'snow', wx: SNOW_TREE_OFFSET.x + Math.cos(ang) * r, wy, wz: SNOW_TREE_OFFSET.z + Math.sin(ang) * r,
        variant: i % 4, scale: (0.13 + (1 - t) * 0.068), amount: 1.0,
        sdx: Math.cos(ang) - 0.9, sdy: (t - 0.2) * 0.8, sdz: Math.sin(ang) + 0.55
      });
    }

    // 5. Glistening Crystal Icicles (58 across towering tiers)
    for (let i = 0; i < 58; i++) {
      const t = 0.05 + (i / 58) * 0.82;
      const wy = 0.34 + t * (MAIN_TREE_TOP - 0.50);
      const r = treeRadiusAt(wy) * 1.03;
      const ang = i * goldenAngle * 1.37;
      icicleNodes.push({ wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r, variant: i % 3, scale: 0.09 + (1 - t) * 0.048, sdx: Math.cos(ang) * 1.2, sdy: t - 0.5, sdz: Math.sin(ang) * 1.2 });
    }

    // 6. Double Helical Garland: Golden Star-Strand + Crimson-Gold Velvet Ribbon
    const turns = 8.0;
    for (let i = 0; i <= 270; i++) {
      const t = i / 270;
      const wy = 0.34 + t * (MAIN_TREE_TOP - 0.44);
      const r = treeRadiusAt(wy) * 1.03;
      const ang = t * Math.PI * 2 * turns;
      garlandPoints.push({ wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r, t, sdx: Math.cos(ang) * 1.15, sdy: t - 0.5, sdz: Math.sin(ang) * 1.15 });
      const ang2 = ang + Math.PI;
      velvetRibbonPts.push({ wx: Math.cos(ang2) * (r * 1.01), wy, wz: Math.sin(ang2) * (r * 1.01), t, sdx: Math.cos(ang2) * 1.15, sdy: t - 0.5, sdz: Math.sin(ang2) * 1.15 });
    }

    // 7. 250 Twinkling Fairy Lights + Companion Micro-Lights
    const lightCount = isMobileScreen ? 195 : 250;
    for (let i = 0; i < lightCount; i++) {
      const t = i / lightCount;
      const wy = 0.33 + t * (MAIN_TREE_TOP - 0.38);
      const onGarland = i % 3 !== 0;
      const ang = onGarland ? t * Math.PI * 2 * turns + (Math.random() - 0.5) * 0.12 : i * goldenAngle;
      const r = treeRadiusAt(wy) * (onGarland ? 1.045 : 0.88 + Math.random() * 0.16);
      fairyLights.push({
        tree: 'main', wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r, t,
        colorIdx: i % 5, phase: Math.random() * Math.PI * 2, speed: 1.6 + Math.random() * 2.2,
        size: 0.056 + Math.random() * 0.032, boost: 0,
        sdx: Math.cos(ang) * 1.3, sdy: (t - 0.5) * 1.2, sdz: Math.sin(ang) * 1.3
      });
    }
    for (let i = 0; i < 34; i++) {
      const t = i / 34;
      const wy = 0.20 + t * (SNOW_TREE_OFFSET.height - 0.22);
      const r = snowTreeRadiusAt(wy) * 1.04;
      const ang = t * Math.PI * 2 * 3.8;
      fairyLights.push({
        tree: 'snow', wx: SNOW_TREE_OFFSET.x + Math.cos(ang) * r, wy, wz: SNOW_TREE_OFFSET.z + Math.sin(ang) * r, t,
        colorIdx: i % 2, phase: Math.random() * Math.PI * 2, speed: 1.8 + Math.random() * 1.8, size: 0.045, boost: 0,
        sdx: Math.cos(ang) - 0.9, sdy: t - 0.25, sdz: Math.sin(ang) + 0.6
      });
    }

    // 8. Stardust Nebula Double-Helix
    const sdCount = isMobileScreen ? 250 : 350;
    for (let i = 0; i < sdCount; i++) {
      const t = i / sdCount;
      const wy = 0.26 + t * (MAIN_TREE_TOP - 0.22);
      const r = treeRadiusAt(wy) * (0.98 + (i % 2) * 0.14);
      stardustRibbon.push({ baseAng: t * Math.PI * 2 * 5.0 + (i % 2) * Math.PI, wy, r, t, arm: i % 2, size: 0.03 + Math.random() * 0.045, phase: Math.random() * Math.PI * 2 });
    }

    // 9. Rich Handcrafted Ornaments (86 on 10m Main Tree + 12 on Companion Snow Tree)
    const ornCount = 86;
    const specialTypes = ['snowflake', 'bow', 'candy', 'pinecone', 'holly', 'crystal', 'lantern'];
    for (let i = 0; i < ornCount; i++) {
      const t = 0.04 + (i / ornCount) * 0.88;
      const wy = 0.34 + t * (MAIN_TREE_TOP - 0.45);
      const ang = i * goldenAngle * 1.7 + 0.5;
      const r = treeRadiusAt(wy) * 1.035;
      const isSpecial = i % 3 === 0;
      ornaments.push({
        tree: 'main', wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r,
        kind: isSpecial ? specialTypes[(i / 3) % specialTypes.length | 0] : 'bauble',
        baubleSlot: i % 6, scale: (isSpecial ? 0.142 : 0.138) * (1.08 - t * 0.22),
        phase: Math.random() * Math.PI * 2, swing: 0, swingVel: 0, glow: 0, noteIdx: i % 11,
        sdx: Math.cos(ang) * 1.25, sdy: (t - 0.5) * 1.2, sdz: Math.sin(ang) * 1.25
      });
    }
    for (let i = 0; i < 12; i++) {
      const t = 0.14 + (i / 12) * 0.72;
      const wy = 0.18 + t * (SNOW_TREE_OFFSET.height - 0.22);
      const ang = i * goldenAngle * 1.4;
      const r = snowTreeRadiusAt(wy) * 1.05;
      ornaments.push({
        tree: 'snow', wx: SNOW_TREE_OFFSET.x + Math.cos(ang) * r, wy, wz: SNOW_TREE_OFFSET.z + Math.sin(ang) * r,
        kind: i % 4 === 0 ? 'holly' : 'bauble', baubleSlot: i % 2 === 0 ? 0 : 1,
        scale: 0.09, phase: Math.random() * Math.PI * 2, swing: 0, swingVel: 0, glow: 0, noteIdx: i % 11,
        sdx: Math.cos(ang) - 0.9, sdy: t - 0.3, sdz: Math.sin(ang) + 0.6
      });
    }

    // 10. 20 Clickable Antique-Brass Christmas Bells
    for (let i = 0; i < 17; i++) {
      const t = 0.08 + (i / 17) * 0.82;
      const wy = 0.38 + t * (MAIN_TREE_TOP - 0.54);
      const ang = i * goldenAngle * 2.1 + 0.18;
      const r = treeRadiusAt(wy) * 1.065;
      christmasBells.push({
        tree: 'main', wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r,
        scale: 0.18 * (1.06 - t * 0.18), phase: Math.random() * Math.PI * 2,
        swing: 0, swingVel: 0, glow: 0, pitchIdx: i % 7,
        sdx: Math.cos(ang) * 1.3, sdy: (t - 0.45) * 1.1, sdz: Math.sin(ang) * 1.3
      });
    }
    for (let i = 0; i < 3; i++) {
      const t = 0.25 + i * 0.26;
      const wy = 0.22 + t * (SNOW_TREE_OFFSET.height - 0.28);
      const ang = i * 2.1 + 0.5;
      const r = snowTreeRadiusAt(wy) * 1.08;
      christmasBells.push({
        tree: 'snow', wx: SNOW_TREE_OFFSET.x + Math.cos(ang) * r, wy, wz: SNOW_TREE_OFFSET.z + Math.sin(ang) * r,
        scale: 0.122, phase: Math.random() * Math.PI * 2, swing: 0, swingVel: 0, glow: 0, pitchIdx: (i + 4) % 7,
        sdx: Math.cos(ang) - 0.9, sdy: t - 0.3, sdz: Math.sin(ang) + 0.6
      });
    }

    // 11. 3-Layer Outdoor Norwegian Snowfall & Romantic Golden Fireflies
    const snowCount = isMobileScreen ? 150 : 225;
    for (let i = 0; i < snowCount; i++) {
      const layer = i < snowCount * 0.52 ? 0 : (i < snowCount * 0.86 ? 1 : 2);
      snowParticles.push({
        x: Math.random() * W, y: Math.random() * H, layer,
        r: layer === 0 ? 1 + Math.random() * 1.4 : (layer === 1 ? 4 + Math.random() * 4.5 : 12 + Math.random() * 14),
        vy: layer === 0 ? 20 + Math.random() * 20 : (layer === 1 ? 34 + Math.random() * 24 : 46 + Math.random() * 26),
        vx: (Math.random() - 0.5) * 20, phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 1.4, variant: i % 3
      });
    }
    for (let i = 0; i < 42; i++) {
      fireflies.push({
        ang: Math.random() * Math.PI * 2, y: Math.random() * 3.9,
        r: 0.78 + Math.random() * 1.65, speed: 0.14 + Math.random() * 0.25,
        vy: 0.08 + Math.random() * 0.14, phase: Math.random() * Math.PI * 2, size: 1.6 + Math.random() * 2.2
      });
    }
  }

  /* =========================================================================
   * 4. CHOREOGRAPHED 4-ACT SANTA CEREMONY + TREE INTERACTION EFFECTS
   * ========================================================================= */
  function spawnSparkles(wx, wy, wz, count = 24, color = '#ffe599') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, el = (Math.random() - 0.35) * Math.PI, sp = 0.35 + Math.random() * 1.15;
      sparkles.push({ wx, wy, wz, vx: Math.cos(a) * Math.cos(el) * sp, vy: Math.sin(el) * sp + 0.35, vz: Math.sin(a) * Math.cos(el) * sp, life: 1.0, decay: 0.72 + Math.random() * 0.68, size: 2.2 + Math.random() * 3.2, color });
    }
  }

  function startSantaDeliveryCeremony(isReplay = false) {
    if (portals.mode !== 'tree') {
      portals.exitPortal(false);
      syncPortalUI();
    }
    santaCeremony.active = true;
    santaCeremony.elapsed = 0;
    santaCeremony.phase = 'moon';
    santaCeremony.in3D = false;
    santaCeremony.trail = [];
    santaCeremony.droppedMask = [false, false, false, false, false];
    santaCeremony.spokeGreeting = false;
    santaCeremony.greetingAlpha = 0;
    santaCeremony.greetingTimer = 0;
    santaCeremony.bellTick = 0;

    // Load all 5 gifts into Santa's sleigh so he drops them spinning one by one beside the 10m tree!
    gifts.forEach(g => {
      g.dropState = 'waiting';
      g.dropTimer = 0;
      g.bounce = 0;
      g.tilt = 0;
    });

    appState.auroraBoost = Math.max(appState.auroraBoost, 1.0);
    audio.playChristmasBell(5, 0.85);
    setTimeout(() => audio.playChristmasBell(2, 0.7), 180);
    showToast(isReplay
      ? '圣诞老人再次从弯月启程！即将绕萨兰小镇与圣诞树旋转洒下礼物 ✦'
      : `快看左侧弯月！圣诞老人正驾着雪橇绕萨兰雪镇飞来，为${activeProfile.shortName}派送礼物 ✦`);
  }

  function releaseGiftFromSanta(index) {
    const g = gifts[index];
    if (!g || g.dropState !== 'waiting') return;
    g.dropState = 'falling';
    g.dropTimer = 0;
    g.startWx = santaCeremony.wx;
    g.startWy = Math.max(0.85, santaCeremony.wy - 0.14);
    g.startWz = santaCeremony.wz;
    g.wx = g.startWx;
    g.wy = g.startWy;
    g.wz = g.startWz;
    g.spinAngle = g.angle;
    g.tilt = 0.25;
    audio.playGiftDrop();
    spawnSparkles(g.startWx, g.startWy, g.startWz, 20, '#ffe89e');
  }

  function ensureAllGiftsLanded() {
    gifts.forEach(g => {
      if (g.dropState !== 'landed') {
        g.dropState = 'landed';
        g.wx = g.targetWx; g.wy = 0.02; g.wz = g.targetWz;
        g.spinAngle = g.angle + 0.55; g.tilt = 0; g.bounce = 0;
      }
    });
  }

  function updateSantaCeremony(dt) {
    if (!santaCeremony.active) {
      if (santaCeremony.greetingTimer > 0) {
        santaCeremony.greetingTimer = Math.max(0, santaCeremony.greetingTimer - dt);
        santaCeremony.greetingAlpha = Math.min(1, santaCeremony.greetingTimer * 1.1);
      }
      return;
    }

    santaCeremony.elapsed += dt;
    const el = santaCeremony.elapsed;
    const moon = getMoonScreenPos();
    const horizonY = H * 0.61;

    // Gentle rhythmic sleigh-bell jingle while Santa flies across the town & tree
    santaCeremony.bellTick += dt;
    if (el < 12.2 && santaCeremony.bellTick > 1.35) {
      santaCeremony.bellTick = 0;
      audio.playChristmasBell(Math.floor(Math.random() * 6), 0.34);
    }

    if (el < 3.4) {
      // ACT 1: Burst Suddenly Out of the Distant Left Crescent Moon!
      santaCeremony.phase = 'moon';
      santaCeremony.in3D = false;
      const u = el / 3.4;
      const ease = 1 - Math.pow(1 - u, 2.2);
      const sx = moon.x + (W * 0.88 - moon.x) * ease;
      const sy = moon.y - Math.sin(u * Math.PI) * H * 0.075 + u * H * 0.14;
      santaCeremony.dir = 1;
      santaCeremony.bank = -0.08 + u * 0.16;
      santaCeremony.sx = sx;
      santaCeremony.sy = sy;
      santaCeremony.scale = (0.18 + ease * 0.62) * Math.max(0.62, Math.min(1.06, W / 1120));
      santaCeremony.alpha = Math.min(1, u * 4.2);

      // Moon-emergence sparkles
      if (Math.random() < dt * 28) {
        santaCeremony.trail.push({ x: sx - 28 * santaCeremony.scale, y: sy + 4, vx: -25 - Math.random() * 20, vy: 8 + Math.random() * 14, r: 5 + Math.random() * 9, life: 1.0, screen: true });
      }

    } else if (el < 6.8) {
      // ACT 2: Wide Graceful Loop Circling Around Snowy Salangen Town!
      santaCeremony.phase = 'town';
      santaCeremony.in3D = false;
      const u = (el - 3.4) / 3.4;
      if (u < 0.56) {
        // Swoop right-to-left over the distant fjord peaks & Norwegian town rooftops!
        const v = u / 0.56;
        const sx = W * 0.88 - (W * 0.78) * (v * v * (3 - 2 * v));
        const sy = H * 0.32 + Math.sin(v * Math.PI) * H * 0.15;
        santaCeremony.dir = -1;
        santaCeremony.bank = Math.cos(v * Math.PI) * 0.14;
        santaCeremony.sx = sx;
        santaCeremony.sy = sy;
        santaCeremony.scale = (0.64 - Math.sin(v * Math.PI) * 0.20) * Math.max(0.62, Math.min(1.06, W / 1120));
        santaCeremony.alpha = 1;
      } else {
        // Bank gracefully back inward on the left toward the towering 10m Christmas tree!
        const v = (u - 0.56) / 0.44;
        const ease = v * v * (3 - 2 * v);
        const startOrbitP = project3D(Math.cos(Math.PI) * 1.66, 2.75, Math.sin(Math.PI) * 1.66);
        const sx = W * 0.10 + (startOrbitP.sx - W * 0.10) * ease;
        const sy = (H * 0.32) + (startOrbitP.sy - H * 0.32) * ease + Math.sin(v * Math.PI) * 28;
        santaCeremony.dir = 1;
        santaCeremony.bank = -0.10 * (1 - v);
        santaCeremony.sx = sx;
        santaCeremony.sy = sy;
        santaCeremony.scale = (0.58 + ease * 0.28) * Math.max(0.62, Math.min(1.06, W / 1120));
        santaCeremony.alpha = 1;
      }
      if (Math.random() < dt * 26) {
        santaCeremony.trail.push({ x: santaCeremony.sx - santaCeremony.dir * 26 * santaCeremony.scale, y: santaCeremony.sy + 3, vx: -santaCeremony.dir * 22, vy: 14 + Math.random() * 14, r: 5 + Math.random() * 8, life: 1.0, screen: true });
      }

    } else if (el < 12.2) {
      // ACT 3: TRUE 3D ORBIT AROUND THE 10-METER CHRISTMAS TREE + 5 SPINNING FALLING GIFTS!
      santaCeremony.phase = 'orbit';
      santaCeremony.in3D = true;
      const u = (el - 6.8) / 5.4;
      const orbitAng = Math.PI - u * Math.PI * 2.55; // 1.28 full graceful loops around the 10m tree!
      const orbitR = 1.66 - Math.sin(u * Math.PI) * 0.16;
      const orbitY = 2.75 - u * 1.15 + Math.sin(u * Math.PI * 3) * 0.18;
      santaCeremony.wx = Math.cos(orbitAng) * orbitR;
      santaCeremony.wy = orbitY;
      santaCeremony.wz = Math.sin(orbitAng) * orbitR;
      santaCeremony.alpha = 1;

      // Compute exact 3D tangent direction on screen so Santa & Reindeer always fly nose-first!
      const nextAng = orbitAng - 0.10;
      const pCur = project3D(santaCeremony.wx, santaCeremony.wy, santaCeremony.wz);
      const pNext = project3D(Math.cos(nextAng) * orbitR, orbitY - 0.02, Math.sin(nextAng) * orbitR);
      santaCeremony.sx = pCur.sx;
      santaCeremony.sy = pCur.sy;
      santaCeremony.dir = (pNext.sx >= pCur.sx) ? 1 : -1;
      santaCeremony.bank = Math.max(-0.26, Math.min(0.26, Math.atan2(pNext.sy - pCur.sy, Math.abs(pNext.sx - pCur.sx) + 25) * 0.65));
      santaCeremony.scale = Math.max(0.42, (pCur.p / 155) * 0.72);

      // Release the 5 Wrapped Gifts ONE BY ONE in Spinning Rotation!
      const dropTimes = [7.35, 8.20, 9.05, 9.90, 10.75];
      for (let i = 0; i < 5; i++) {
        if (!santaCeremony.droppedMask[i] && el >= dropTimes[i]) {
          santaCeremony.droppedMask[i] = true;
          releaseGiftFromSanta(i);
        }
      }

      // Lush 3D golden comet stardust behind Santa's sleigh
      if (Math.random() < dt * 28) {
        sparkles.push({
          wx: santaCeremony.wx, wy: santaCeremony.wy - 0.04, wz: santaCeremony.wz,
          vx: (Math.random() - 0.5) * 0.25, vy: -0.15 - Math.random() * 0.15, vz: (Math.random() - 0.5) * 0.25,
          life: 0.95, decay: 0.9, size: 2.5 + Math.random() * 2.5, color: '#ffe59c'
        });
      }

    } else if (el < santaCeremony.duration) {
      // ACT 4: Hovering Farewell Beside Treetop -> Spoken "Merry Christmas!" -> Soar Into Starry Sky!
      santaCeremony.phase = 'farewell';
      santaCeremony.in3D = true;
      const u = (el - 12.2) / (santaCeremony.duration - 12.2);

      // Speak "Merry Christmas!" & illuminate golden sky calligraphy right as Santa pauses to bid farewell!
      if (!santaCeremony.spokeGreeting) {
        santaCeremony.spokeGreeting = true;
        audio.speakMerryChristmas();
        santaCeremony.greetingTimer = 5.4;
        appState.starBurst = 1.1;
        appState.auroraBoost = Math.max(appState.auroraBoost, 1.15);
        spawnFirework(0.22, 0.20);
        setTimeout(() => spawnFirework(0.78, 0.22), 340);
        if (portals.mode === 'tree') showToast(`圣诞老人留下礼物并对${activeProfile.shortName}说：“Merry Christmas!” ✦`);
      }

      if (u < 0.45) {
        // Gentle celebratory rise & hover near upper-right of the 10m Christmas tree!
        const v = u / 0.45;
        const ease = 1 - Math.pow(1 - v, 2.2);
        const startAng = Math.PI - 2.55 * Math.PI;
        const sx3 = Math.cos(startAng) * 1.66;
        const sz3 = Math.sin(startAng) * 1.66;
        const targetWx = Math.cos(-cam.rotY + 0.35) * 1.52;
        const targetWz = Math.sin(-cam.rotY + 0.35) * 1.52;
        santaCeremony.wx = sx3 + (targetWx - sx3) * ease;
        santaCeremony.wy = 1.60 + ease * 1.48 + Math.sin(time * 3.2) * 0.06;
        santaCeremony.wz = sz3 + (targetWz - sz3) * ease;
        santaCeremony.dir = -1; // Facing warmly toward the tree & viewer!
        santaCeremony.bank = -0.06;
        santaCeremony.alpha = 1;
      } else {
        // Graceful ascent upward & away into the starry Arctic aurora sky!
        const v = (u - 0.45) / 0.55;
        const ease = v * v;
        const baseWx = Math.cos(-cam.rotY + 0.35) * 1.52;
        const baseWz = Math.sin(-cam.rotY + 0.35) * 1.52;
        santaCeremony.wx = baseWx + Math.cos(-cam.rotY) * ease * 4.5;
        santaCeremony.wy = 3.08 + ease * 2.8;
        santaCeremony.wz = baseWz + Math.sin(-cam.rotY) * ease * 4.5;
        santaCeremony.dir = 1;
        santaCeremony.bank = -0.26;
        santaCeremony.alpha = Math.max(0, 1 - Math.pow(v, 1.8));
      }

      const pCur = project3D(santaCeremony.wx, santaCeremony.wy, santaCeremony.wz);
      santaCeremony.sx = pCur.sx;
      santaCeremony.sy = pCur.sy;
      santaCeremony.scale = Math.max(0.32, (pCur.p / 155) * 0.72);
      if (u < 0.45) {
        santaCeremony.greetingAnchorX = Math.max(W * 0.25, Math.min(W * 0.75, pCur.sx - 12));
        santaCeremony.greetingAnchorY = Math.max(H * 0.16, Math.min(horizonY - 90, pCur.sy - 68));
      }
      santaCeremony.greetingTimer = Math.max(0, santaCeremony.greetingTimer - dt);
      santaCeremony.greetingAlpha = Math.min(1, (el - 12.2) * 2.2) * Math.min(1, santaCeremony.greetingTimer * 0.9);

      if (Math.random() < dt * 24 && santaCeremony.alpha > 0.1) {
        sparkles.push({
          wx: santaCeremony.wx, wy: santaCeremony.wy - 0.05, wz: santaCeremony.wz,
          vx: (Math.random() - 0.5) * 0.3, vy: -0.18, vz: (Math.random() - 0.5) * 0.3,
          life: 0.95, decay: 0.85, size: 2.8, color: '#fff0bc'
        });
      }
    } else {
      santaCeremony.active = false;
      santaCeremony.in3D = false;
      santaCeremony.phase = 'idle';
      ensureAllGiftsLanded();
    }

    // Update screen-space sparkle trail
    for (let i = santaCeremony.trail.length - 1; i >= 0; i--) {
      const tr = santaCeremony.trail[i];
      tr.x += tr.vx * dt; tr.y += tr.vy * dt; tr.life -= dt * 1.25;
      if (tr.life <= 0) santaCeremony.trail.splice(i, 1);
    }
  }

  function updateFallingGifts(dt) {
    for (let i = 0; i < gifts.length; i++) {
      const g = gifts[i];
      g.openAnim += ((appState.openedGifts.has(g.id) ? 1 : 0) - g.openAnim) * Math.min(1, dt * 4.5);

      if (g.dropState === 'falling') {
        g.dropTimer += dt;
        const u = Math.min(1, g.dropTimer / g.dropDur);
        const easeHoriz = 1 - Math.pow(1 - u, 1.8);
        // Parabolic gravity fall with a cute gentle loft at release!
        const fallArc = (1 - u * u) * g.startWy + 0.02 + Math.sin(u * Math.PI) * 0.36;
        g.wx = g.startWx + (g.targetWx - g.startWx) * easeHoriz;
        g.wz = g.startWz + (g.targetWz - g.startWz) * easeHoriz;
        g.wy = Math.max(0.02, fallArc);
        // Dramatic spinning / rotating descent ("一个接一个旋转式掉落")!
        g.spinAngle += dt * (8.5 - u * 3.5);
        g.tilt = Math.sin(u * Math.PI * 2.5) * 0.34 * (1 - u * 0.5);

        // Sparkling golden ribbon spiral trail while falling!
        if (Math.random() < dt * 26) {
          sparkles.push({
            wx: g.wx, wy: g.wy + 0.12, wz: g.wz,
            vx: (Math.random() - 0.5) * 0.35, vy: 0.25 + Math.random() * 0.25, vz: (Math.random() - 0.5) * 0.35,
            life: 0.85, decay: 1.2, size: 2.2, color: '#ffe598'
          });
        }

        if (u >= 1) {
          g.dropState = 'landed';
          g.wx = g.targetWx; g.wy = 0.02; g.wz = g.targetWz;
          g.spinAngle = g.angle + 0.55;
          g.tilt = 0;
          g.bounce = 1.0;
          // Soft snowy landing puff + golden sparkles!
          spawnSparkles(g.targetWx, 0.12, g.targetWz, 22, '#fff0c2');
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            fallingSnowClumps.push({
              wx: g.targetWx + Math.cos(a) * 0.14, wy: 0.06, wz: g.targetWz + Math.sin(a) * 0.14,
              vx: Math.cos(a) * 0.42, vy: 0.38 + Math.random() * 0.2, vz: Math.sin(a) * 0.42,
              size: 0.032, isPowder: true, life: 0.75, rot: 0, vrot: 3
            });
          }
        }
      } else if (g.dropState === 'landed' && g.bounce > 0.005) {
        g.bounce = Math.max(0, g.bounce - dt * 2.6);
      }
    }
  }

  function shakeSnowFromBranches(centerWx, centerWy, centerWz, radius = 0.82, wholeTree = false) {
    let knocked = 0;
    for (let i = 0; i < snowCushions.length; i++) {
      const sc = snowCushions[i];
      if (sc.amount < 0.18) continue;
      const dist = wholeTree ? 0 : Math.hypot(sc.wx - centerWx, sc.wy - centerWy, sc.wz - centerWz);
      if (wholeTree ? (Math.random() < 0.16) : (dist < radius)) {
        const drop = wholeTree ? (0.35 + Math.random() * 0.45) : (0.55 + Math.random() * 0.45) * (1 - dist / (radius * 1.15));
        sc.amount = Math.max(0, sc.amount - drop);
        knocked++;
        const clumps = wholeTree ? 2 : 3;
        for (let k = 0; k < clumps; k++) {
          const outAng = Math.atan2(sc.wz, sc.wx) + (Math.random() - 0.5) * 1.2, outSpd = 0.14 + Math.random() * 0.34;
          fallingSnowClumps.push({
            wx: sc.wx + (Math.random() - 0.5) * 0.08, wy: sc.wy + (Math.random() - 0.5) * 0.05, wz: sc.wz + (Math.random() - 0.5) * 0.08,
            vx: Math.cos(outAng) * outSpd + appState.treeSwayVelX * 0.18, vy: -0.05 + Math.random() * 0.18, vz: Math.sin(outAng) * outSpd + appState.treeSwayVelZ * 0.18,
            size: k === 0 ? (0.048 + Math.random() * 0.04) : (0.022 + Math.random() * 0.025), isPowder: k > 0, life: 1.0, rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 5
          });
        }
      }
    }
    if (knocked === 0 && !wholeTree) {
      for (let k = 0; k < 14; k++) {
        fallingSnowClumps.push({ wx: centerWx + (Math.random() - 0.5) * 0.25, wy: centerWy + (Math.random() - 0.5) * 0.2, wz: centerWz + (Math.random() - 0.5) * 0.25, vx: (Math.random() - 0.5) * 0.5, vy: 0.12 - Math.random() * 0.2, vz: (Math.random() - 0.5) * 0.5, size: 0.026 + Math.random() * 0.024, isPowder: true, life: 0.9, rot: 0, vrot: 2 });
      }
    }
    return knocked;
  }

  function refillAllSnowOnTrees(silent = false) {
    snowCushions.forEach(sc => { sc.amount = 1.0; });
    if (!silent) { audio.playSnowShake(0.75); showToast('萨兰新雪重新覆满十米圣诞树枝梢 · 左键点击可再次抖落'); }
  }

  function ringChristmasBell(bell, silentToast = false) {
    bell.swingVel += (Math.random() < 0.5 ? -1 : 1) * 16.5;
    bell.glow = 1.35;
    audio.playChristmasBell(bell.pitchIdx, 1.0);
    spawnSparkles(bell.wx, bell.wy, bell.wz, 22, '#ffe99e');
    ripples.push({ wx: bell.wx, wy: bell.wy, wz: bell.wz, r: 0.05, life: 1.05 });
    bellWaves.push({ wx: bell.wx, wy: bell.wy, wz: bell.wz, r: 0.04, life: 1.0 });
    shakeSnowFromBranches(bell.wx, bell.wy, bell.wz, 0.38, false);
    if (!silentToast) showToast(`叮铃铃—— 圣诞金铃奏响献给${activeProfile.shortName}的冬日清音！`);
  }

  function spawnFirework(nx, ny) {
    fwEngine.launchRealisticPeony(nx, ny, W, H, Math.random() < 0.45 ? 'willow' : 'ring');
  }

  function launchChoreographedFireworks() {
    fwEngine.launchGrandShow(W, H, activeProfile.fwNameText);
  }

  function spawnShootingStar(startX, startY) {
    const sx = startX !== undefined ? startX : (0.14 + Math.random() * 0.65) * W;
    const sy = startY !== undefined ? startY : (0.06 + Math.random() * 0.20) * H;
    const dir = sx > W * 0.5 ? -1 : 1;
    shootingStars.push({ x: sx, y: sy, vx: dir * (440 + Math.random() * 220), vy: 145 + Math.random() * 115, life: 1.0, len: 95 + Math.random() * 65 });
  }

  function launchWishComet(wishObj) {
    const wy = 0.45 + wishObj.yNorm * (MAIN_TREE_TOP - 0.72);
    const r = treeRadiusAt(wy) * 1.06;
    wishObj.wx = Math.cos(wishObj.angle) * r; wishObj.wy = wy; wishObj.wz = Math.sin(wishObj.angle) * r;
    wishObj.swing = 0.55; wishObj.glow = 1.0;
    wishComets.push({ t: 0, target: wishObj, sx: W * 0.5, sy: H * 0.88, cx: W * (0.25 + Math.random() * 0.5), cy: H * 0.30, trail: [] });
  }

  function triggerSwirl(fromShake = false) {
    appState.swirlEnergy = 1.0; appState.trainBoost = Math.max(appState.trainBoost, 0.7);
    refillAllSnowOnTrees(true);
    ornaments.forEach(o => { o.swingVel += (Math.random() - 0.5) * 6.5; });
    christmasBells.forEach(b => { b.swingVel += (Math.random() - 0.5) * 11; });
    audio.playSwirlChimes();
    spawnSparkles(0, 1.9, 0, 38, '#fff2cc');
    showToast(fromShake ? '萨兰冬雪纷扬 · 新雪重新覆满枝头！' : '萨兰雪舞旋起 · 新雪覆满十米圣诞树');
  }

  function triggerIgniteCeremony() {
    if (appState.ignited) return;
    appState.ignited = true;
    document.getElementById('igniteWrap').classList.add('dismissed');
    audio.playIgniteFanfare();
    setTimeout(() => { if (!audio.isPlaying) { audio.startTrack(audio.trackIndex); syncMusicUI(); } }, 650);
    appState.auroraBoost = 1.0; appState.starBurst = 1.1;
    spawnSparkles(0, MAIN_TREE_TOP + 0.12, 0, 52, '#fff4c8');
    setTimeout(() => spawnShootingStar(W * 0.18, H * 0.14), 350);
    // Launch the grand 4-Act Santa Moon-to-Town-to-Tree Gift Delivery Ceremony!
    setTimeout(() => startSantaDeliveryCeremony(false), 550);
  }

  function toggleScatterMode() {
    if (!appState.ignited) triggerIgniteCeremony();
    closeAllTrays();
    ensureAllGiftsLanded();
    const next = portals.toggleScatter();
    audio.playShatterScatter(next === 'scattered');
    syncPortalUI();
    if (next === 'scattered') showToast('圣诞树已化作晶莹圆球与松枝碎片 · 点击任意星境卡穿越 5 重 3D 世界');
    else showToast('圣诞树碎片重聚归位');
  }

  function enterPortalScene(id) {
    portals.enterPortal(id);
    audio.playPortalWarp(true);
    syncPortalUI();
    const z = portals.defs.find(d => d.id === id) || portals.defs[0];
    if (z.id === 'flowers') {
      showToast('已步入「繁花 · 独立花朵花园」· 点任意一朵进入高清特写，再点一下看它优雅绽放！');
    } else if (z.id === 'paris') {
      showToast('已抵达巴黎山坡 · 远眺亮着专属标语的埃菲尔铁塔与满天星烟花！');
    } else {
      showToast(`已进入第 0${z.index + 1} 层「${z.title}」· 持续滚动滚轮连续穿越 5 重 3D 世界`);
    }
  }

  function syncFlowerBarUI() {
    const bar = document.getElementById('flowerBar');
    if (!bar) return;
    const show = portals.mode === 'portal' && portals.activePortalId === 'flowers';
    bar.classList.toggle('visible', show);
    bar.querySelectorAll('[data-flower]').forEach(el => {
      const id = el.dataset.flower;
      el.classList.toggle('active', (id === 'overview' && !portals.focusedFlowerId) || id === portals.focusedFlowerId);
    });
  }

  function syncPortalUI() {
    const scatterBtn = document.getElementById('scatterDockBtn');
    const scatterLbl = document.getElementById('scatterDockLabel');
    const portalHud = document.getElementById('portalHud');
    const mainChrome = document.getElementById('mainTreeChrome');

    if (portals.mode === 'portal') {
      document.body.classList.add('in-portal');
      mainChrome.classList.add('in-portal');
      portalHud.classList.add('visible');
      const z = portals.defs[portals.activeZoneIndex] || portals.defs[0];
      document.getElementById('portalTitle').textContent = z.title;
      document.getElementById('portalEn').textContent = z.en;
      document.getElementById('portalDesc').textContent = z.desc;
      document.querySelectorAll('#portalSwitcher [data-portal]').forEach(el => el.classList.toggle('active', el.dataset.portal === z.id));
      document.getElementById('depthSlider').value = Math.round(portals.getDepthNormalized() * 100);
    } else {
      document.body.classList.remove('in-portal');
      mainChrome.classList.remove('in-portal');
      portalHud.classList.remove('visible');
      const isScat = portals.mode === 'scattered';
      scatterBtn.classList.toggle('active', isScat);
      scatterLbl.textContent = isScat ? '重聚' : '星境';
    }
    syncFlowerBarUI();
  }

  /* =========================================================================
   * 5. OPEN-AIR NORWEGIAN SALANGEN SNOWY TOWN BACKDROP & GROUND SQUARE
   * ========================================================================= */
  let time = 0, lastFrameTime = performance.now(), trainAngle = 0.35;

  const auroraBuf = document.createElement('canvas');
  auroraBuf.width = 240; auroraBuf.height = 120;
  const auroraCtx = auroraBuf.getContext('2d');

  function drawSmoothAurora(c, width, height, t, theme, ignition) {
    const bw = auroraBuf.width, bh = auroraBuf.height;
    auroraCtx.clearRect(0, 0, bw, bh);
    auroraCtx.globalCompositeOperation = 'lighter';
    const intensity = 0.40 + 0.45 * ignition + appState.auroraBoost * 0.62 + appState.musicBeat * 0.14;
    for (let r = 0; r < 3; r++) {
      const col = theme.aurora[r % theme.aurora.length], col2 = theme.aurora[(r + 1) % theme.aurora.length];
      const baseY = bh * (0.26 + r * 0.16);
      for (let i = 0; i < 18; i++) {
        const u = (i + 0.5) / 18, x = u * bw;
        const wave = Math.sin(u * 5.8 + t * (0.32 + r * 0.11) + r * 2.1 + cam.rotY * 0.25) * 15 + Math.cos(u * 9.5 - t * 0.24 + r) * 6;
        const alpha = Math.sin(u * Math.PI) * (0.45 + 0.55 * Math.sin(u * 8.5 + t * 0.68 + r * 1.4)) * 0.145 * intensity;
        if (alpha < 0.004) continue;
        const rx = bw * 0.11, ry = bh * (0.28 + r * 0.06);
        auroraCtx.save(); auroraCtx.translate(x, baseY + wave); auroraCtx.scale(rx / ry, 1);
        const g = auroraCtx.createRadialGradient(0, 0, 1, 0, 0, ry);
        g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${alpha.toFixed(3)})`);
        g.addColorStop(0.55, `rgba(${col2[0]},${col2[1]},${col2[2]},${(alpha * 0.48).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        auroraCtx.fillStyle = g; auroraCtx.beginPath(); auroraCtx.arc(0, 0, ry, 0, Math.PI * 2); auroraCtx.fill();
        auroraCtx.restore();
      }
    }
    c.save(); c.globalCompositeOperation = 'screen'; c.drawImage(auroraBuf, 0, 0, width, height * 0.58); c.restore();
  }

  function drawMinimalistMoon(c, mx, my, mr) {
    c.save();
    // Soft romantic moonlight halo (flashes gently when Santa bursts out in Act 1!)
    const moonBoost = (santaCeremony.active && santaCeremony.phase === 'moon') ? (0.45 * Math.sin((santaCeremony.elapsed / 3.4) * Math.PI)) : 0;
    const cg = c.createRadialGradient(mx + mr * 0.12, my, mr * 0.35, mx, my, mr * (4.6 + moonBoost * 2.2));
    cg.addColorStop(0, `rgba(255, 251, 240, ${(0.34 + moonBoost * 0.35).toFixed(2)})`);
    cg.addColorStop(0.35, `rgba(202, 228, 255, ${(0.12 + moonBoost * 0.15).toFixed(2)})`);
    cg.addColorStop(1, 'rgba(180, 210, 255, 0)');
    c.fillStyle = cg; c.beginPath(); c.arc(mx, my, mr * (4.6 + moonBoost * 2.2), 0, Math.PI * 2); c.fill();
    const sz = mr * 2.6;
    c.drawImage(sprites.moonCanvas, mx - sz * 0.5, my - sz * 0.5, sz, sz);
    c.restore();
  }

  function drawMountainRange(c, width, baseY, offsetX, amp, freq, seed, fill, snowRim) {
    c.save(); c.beginPath(); c.moveTo(-12, baseY + 80);
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const u = i / 72, x = u * (width + 24) - 12, nx = u * freq + seed + offsetX * 0.002;
      // Dramatic Salangen fjord valley opening gently in the center!
      const valleyDip = 0.52 + 0.58 * Math.pow(Math.abs(u - 0.5) * 2, 1.35);
      const ridge = Math.abs(Math.sin(nx) * 0.54 + Math.sin(nx * 2.3 + seed) * 0.31 + Math.cos(nx * 4.8) * 0.15);
      const y = baseY - ridge * amp * valleyDip;
      pts.push([x, y]);
      c.lineTo(x, y);
    }
    c.lineTo(width + 12, baseY + 80); c.closePath();
    c.fillStyle = fill; c.fill();
    if (snowRim) {
      c.strokeStyle = snowRim; c.lineWidth = 1.6;
      c.beginPath(); pts.forEach(([x, y], i) => i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)); c.stroke();
    }
    c.restore();
  }

  // Poetic Atmospheric Sky Laser Beams Sweeping Above Salangen Village & Aurora!
  function drawAtmosphericLasers(c, width, height, horizonY, t, theme, ignition) {
    const intensity = (0.34 + 0.66 * ignition + appState.auroraBoost * 0.45 + appState.musicBeat * 0.22) * (1 - portals.scatterProgress * 0.35);
    if (intensity <= 0.04) return;

    // Symmetrical hillside & distant harbor light projectors fanning gracefully across the starry sky!
    const beams = [
      { ox: 0.14, oy: 0.01, baseAng: -1.18, amp: 0.24, spd: 0.32, ph: 0.0, col: theme.aurora[0], spread: 0.036 },
      { ox: 0.24, oy: 0.02, baseAng: -1.32, amp: 0.18, spd: 0.26, ph: 1.4, col: theme.aurora[1], spread: 0.028 },
      { ox: 0.35, oy: 0.01, baseAng: -1.46, amp: 0.16, spd: 0.38, ph: 2.7, col: [255, 226, 152], spread: 0.022 },
      { ox: 0.65, oy: 0.01, baseAng: -1.68, amp: 0.16, spd: 0.36, ph: 0.9, col: [255, 226, 152], spread: 0.022 },
      { ox: 0.76, oy: 0.02, baseAng: -1.82, amp: 0.18, spd: 0.28, ph: 2.1, col: theme.aurora[1], spread: 0.028 },
      { ox: 0.86, oy: 0.01, baseAng: -1.96, amp: 0.24, spd: 0.34, ph: 3.5, col: theme.aurora[0], spread: 0.036 }
    ];

    c.save();
    c.globalCompositeOperation = 'screen';
    const len = Math.max(width, height) * 0.88;

    for (let i = 0; i < beams.length; i++) {
      const b = beams[i];
      const sx = b.ox * width;
      const sy = horizonY + b.oy * height;
      const ang = b.baseAng + Math.sin(t * b.spd + b.ph) * b.amp;
      const pulse = 0.72 + 0.28 * Math.sin(t * 1.4 + b.ph * 1.7);
      const a = 0.14 * intensity * pulse;
      const [r, g, bl] = b.col;

      // Wide feathered volumetric cone
      const exL = sx + Math.cos(ang - b.spread) * len, eyL = sy + Math.sin(ang - b.spread) * len;
      const exR = sx + Math.cos(ang + b.spread) * len, eyR = sy + Math.sin(ang + b.spread) * len;
      const exC = sx + Math.cos(ang) * len, eyC = sy + Math.sin(ang) * len;
      const coneG = c.createLinearGradient(sx, sy, exC, eyC);
      coneG.addColorStop(0, `rgba(${r},${g},${bl},${(a * 1.45).toFixed(3)})`);
      coneG.addColorStop(0.42, `rgba(${r},${g},${bl},${(a * 0.72).toFixed(3)})`);
      coneG.addColorStop(1, `rgba(${r},${g},${bl},0)`);
      c.fillStyle = coneG;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(exL, eyL); c.lineTo(exR, eyR); c.closePath(); c.fill();

      // Razor-fine poetic luminous laser filament right down the beam axis!
      const coreG = c.createLinearGradient(sx, sy, exC, eyC);
      coreG.addColorStop(0, `rgba(255,255,255,${(a * 2.2).toFixed(3)})`);
      coreG.addColorStop(0.28, `rgba(${Math.min(255, r + 90)},${Math.min(255, g + 90)},${Math.min(255, bl + 90)},${(a * 1.35).toFixed(3)})`);
      coreG.addColorStop(0.85, `rgba(${r},${g},${bl},0)`);
      c.strokeStyle = coreG; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(exC, eyC); c.stroke();
    }
    c.restore();
  }

  // Ultra-Detailed Realistic Norwegian Salangen Timber House (Stone Plinth, Siding Planks, Porch Lantern, Snow Roof & Chimneys!)
  function drawSalangenChalet(c, x, baseY, h, sc, t, ignition) {
    const w = h.w * sc, bh = h.h * sc, rh = h.roofH * sc;
    const flick = 0.78 + 0.22 * Math.sin(t * 2.0 + h.phase);

    c.save();
    // Warm cozy snow reflection pool spilled onto the snowy ground around the house
    const glowR = w * 1.25;
    const wg = c.createRadialGradient(x, baseY + 5 * sc, 2, x, baseY + 7 * sc, glowR);
    wg.addColorStop(0, `rgba(255, 206, 126, ${(0.26 + 0.20 * ignition) * flick})`);
    wg.addColorStop(1, 'rgba(255, 190, 100, 0)');
    c.fillStyle = wg; c.beginPath(); c.ellipse(x, baseY + 6 * sc, glowR, glowR * 0.34, 0, 0, Math.PI * 2); c.fill();

    // Stone masonry foundation plinth with drifted snow banking along base
    const plinthH = Math.max(3, 4.5 * sc);
    c.fillStyle = '#334054';
    c.fillRect(x - w * 0.51, baseY - plinthH, w * 1.02, plinthH + 1);
    c.fillStyle = '#c8ddf2';
    c.beginPath();
    c.ellipse(x - w * 0.25, baseY + 1, w * 0.34, 3.2 * sc, 0, 0, Math.PI * 2);
    c.ellipse(x + w * 0.28, baseY + 1.5, w * 0.30, 2.8 * sc, 0, 0, Math.PI * 2);
    c.fill();

    // Wooden Nordic clapboard walls with subtle vertical plank shading
    c.fillStyle = h.wall;
    c.fillRect(x - w * 0.5, baseY - bh - plinthH * 0.5, w, bh);
    // Shaded side elevation for 3D depth
    c.fillStyle = 'rgba(4, 10, 22, 0.28)';
    c.fillRect(x + w * 0.20, baseY - bh - plinthH * 0.5, w * 0.30, bh);
    // Subtle fine timber plank lines
    c.strokeStyle = 'rgba(0, 0, 0, 0.14)'; c.lineWidth = Math.max(0.5, 0.7 * sc);
    const plankStep = Math.max(4, 6 * sc);
    for (let px = x - w * 0.44; px < x + w * 0.48; px += plankStep) {
      c.beginPath(); c.moveTo(px, baseY - bh - plinthH * 0.5); c.lineTo(px, baseY - plinthH); c.stroke();
    }

    // Crisp Norwegian white corner trims & window-band trim
    c.strokeStyle = h.trim; c.globalAlpha = 0.78; c.lineWidth = Math.max(1, 1.4 * sc);
    c.strokeRect(x - w * 0.5 + 0.5, baseY - bh - plinthH * 0.5 + 0.5, w - 1, bh - 1);
    c.globalAlpha = 1;

    // Front wooden doorway + tiny snowy entrance porch awning & warm porch lantern on foreground houses!
    if (h.row === 1) {
      const dw = 8.5 * sc, dh = 15 * sc, dx = x - w * 0.04, dy = baseY - plinthH - dh;
      c.fillStyle = '#472a1c'; c.fillRect(dx - dw * 0.5, dy, dw, dh);
      c.strokeStyle = '#eef5fc'; c.lineWidth = Math.max(0.8, 1.1 * sc); c.strokeRect(dx - dw * 0.5, dy, dw, dh);
      // Porch snow awning
      c.fillStyle = '#eef6ff';
      c.beginPath(); c.moveTo(dx - dw * 0.85, dy); c.lineTo(dx, dy - 4.5 * sc); c.lineTo(dx + dw * 0.85, dy); c.closePath(); c.fill();
      // Tiny glowing brass porch sconce lamp
      c.save(); c.globalCompositeOperation = 'lighter';
      c.drawImage(sprites.glows.warm, dx + dw * 0.45 - 6 * sc, dy + 2 * sc - 6 * sc, 12 * sc, 12 * sc);
      c.restore();
    }

    // Chimney on roof with fresh snow cap & gentle smoke
    if (h.chimney) {
      const chX = x + w * 0.22, chY = baseY - bh - plinthH * 0.5 - rh * 0.76;
      c.fillStyle = '#3a272a'; c.fillRect(chX - 3.6 * sc, chY, 7.2 * sc, rh * 0.56);
      c.fillStyle = '#edf6ff'; c.fillRect(chX - 4.4 * sc, chY - 1.6 * sc, 8.8 * sc, 3.2 * sc);
      if (Math.random() < 0.032) {
        townChimneySmoke.push({ x: chX, y: chY - 2 * sc, vx: 6 + Math.random() * 8, vy: -14 - Math.random() * 10, r: 3.5 * sc, life: 1.0 });
      }
    }

    // Steep Norwegian pitched gable roof + subtle eaves shadow
    const roofBaseY = baseY - bh - plinthH * 0.5 + 2 * sc;
    c.fillStyle = '#202d42';
    c.beginPath(); c.moveTo(x - w * 0.59, roofBaseY); c.lineTo(x, roofBaseY - rh); c.lineTo(x + w * 0.59, roofBaseY); c.closePath(); c.fill();

    // Thick plush blanket of fresh Salangen snow draped over roof + tiny hanging roof icicles!
    const roofSnowG = c.createLinearGradient(x, roofBaseY - rh, x, roofBaseY + 4 * sc);
    roofSnowG.addColorStop(0, '#ffffff'); roofSnowG.addColorStop(0.68, '#d8e9f8'); roofSnowG.addColorStop(1, '#9ab8d6');
    c.fillStyle = roofSnowG;
    c.beginPath();
    c.moveTo(x - w * 0.61, roofBaseY);
    c.quadraticCurveTo(x - w * 0.28, roofBaseY - rh * 0.55, x, roofBaseY - rh - 3.2 * sc);
    c.quadraticCurveTo(x + w * 0.28, roofBaseY - rh * 0.55, x + w * 0.61, roofBaseY);
    c.quadraticCurveTo(x + w * 0.45, roofBaseY + 5 * sc, x + w * 0.28, roofBaseY - rh * 0.34);
    c.lineTo(x, roofBaseY - rh + 4.2 * sc);
    c.lineTo(x - w * 0.28, roofBaseY - rh * 0.34);
    c.quadraticCurveTo(x - w * 0.45, roofBaseY + 5 * sc, x - w * 0.61, roofBaseY);
    c.closePath(); c.fill();

    // Warm glowing paned Nordic windows with sunlit gradients & white frames!
    const winA = (0.70 + 0.30 * ignition) * flick;
    const winW = Math.max(4.5, w / (h.wins * 2.15)), winH = Math.max(6, bh * 0.33);
    for (let k = 0; k < h.wins; k++) {
      const wx = x - w * 0.37 + (h.wins === 2 ? k * w * 0.48 : k * w * 0.31);
      const wy = roofBaseY + bh * 0.26;
      c.save(); c.globalCompositeOperation = 'lighter';
      c.globalAlpha = winA * 0.44;
      c.drawImage(sprites.glows.warm, wx - winW * 0.9, wy - winH * 0.8, winW * 2.8, winH * 2.6);
      c.restore();
      const winG = c.createLinearGradient(wx, wy, wx, wy + winH);
      winG.addColorStop(0, `rgba(255, 240, 182, ${winA.toFixed(2)})`);
      winG.addColorStop(1, `rgba(255, 194, 102, ${winA.toFixed(2)})`);
      c.fillStyle = winG; c.fillRect(wx, wy, winW, winH);
      c.strokeStyle = '#f2f7fc'; c.lineWidth = Math.max(0.8, 1.1 * sc); c.strokeRect(wx, wy, winW, winH);
      c.strokeStyle = 'rgba(115, 68, 30, 0.72)'; c.lineWidth = Math.max(0.7, 0.9 * sc);
      c.beginPath();
      c.moveTo(wx + winW * 0.5, wy); c.lineTo(wx + winW * 0.5, wy + winH);
      c.moveTo(wx, wy + winH * 0.5); c.lineTo(wx + winW, wy + winH * 0.5);
      c.stroke();
      // Tiny snow ledge on window sill
      c.fillStyle = '#edf6ff'; c.fillRect(wx - 1 * sc, wy + winH, winW + 2 * sc, 1.8 * sc);
    }
    const aw = Math.max(3.8, 6.2 * sc), ah = Math.max(4.8, 7.2 * sc);
    c.fillStyle = `rgba(255, 224, 146, ${(winA * 0.92).toFixed(2)})`;
    c.fillRect(x - aw * 0.5, roofBaseY - rh * 0.45, aw, ah);

    if (ignition > 0.15) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let e = 0; e <= 5; e++) {
        const ex = x - w * 0.52 + (e / 5) * w * 1.04;
        const ey = roofBaseY + 1 * sc + Math.sin((e / 5) * Math.PI) * 3 * sc;
        const gr = 5.5 * sc;
        c.globalAlpha = (0.45 + 0.45 * Math.sin(t * 3 + e + h.phase)) * ignition;
        c.drawImage(sprites.glows.gold, ex - gr, ey - gr, gr * 2, gr * 2);
      }
      c.restore();
    }
    c.restore();
  }

  // Distant Snowy Hillside Norwegian Church Spire (Salangen Kirke Silhouette) for Realistic Village Skyline!
  function drawSalangenHillsideChurch(c, x, baseY, sc, ignition) {
    c.save();
    const cw = 32 * sc, ch = 22 * sc;
    c.fillStyle = '#dce6f2'; c.fillRect(x - cw * 0.5, baseY - ch, cw, ch);
    c.fillStyle = '#26364c';
    c.beginPath(); c.moveTo(x - cw * 0.58, baseY - ch); c.lineTo(x, baseY - ch - 14 * sc); c.lineTo(x + cw * 0.58, baseY - ch); c.closePath(); c.fill();
    // Slender white bell tower & steep snowy spire
    const tw = 11 * sc, th = 28 * sc;
    c.fillStyle = '#edf4fc'; c.fillRect(x - tw * 0.5, baseY - ch - th * 0.72, tw, th * 0.72);
    c.fillStyle = '#2b3e58';
    c.beginPath(); c.moveTo(x - tw * 0.65, baseY - ch - th * 0.72); c.lineTo(x, baseY - ch - th * 1.65); c.lineTo(x + tw * 0.65, baseY - ch - th * 0.72); c.closePath(); c.fill();
    // Warm glowing arched church windows
    c.fillStyle = `rgba(255, 224, 146, ${(0.72 + 0.25 * ignition).toFixed(2)})`;
    for (const ox of [-0.26, 0, 0.26]) {
      c.beginPath(); c.roundRect(x + cw * ox - 2 * sc, baseY - ch * 0.72, 4 * sc, 8 * sc, 2 * sc); c.fill();
    }
    c.restore();
  }

  function drawOpenAirSalangenTown(c, width, height, t, theme, ignition) {
    // 1. Wide Arctic Starry Night Sky
    const skyG = c.createLinearGradient(0, 0, 0, height * 0.72);
    skyG.addColorStop(0, theme.sky[0]); skyG.addColorStop(0.42, theme.sky[1]);
    skyG.addColorStop(0.78, theme.sky[2]); skyG.addColorStop(1, theme.sky[3]);
    c.fillStyle = skyG; c.fillRect(0, 0, width, height);

    const horizonY = height * 0.605;
    const parallaxX = Math.sin(cam.rotY) * 18;
    const sc = Math.max(0.55, Math.min(1.15, width / 1180));

    // 2. Twinkling Arctic Stars
    c.save();
    for (let i = 0; i < skyStars.length; i++) {
      const st = skyStars[i], sx = ((st.x * width - parallaxX * 0.35) % width + width) % width, sy = st.y * height;
      const tw = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * st.speed + st.phase));
      c.globalAlpha = tw; c.fillStyle = st.tint; c.beginPath(); c.arc(sx, sy, st.r, 0, Math.PI * 2); c.fill();
      if (st.r > 1.55 && tw > 0.76) {
        c.strokeStyle = st.tint; c.lineWidth = 0.7; c.globalAlpha = tw * 0.45;
        const arm = st.r * 3.4;
        c.beginPath(); c.moveTo(sx - arm, sy); c.lineTo(sx + arm, sy); c.moveTo(sx, sy - arm); c.lineTo(sx, sy + arm); c.stroke();
      }
    }
    c.restore();

    // 3. Silky Seamless Aurora Borealis Curtains + Poetic Volumetric Sky Lasers!
    drawSmoothAurora(c, width, height, t, theme, ignition);
    drawAtmosphericLasers(c, width, height, horizonY, t, theme, ignition);

    // 4. Clean Minimalist Crescent Moon in UPPER-LEFT SKY (Santa's Launch Origin!)
    const moon = getMoonScreenPos();
    drawMinimalistMoon(c, moon.x, moon.y, moon.r);
    interactiveHits.push({ type: 'moon', sx: moon.x, sy: moon.y, r: moon.r * 2.0, z: -99 });

    // Shooting stars & Upgraded Realistic / Shape / Crown-Scatter Fireworks!
    c.save();
    for (let i = 0; i < shootingStars.length; i++) {
      const s = shootingStars[i], mag = Math.hypot(s.vx, s.vy) || 1;
      const tx = s.x - (s.vx / mag) * s.len, ty = s.y - (s.vy / mag) * s.len;
      const sg = c.createLinearGradient(s.x, s.y, tx, ty);
      sg.addColorStop(0, `rgba(255, 252, 232, ${s.life})`); sg.addColorStop(0.35, `rgba(255, 224, 145, ${s.life * 0.65})`); sg.addColorStop(1, 'rgba(255, 210, 120, 0)');
      c.strokeStyle = sg; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(tx, ty); c.stroke();
      c.drawImage(sprites.glows.gold, s.x - 10, s.y - 10, 20, 20);
    }
    c.restore();
    fwEngine.drawBackground(c, t);

    // 5. Dramatic Snow-Ribbed Norwegian Fjord Peaks Framing Salangen Valley!
    drawMountainRange(c, width, horizonY, parallaxX * 0.65, 0.175 * height, 3.8, 0.7, theme.mountainFar, 'rgba(204,232,255,0.22)');
    drawMountainRange(c, width, horizonY + 8, parallaxX * 1.05, 0.115 * height, 5.9, 2.3, theme.mountainMid, 'rgba(210,236,255,0.14)');
    drawMountainRange(c, width, horizonY + 14, parallaxX * 1.45, 0.062 * height, 8.8, 4.1, theme.mountainNear, 'rgba(220,242,255,0.10)');

    // 6. Calm Distant Salangen Fjord Water Strip Reflecting Aurora & Village Lights
    const fjordTop = horizonY + 12, fjordH = height * 0.055;
    const fjordG = c.createLinearGradient(0, fjordTop, 0, fjordTop + fjordH);
    fjordG.addColorStop(0, '#0a182c');
    fjordG.addColorStop(0.5, '#112742');
    fjordG.addColorStop(1, '#1a324e');
    c.fillStyle = fjordG; c.fillRect(0, fjordTop, width, fjordH + 10);
    c.save(); c.globalCompositeOperation = 'screen';
    const colA = theme.aurora[0];
    for (let i = 0; i < 8; i++) {
      const ly = fjordTop + 4 + (i / 8) * fjordH;
      const lw = width * (0.24 + 0.22 * Math.sin(i * 1.9 + t * 0.5));
      const lx = width * 0.5 + Math.sin(t * 0.4 + i) * 36 - lw * 0.5;
      c.fillStyle = `rgba(${colA[0]},${colA[1]},${colA[2]},${(0.08 + 0.06 * ignition).toFixed(3)})`;
      c.fillRect(lx, ly, lw, 1.6);
    }
    c.restore();

    // 7. WIDE OPEN MOONLIT SNOW-BLANKETED SALANGEN TOWN SQUARE GROUND PLANE
    const snowStart = fjordTop + fjordH - 4;
    const groundG = c.createLinearGradient(0, snowStart, 0, height);
    groundG.addColorStop(0, theme.snowDeep);
    groundG.addColorStop(0.16, theme.snowMid);
    groundG.addColorStop(0.46, theme.snowLit);
    groundG.addColorStop(0.76, theme.snowMid);
    groundG.addColorStop(1, '#101d32');
    c.fillStyle = groundG;
    c.beginPath();
    c.moveTo(0, snowStart + 8);
    c.quadraticCurveTo(width * 0.24, snowStart - 10, width * 0.5, snowStart + 4);
    c.quadraticCurveTo(width * 0.76, snowStart - 10, width, snowStart + 8);
    c.lineTo(width, height); c.lineTo(0, height); c.closePath();
    c.fill();

    // Soft sculpted moonlit snowdrift contours & sparkling snow crystals across the open square!
    c.save();
    c.fillStyle = 'rgba(220, 238, 255, 0.14)';
    c.beginPath();
    c.moveTo(0, snowStart + height * 0.08);
    c.bezierCurveTo(width * 0.26, snowStart + height * 0.02, width * 0.65, snowStart + height * 0.13, width, snowStart + height * 0.06);
    c.lineTo(width, snowStart + height * 0.14);
    c.bezierCurveTo(width * 0.62, snowStart + height * 0.19, width * 0.25, snowStart + height * 0.09, 0, snowStart + height * 0.15);
    c.closePath(); c.fill();
    // Subtle moonlight diamond sparkles glinting on untouched snow
    for (let i = 0; i < 28; i++) {
      const sx = ((i * 197.3 + 41) % 1000) / 1000 * width;
      const sy = snowStart + 18 + (((i * 313.7 + 77) % 1000) / 1000) * (height - snowStart - 34);
      const gl = Math.pow(Math.max(0, Math.sin(t * 2.2 + i * 1.9)), 6);
      if (gl > 0.25) {
        c.fillStyle = `rgba(255, 252, 240, ${(gl * 0.72).toFixed(2)})`;
        c.beginPath(); c.arc(sx, sy, 1.4, 0, Math.PI * 2); c.fill();
      }
    }
    c.restore();

    // 8. Far-Row Snowy Nordic Pines & Far Salangen Harbor Chalets
    c.save(); c.globalAlpha = 0.85;
    townSnowPines.filter(p => p.row === 0).forEach(p => {
      const px = p.nx * width - parallaxX * 1.25, py = snowStart + 10, ph = p.h * sc;
      c.drawImage(sprites.bgPineSprite, px - ph * 0.34, py - ph, ph * 0.68, ph);
    });
    c.restore();

    const townFade = Math.max(0.28, 1 - portals.scatterProgress * 0.65);
    c.save(); c.globalAlpha = townFade;
    // Distant Salangen Kirke snowy white church spire perched on the left-mid snowy hillside!
    drawSalangenHillsideChurch(c, width * 0.305 - parallaxX * 1.15, snowStart + 4 * sc, sc * 0.85, ignition);
    // Wooden snowy fjord harbor pilings lining the icy shoreline
    c.strokeStyle = 'rgba(42, 32, 26, 0.72)'; c.lineWidth = Math.max(1.6, 2.5 * sc);
    for (let p = 0; p < 7; p++) {
      const px = width * (0.36 + p * 0.046) - parallaxX * 1.15;
      c.beginPath(); c.moveTo(px, snowStart - 6 * sc); c.lineTo(px, snowStart + 6 * sc); c.stroke();
      c.fillStyle = '#edf6ff'; c.beginPath(); c.arc(px, snowStart - 6 * sc, 1.8 * sc, 0, Math.PI * 2); c.fill();
    }
    salangenHouses.filter(h => h.row === 0).forEach(h => {
      const hx = h.nx * width - parallaxX * 1.25;
      drawSalangenChalet(c, hx, snowStart + 12 * sc, h, sc * 0.86, t, ignition);
    });

    // Mid-Row Snowy Pines & Closer Framing Salangen Wooden Town Houses
    townSnowPines.filter(p => p.row === 1).forEach(p => {
      const px = p.nx * width - parallaxX * 1.65, py = snowStart + 44 * sc, ph = p.h * sc;
      c.drawImage(sprites.bgPineSprite, px - ph * 0.35, py - ph, ph * 0.70, ph);
    });
    salangenHouses.filter(h => h.row === 1).forEach(h => {
      const hx = h.nx * width - parallaxX * 1.65;
      drawSalangenChalet(c, hx, snowStart + 46 * sc, h, sc * 1.0, t, ignition);
    });

    // Authentic Snow-Capped Wooden Picket Fences Flanking the Left & Right Town Walkways!
    c.save();
    [[0.02, 0.29], [0.71, 0.98]].forEach(([x0n, x1n]) => {
      const x0 = x0n * width - parallaxX * 1.72, x1 = x1n * width - parallaxX * 1.72;
      const fy = snowStart + 58 * sc;
      c.strokeStyle = 'rgba(218, 232, 246, 0.56)'; c.lineWidth = Math.max(1.2, 1.8 * sc);
      c.beginPath(); c.moveTo(x0, fy - 7 * sc); c.lineTo(x1, fy - 7 * sc); c.moveTo(x0, fy - 2 * sc); c.lineTo(x1, fy - 2 * sc); c.stroke();
      const postStep = Math.max(14, 22 * sc);
      for (let px = x0; px <= x1; px += postStep) {
        c.beginPath(); c.moveTo(px, fy - 11 * sc); c.lineTo(px, fy + 2 * sc); c.stroke();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(px, fy - 11.5 * sc, 2.0 * sc, 0, Math.PI * 2); c.fill();
      }
    });
    c.restore();

    // Festive Overhead Fairy-Light String Festoons Draped Across Left & Right Town Streets!
    if (ignition > 0.12) {
      const festoonSpans = [
        [0.065, 0.168], [0.168, 0.258],
        [0.742, 0.835], [0.835, 0.935]
      ];
      c.save();
      festoonSpans.forEach(([x1n, x2n], sIdx) => {
        const x1 = x1n * width - parallaxX * 1.65, x2 = x2n * width - parallaxX * 1.65;
        const y0 = snowStart + 8 * sc;
        c.strokeStyle = 'rgba(255, 224, 156, 0.34)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(x1, y0); c.quadraticCurveTo((x1 + x2) * 0.5, y0 + 18 * sc, x2, y0); c.stroke();
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let b = 1; b <= 6; b++) {
          const u = b / 7;
          const bx = x1 + (x2 - x1) * u;
          const by = y0 + Math.sin(u * Math.PI) * 14 * sc;
          const gr = 7 * sc;
          c.globalAlpha = (0.45 + 0.5 * Math.sin(t * 2.8 + b + sIdx * 2)) * ignition;
          c.drawImage(sprites.glows[b % 2 === 0 ? 'gold' : 'warm'], bx - gr, by - gr, gr * 2, gr * 2);
        }
        c.restore();
      });
      c.restore();
    }

    // Soft Animated Chimney Smoke Wisps Drifting Upward Over Salangen Village!
    for (let i = 0; i < townChimneySmoke.length; i++) {
      const sm = townChimneySmoke[i];
      c.save(); c.globalAlpha = sm.life * 0.28;
      c.drawImage(sprites.bokehSnow, sm.x - sm.r, sm.y - sm.r, sm.r * 2, sm.r * 2);
      c.restore();
    }
    c.restore();

    // 9. Act 1 & Act 2 Santa Sleigh (Flying From Left Moon & Circling Across Salangen Town Skyline!)
    if (santaCeremony.active && !santaCeremony.in3D) {
      drawSantaTrailScreen(c);
      drawDetailedSantaSleigh(c, santaCeremony.sx, santaCeremony.sy, santaCeremony.scale, santaCeremony.dir, santaCeremony.bank, santaCeremony.alpha, t, true);
    }

    // 10. Radiant Atmospheric Aura Behind the 10-Meter Town-Square Christmas Tree
    c.save(); c.globalCompositeOperation = 'screen';
    const treeGlowY = cam.screenCY - cam.fovScale * 0.04 / cam.camDist;
    const auraR = Math.min(width, height) * 0.52 * cam.zoom;
    const auraG = c.createRadialGradient(cam.screenCX, treeGlowY, auraR * 0.06, cam.screenCX, treeGlowY, auraR);
    auraG.addColorStop(0, theme.glowTint);
    auraG.addColorStop(0.55, 'rgba(255, 198, 122, ' + (0.08 * ignition).toFixed(3) + ')');
    auraG.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalAlpha = (0.28 + 0.72 * ignition + appState.musicBeat * 0.14) * (1 - portals.scatterProgress * 0.45);
    c.fillStyle = auraG; c.beginPath(); c.arc(cam.screenCX, treeGlowY, auraR, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* =========================================================================
   * 6. ULTRA-DETAILED 3D SANTA SLEIGH, 4 GALLOPING REINDEER & SKY GREETING
   * ========================================================================= */
  function drawSantaTrailScreen(c) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < santaCeremony.trail.length; i++) {
      const tr = santaCeremony.trail[i];
      c.globalAlpha = Math.max(0, tr.life * 0.85);
      c.drawImage(sprites.glows.gold, tr.x - tr.r, tr.y - tr.r, tr.r * 2, tr.r * 2);
    }
    c.restore();
  }

  function drawDetailedSantaSleigh(c, x, y, sc, dir, bank, alpha, t, hasGiftsInSack) {
    if (alpha <= 0.02) return;
    c.save();
    c.globalAlpha = alpha;

    // Warm Magical Aura Around Santa's Sleigh
    c.save(); c.globalCompositeOperation = 'lighter';
    const auraR = 96 * sc;
    const ag = c.createRadialGradient(x + dir * 24 * sc, y, 4, x + dir * 24 * sc, y, auraR);
    ag.addColorStop(0, 'rgba(255, 224, 146, 0.55)');
    ag.addColorStop(0.5, 'rgba(255, 194, 112, 0.18)');
    ag.addColorStop(1, 'rgba(255, 180, 90, 0)');
    c.fillStyle = ag; c.beginPath(); c.arc(x + dir * 24 * sc, y, auraR, 0, Math.PI * 2); c.fill();
    c.restore();

    c.translate(x, y);
    c.scale(dir * sc, sc);
    c.rotate(bank);

    // Ornate Golden Curled Sleigh Runners
    c.strokeStyle = '#ffd97a'; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-48, 16);
    c.lineTo(12, 16);
    c.bezierCurveTo(28, 16, 32, 4, 22, 0);
    c.stroke();
    // Runner struts
    c.lineWidth = 2.0;
    c.beginPath();
    c.moveTo(-34, 16); c.lineTo(-30, 8);
    c.moveTo(-4, 16); c.lineTo(-2, 8);
    c.stroke();

    // Overflowing Velvet Gift Sack & Colorful Wrapped Parcels tucked in rear of sleigh!
    if (hasGiftsInSack) {
      c.fillStyle = '#8b451e';
      c.beginPath(); c.ellipse(-28, -8, 15, 13, -0.25, 0, Math.PI * 2); c.fill();
      // Peeking colorful wrapped gifts
      c.fillStyle = '#e0364d'; c.fillRect(-36, -21, 9, 9);
      c.fillStyle = '#257c58'; c.fillRect(-26, -23, 8, 9);
      c.fillStyle = '#f5cb6e'; c.fillRect(-32, -21, 2, 9); c.fillRect(-23, -23, 2, 9);
    }

    // Crimson Velvet Sleigh Body with Gold Filigree Trim
    const bodyG = c.createLinearGradient(-44, -14, 16, 12);
    bodyG.addColorStop(0, '#7a0f1f');
    bodyG.addColorStop(0.45, '#c92238');
    bodyG.addColorStop(1, '#941426');
    c.fillStyle = bodyG;
    c.beginPath();
    c.moveTo(-46, -12);
    c.quadraticCurveTo(-50, 10, -34, 11);
    c.lineTo(10, 11);
    c.quadraticCurveTo(22, 10, 20, -4);
    c.quadraticCurveTo(10, -2, 6, 1);
    c.lineTo(-14, 1);
    c.quadraticCurveTo(-24, -14, -46, -12);
    c.closePath(); c.fill();
    c.strokeStyle = '#ffdf88'; c.lineWidth = 2.0; c.stroke();

    // SANTA CLAUS (Velvet Suit, Fluffy White Trim, Flowing Beard, Red Hat & Waving Arm!)
    c.fillStyle = '#d6243a';
    c.beginPath(); c.ellipse(-6, -9, 10, 12, -0.1, 0, Math.PI * 2); c.fill();
    // White fur trim
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(-14, -2); c.lineTo(2, -2); c.stroke();
    // Rosy Face & Fluffy White Beard
    c.fillStyle = '#ffdfc4'; c.beginPath(); c.arc(-3, -22, 6.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(-1, -17, 6.8, 5.2, 0.15, 0, Math.PI * 2); c.fill();
    // Classic Red Hat + Pom-Pom
    c.fillStyle = '#d6243a';
    c.beginPath(); c.moveTo(-10, -25); c.quadraticCurveTo(-4, -36, -15, -33); c.lineTo(-10, -25); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.roundRect(-10, -27, 14, 3.6, 2); c.fill();
    c.beginPath(); c.arc(-16, -32.5, 2.8, 0, Math.PI * 2); c.fill();
    // Joyful Waving Arm during Farewell / Orbit!
    const wave = santaCeremony.phase === 'farewell' ? Math.sin(t * 11) * 0.42 : 0.12;
    c.save(); c.translate(2, -13); c.rotate(-0.65 + wave);
    c.strokeStyle = '#d6243a'; c.lineWidth = 4.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(11, -8); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(11, -8, 2.6, 0, Math.PI * 2); c.fill();
    c.restore();

    // Glowing Golden Reins Connecting Sleigh to All 4 Reindeer
    c.strokeStyle = 'rgba(255, 224, 140, 0.85)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(12, -6); c.quadraticCurveTo(56, 2, 118, -8); c.stroke();

    // 4 Animated Bounding Reindeer (with Antlers, Bells & Glowing Rudolph Nose!)
    [40, 66, 92, 118].forEach((rx, idx) => {
      const gallop = Math.sin(t * 11 + idx * 1.35);
      const ry = -5 + gallop * 4.5;
      c.save();
      c.translate(rx, ry);
      c.rotate(gallop * 0.08);
      // Warm chestnut coat
      c.fillStyle = idx % 2 === 0 ? '#9c6334' : '#855128';
      c.beginPath(); c.ellipse(0, 0, 10.5, 4.8, -0.1, 0, Math.PI * 2); c.fill();
      // Galloping legs
      c.strokeStyle = '#754420'; c.lineWidth = 2.0; c.lineCap = 'round';
      const legA = gallop * 5.5;
      c.beginPath();
      c.moveTo(-6, 3); c.lineTo(-10 - legA, 11);
      c.moveTo(6, 3); c.lineTo(10 + legA, 10);
      c.stroke();
      // Neck & Head
      c.fillStyle = '#a86c3b';
      c.beginPath(); c.moveTo(6, -2); c.lineTo(12, -10); c.lineTo(18, -9); c.lineTo(14, -4); c.lineTo(10, 1); c.closePath(); c.fill();
      // Golden Jingle-Bell Collar
      c.strokeStyle = '#ffd978'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(7, -3); c.lineTo(11, 0); c.stroke();
      // Antlers
      c.strokeStyle = '#e8cba0'; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(11, -10); c.lineTo(12, -18); c.moveTo(12, -14); c.lineTo(16, -16); c.moveTo(11.5, -13); c.lineTo(8, -16);
      c.stroke();
      // Rudolph's Iconic Radiant Ruby Nose!
      if (idx === 3) {
        c.save(); c.globalCompositeOperation = 'lighter';
        c.drawImage(sprites.glows.rose, 10, -17, 18, 18);
        c.restore();
        c.fillStyle = '#ff384e';
        c.beginPath(); c.arc(18.5, -8.5, 2.7, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    });

    c.restore();
  }

  // Luminous Floating Sky Calligraphy When Santa Bids Farewell & Says "Merry Christmas!"
  function drawSantaMerryChristmasBanner(c, width, height, t) {
    if (santaCeremony.greetingAlpha <= 0.02 || portals.mode !== 'tree') return;
    const a = santaCeremony.greetingAlpha;
    const cx = width * 0.5;
    const cy = Math.max(106, Math.min(height * 0.26, height * 0.21)) - (1 - a) * 12;
    const titlePx = Math.min(44, Math.max(24, width * 0.036));
    const subPx = Math.min(16.5, Math.max(12.5, width * 0.014));

    c.save();
    c.globalAlpha = a;

    // Soft rose-gold atmospheric sky halo behind text
    const haloW = Math.min(width * 0.82, 460);
    const hg = c.createRadialGradient(cx, cy + 8, 12, cx, cy + 8, haloW * 0.62);
    hg.addColorStop(0, 'rgba(20, 14, 34, 0.66)');
    hg.addColorStop(0.55, 'rgba(32, 22, 46, 0.28)');
    hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = hg; c.beginPath(); c.ellipse(cx, cy + 8, haloW * 0.65, 68, 0, 0, Math.PI * 2); c.fill();

    // Floating Apple-glass golden calligraphy ribbon
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = 'rgba(255, 208, 124, 0.95)'; c.shadowBlur = 24;
    c.fillStyle = '#fff9ec';
    c.font = `italic 600 ${titlePx}px Georgia, "Times New Roman", "Songti SC", serif`;
    c.fillText('“ Merry Christmas ! ”', cx, cy);

    c.shadowColor = 'rgba(255, 168, 198, 0.85)'; c.shadowBlur = 14;
    c.fillStyle = '#ffe2a6';
    c.font = `500 ${subPx}px -apple-system, "PingFang SC", sans-serif`;
    c.fillText(`✦ ${activeProfile.santaGreetingSub} ✦`, cx, cy + titlePx * 0.82);

    // Subtle twinkling stars flanking the speech ribbon
    c.save(); c.globalCompositeOperation = 'lighter';
    const pulse = 0.7 + 0.3 * Math.sin(t * 5);
    c.globalAlpha = a * pulse;
    c.drawImage(sprites.glows.gold, cx - haloW * 0.42 - 14, cy - 14, 28, 28);
    c.drawImage(sprites.glows.gold, cx + haloW * 0.42 - 14, cy - 14, 28, 28);
    c.restore();

    c.restore();
  }

  function drawFireworks(c) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < fireworks.length; i++) {
      const fw = fireworks[i];
      if (fw.stage === 'rocket') {
        for (let j = 0; j < fw.trail.length; j++) {
          const tp = fw.trail[j], a = (j / fw.trail.length) * 0.85;
          c.fillStyle = `rgba(255, 232, 172, ${a.toFixed(2)})`; c.beginPath(); c.arc(tp.x, tp.y, 1.5 + a * 1.4, 0, Math.PI * 2); c.fill();
        }
        c.drawImage(sprites.glows.gold, fw.x - 12, fw.y - 12, 24, 24);
      } else {
        for (let j = 0; j < fw.sparks.length; j++) {
          const sp = fw.sparks[j]; if (sp.life <= 0) continue;
          c.globalAlpha = Math.max(0, sp.life); c.strokeStyle = sp.color; c.lineWidth = sp.size * (0.5 + 0.5 * sp.life); c.lineCap = 'round';
          c.beginPath(); c.moveTo(sp.px, sp.py); c.lineTo(sp.x, sp.y); c.stroke();
          if (sp.life > 0.55 && j % 3 === 0) c.drawImage(sprites.glows.gold, sp.x - 8, sp.y - 8, 16, 16);
        }
      }
    }
    c.restore();
  }

  /* =========================================================================
   * 7. OPEN-AIR SNOWY PLAZA RING, TOWN STREETLAMPS, BENCH, GIFTS & EXPRESS TRAIN
   * ========================================================================= */
  function drawSnowyPlazaGroundDetails(c, t, ignition) {
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.35);
    if (fade <= 0.01) return;
    c.save(); c.globalAlpha = fade;

    // 1. Warm Golden Light Pool Cast Onto the Open Snowy Town Square Beneath the 10-Meter Tree!
    const centerP = project3D(0, 0.01, 0);
    const poolR = 2.15 * centerP.p;
    const poolRy = Math.max(24, poolR * Math.abs(Math.sin(cam.rotX) * 1.15 + 0.22));
    if (ignition > 0.05) {
      const pg = c.createRadialGradient(centerP.sx, centerP.sy, 6, centerP.sx, centerP.sy, poolR);
      pg.addColorStop(0, `rgba(255, 218, 136, ${(0.44 * ignition).toFixed(3)})`);
      pg.addColorStop(0.5, `rgba(255, 194, 108, ${(0.18 * ignition).toFixed(3)})`);
      pg.addColorStop(1, 'rgba(255, 180, 90, 0)');
      c.fillStyle = pg; c.beginPath(); c.ellipse(centerP.sx, centerP.sy, poolR, poolRy, 0, 0, Math.PI * 2); c.fill();
    }

    // 2. Soft Natural Snow Mound Cushion & Low Snow-Blanketed Stone Curb Ring Around the 10m Tree Base
    const RCurb = 1.66, segs = 64;
    c.strokeStyle = 'rgba(130, 155, 185, 0.42)'; c.lineWidth = Math.max(2.5, 0.042 * centerP.p);
    c.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const p = project3D(Math.cos(a) * RCurb, 0.01, Math.sin(a) * RCurb);
      i === 0 ? c.moveTo(p.sx, p.sy) : c.lineTo(p.sx, p.sy);
    }
    c.stroke();

    // Subtle snow-dusted cobblestone ring highlight
    c.strokeStyle = 'rgba(255, 255, 255, 0.58)'; c.lineWidth = Math.max(1.5, 0.022 * centerP.p);
    c.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const p = project3D(Math.cos(a) * (RCurb - 0.03), 0.022, Math.sin(a) * (RCurb - 0.03));
      i === 0 ? c.moveTo(p.sx, p.sy) : c.lineTo(p.sx, p.sy);
    }
    c.stroke();

    // 3. Holiday Town Plaza Brass Express Rails Embedded Gently in the Fresh Snow
    const RTrackInner = TRAIN_RADIUS - 0.055, RTrackOuter = TRAIN_RADIUS + 0.055;
    c.strokeStyle = 'rgba(92, 66, 46, 0.55)'; c.lineWidth = 1.8;
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2;
      const pIn = project3D(Math.cos(a) * (RTrackInner - 0.02), 0.012, Math.sin(a) * (RTrackInner - 0.02));
      const pOut = project3D(Math.cos(a) * (RTrackOuter + 0.02), 0.012, Math.sin(a) * (RTrackOuter + 0.02));
      c.beginPath(); c.moveTo(pIn.sx, pIn.sy); c.lineTo(pOut.sx, pOut.sy); c.stroke();
    }
    for (const rRail of [RTrackInner, RTrackOuter]) {
      c.strokeStyle = 'rgba(235, 198, 120, 0.80)'; c.lineWidth = 1.5; c.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2, pr = project3D(Math.cos(a) * rRail, 0.016, Math.sin(a) * rRail);
        i === 0 ? c.moveTo(pr.sx, pr.sy) : c.lineTo(pr.sx, pr.sy);
      }
      c.stroke();
    }

    // 4. Soft Contact Shadow Directly Under the 10-Meter Tree Trunk & Companion Spruce
    const mainSh = project3D(0, 0.01, 0), rSh = 0.96 * mainSh.p;
    const sg = c.createRadialGradient(mainSh.sx, mainSh.sy, 4, mainSh.sx, mainSh.sy, rSh);
    sg.addColorStop(0, 'rgba(10, 22, 42, 0.52)'); sg.addColorStop(1, 'rgba(10, 22, 42, 0)');
    c.fillStyle = sg; c.beginPath(); c.ellipse(mainSh.sx, mainSh.sy, rSh, rSh * 0.24, 0, 0, Math.PI * 2); c.fill();

    c.restore();
  }

  function drawPlazaStreetlamp(c, pos, ignition, isChimeLamp = false) {
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.4); if (fade <= 0.02) return;
    const base = project3D(pos.x, 0.01, pos.z), top = project3D(pos.x, pos.height, pos.z), sc = top.p * 0.072;
    c.save(); c.globalAlpha = fade;

    // Warm golden light pool across snow beneath the Victorian town lamp!
    if (ignition > 0.08) {
      c.save(); c.globalCompositeOperation = 'lighter'; const pr = base.p * 0.48;
      const pg = c.createRadialGradient(base.sx, base.sy, 2, base.sx, base.sy, pr);
      pg.addColorStop(0, `rgba(255, 224, 140, ${(0.42 * ignition).toFixed(2)})`); pg.addColorStop(1, 'rgba(255, 190, 90, 0)');
      c.fillStyle = pg; c.beginPath(); c.ellipse(base.sx, base.sy, pr, pr * 0.36, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
    // Wrought-iron post + snow-dusted base
    c.strokeStyle = '#1e2533'; c.lineWidth = Math.max(2.4, sc * 0.28); c.lineCap = 'round';
    c.beginPath(); c.moveTo(base.sx, base.sy); c.lineTo(top.sx, top.sy); c.stroke();
    c.fillStyle = '#2d3648'; c.beginPath(); c.ellipse(base.sx, base.sy, sc * 0.52, sc * 0.22, 0, 0, Math.PI * 2); c.fill();
    // Decorative brass crossbar with holiday pine wreath
    c.strokeStyle = '#e0b152'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(top.sx - sc * 0.58, top.sy + sc * 0.52); c.lineTo(top.sx + sc * 0.58, top.sy + sc * 0.52); c.stroke();
    c.strokeStyle = '#1f6c44'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(top.sx, top.sy + sc * 0.85, sc * 0.28, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#d42c42'; c.beginPath(); c.arc(top.sx, top.sy + sc * 0.58, sc * 0.11, 0, Math.PI * 2); c.fill();

    // Glowing lantern head + fresh snow cap
    if (ignition > 0.08) {
      c.save(); c.globalCompositeOperation = 'lighter'; const gr = sc * 3.1; c.globalAlpha = fade * (0.48 + 0.42 * ignition);
      c.drawImage(sprites.glows.gold, top.sx - gr, top.sy - sc * 0.5 - gr, gr * 2, gr * 2); c.restore();
    }
    c.fillStyle = ignition > 0.12 ? '#fff4c8' : '#a89a82';
    c.beginPath(); c.moveTo(top.sx - sc * 0.36, top.sy); c.lineTo(top.sx - sc * 0.54, top.sy - sc * 0.88); c.lineTo(top.sx + sc * 0.54, top.sy - sc * 0.88); c.lineTo(top.sx + sc * 0.36, top.sy); c.closePath(); c.fill();
    c.fillStyle = '#f2f9ff';
    c.beginPath(); c.moveTo(top.sx - sc * 0.68, top.sy - sc * 0.84); c.quadraticCurveTo(top.sx, top.sy - sc * 1.48, top.sx + sc * 0.68, top.sy - sc * 0.84); c.closePath(); c.fill();

    if (isChimeLamp && portals.mode === 'tree') {
      interactiveHits.push({ type: 'chimeLamp', sx: top.sx, sy: top.sy + sc * 0.5, r: Math.max(24, sc * 1.6), z: top.z + 0.4 });
    }
    c.restore();
  }

  function drawSnowyParkBench(c) {
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.4); if (fade <= 0.02) return;
    const p = project3D(BENCH_POS.x, 0.10, BENCH_POS.z), sc = p.p * 0.13;
    c.save(); c.globalAlpha = fade; c.translate(p.sx, p.sy);
    // Cast iron legs
    c.strokeStyle = '#1f2634'; c.lineWidth = Math.max(1.8, sc * 0.14);
    c.beginPath(); c.moveTo(-sc * 1.1, sc * 0.55); c.lineTo(-sc * 1.1, -sc * 0.35); c.moveTo(sc * 1.1, sc * 0.55); c.lineTo(sc * 1.1, -sc * 0.35); c.stroke();
    // Timber slats
    c.fillStyle = '#5c3924';
    c.fillRect(-sc * 1.35, -sc * 0.52, sc * 2.7, sc * 0.24);
    c.fillRect(-sc * 1.35, -sc * 0.18, sc * 2.7, sc * 0.22);
    c.fillRect(-sc * 1.40, sc * 0.14, sc * 2.8, sc * 0.22);
    // Fresh fluffy snow pillows resting on the bench!
    c.fillStyle = '#edf6ff';
    c.beginPath(); c.roundRect(-sc * 1.38, -sc * 0.62, sc * 2.76, sc * 0.15, sc * 0.08); c.fill();
    c.beginPath(); c.roundRect(-sc * 1.42, sc * 0.06, sc * 2.84, sc * 0.14, sc * 0.07); c.fill();
    c.restore();
  }

  function drawTreeTrunk(c, ox = 0, oz = 0, height = 0.46, radius = 0.145) {
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.4); if (fade <= 0.02) return;
    const trBot = project3D(ox, 0.01, oz), trTop = project3D(ox + appState.treeSwayX * 0.06, height, oz + appState.treeSwayZ * 0.06), trW = radius * trBot.p;
    c.save(); c.globalAlpha = fade;
    const barkG = c.createLinearGradient(trBot.sx - trW, trBot.sy, trBot.sx + trW, trBot.sy);
    barkG.addColorStop(0, '#29170d'); barkG.addColorStop(0.45, '#5e3820'); barkG.addColorStop(1, '#1d0f08');
    c.fillStyle = barkG; c.beginPath(); c.moveTo(trBot.sx - trW, trBot.sy); c.lineTo(trTop.sx - trW * 0.76, trTop.sy); c.lineTo(trTop.sx + trW * 0.76, trTop.sy); c.lineTo(trBot.sx + trW, trBot.sy); c.closePath(); c.fill();
    c.restore();
  }

  // Enhanced 3D Gift Box Supporting Spinning Rotating Mid-Air Descent & Snowy Bounce!
  function drawGiftBox3D(c, gift, ignition) {
    if (gift.dropState === 'waiting') return;
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.35); if (fade <= 0.02) return;

    const bounceY = gift.bounce > 0 ? Math.abs(Math.sin(gift.bounce * Math.PI * 2.2)) * 0.12 * gift.bounce : 0;
    const cx = gift.wx, cy = gift.wy + bounceY, cz = gift.wz;
    const hw = gift.w * 0.5, hd = gift.d * 0.5, h = gift.h;
    const ca = Math.cos(gift.spinAngle), sa = Math.sin(gift.spinAngle);
    const ct = Math.cos(gift.tilt), st = Math.sin(gift.tilt);

    const makePt = (lx, ly, lz) => {
      // Apply gentle tumbling tilt around local center while spinning in air!
      const cyOff = ly - h * 0.5;
      const tx = lx * ct - cyOff * st;
      const ty = lx * st + cyOff * ct + h * 0.5;
      return project3D(cx + tx * ca - lz * sa, cy + ty, cz + tx * sa + lz * ca);
    };

    const lift = gift.openAnim * 0.13;
    const b0 = makePt(-hw, 0, -hd), b1 = makePt(hw, 0, -hd), b2 = makePt(hw, 0, hd), b3 = makePt(-hw, 0, hd);
    const t0 = makePt(-hw, h, -hd), t1 = makePt(hw, h, -hd), t2 = makePt(hw, h, hd), t3 = makePt(-hw, h, hd);
    const centerP = project3D(cx, cy + h * 0.52, cz);

    if (portals.mode === 'tree' && gift.dropState === 'landed') {
      interactiveHits.push({ type: 'gift', gift, sx: centerP.sx, sy: centerP.sy, r: Math.max(24, gift.w * centerP.p * 0.85), z: centerP.z + 0.1 });
    }

    c.save(); c.globalAlpha = fade;

    // Soft snow shadow beneath landed gift box
    if (gift.dropState === 'landed') {
      const shP = project3D(cx, 0.01, cz), shR = gift.w * 0.68 * shP.p;
      c.fillStyle = 'rgba(18, 34, 58, 0.34)';
      c.beginPath(); c.ellipse(shP.sx, shP.sy, shR, shR * 0.36, 0, 0, Math.PI * 2); c.fill();
    } else {
      // Luminous golden aura halo while spinning & falling from Santa's sleigh!
      c.save(); c.globalCompositeOperation = 'lighter';
      const gr = gift.w * 1.75 * centerP.p;
      c.globalAlpha = 0.72 * fade;
      c.drawImage(sprites.glows.gold, centerP.sx - gr, centerP.sy - gr, gr * 2, gr * 2);
      c.restore();
    }

    const faces = [
      { pts: [b0, b1, t1, t0], col: gift.colorFront },
      { pts: [b1, b2, t2, t1], col: gift.colorSide },
      { pts: [b2, b3, t3, t2], col: gift.colorFront },
      { pts: [b3, b0, t0, t3], col: gift.colorSide }
    ];
    faces.sort((a, b) => (a.pts[0].z + a.pts[1].z + a.pts[2].z + a.pts[3].z) - (b.pts[0].z + b.pts[1].z + b.pts[2].z + b.pts[3].z));
    for (let i = 2; i < 4; i++) {
      const f = faces[i], [p0, p1, p2, p3] = f.pts;
      c.fillStyle = f.col; c.beginPath(); c.moveTo(p0.sx, p0.sy); c.lineTo(p1.sx, p1.sy); c.lineTo(p2.sx, p2.sy); c.lineTo(p3.sx, p3.sy); c.closePath(); c.fill();
      c.strokeStyle = gift.ribbon; c.lineWidth = Math.max(2.3, 0.038 * centerP.p);
      c.beginPath(); c.moveTo((p0.sx + p1.sx) * 0.5, (p0.sy + p1.sy) * 0.5); c.lineTo((p3.sx + p2.sx) * 0.5, (p3.sy + p2.sy) * 0.5); c.stroke();
    }
    if (gift.openAnim > 0.05) {
      c.save(); c.globalCompositeOperation = 'lighter'; const glowS = 0.48 * centerP.p * gift.openAnim;
      c.globalAlpha = 0.85 * gift.openAnim * fade; c.drawImage(sprites.glows.gold, centerP.sx - glowS, centerP.sy - glowS * 1.15, glowS * 2, glowS * 2); c.restore();
    }
    if (gift.openAnim < 0.92) {
      c.save(); c.globalAlpha = (1 - gift.openAnim * 0.85) * fade;
      const l0 = makePt(-hw * 1.05, h + lift, -hd * 1.05), l1 = makePt(hw * 1.05, h + lift, -hd * 1.05), l2 = makePt(hw * 1.05, h + lift, hd * 1.05), l3 = makePt(-hw * 1.05, h + lift, hd * 1.05);
      c.fillStyle = gift.colorTop; c.beginPath(); c.moveTo(l0.sx, l0.sy); c.lineTo(l1.sx, l1.sy); c.lineTo(l2.sx, l2.sy); c.lineTo(l3.sx, l3.sy); c.closePath(); c.fill();
      c.strokeStyle = gift.ribbon; c.lineWidth = Math.max(2.3, 0.038 * centerP.p);
      c.beginPath(); c.moveTo((l0.sx + l1.sx) * 0.5, (l0.sy + l1.sy) * 0.5); c.lineTo((l2.sx + l3.sx) * 0.5, (l2.sy + l3.sy) * 0.5);
      c.moveTo((l1.sx + l2.sx) * 0.5, (l1.sy + l2.sy) * 0.5); c.lineTo((l3.sx + l0.sx) * 0.5, (l3.sy + l0.sy) * 0.5); c.stroke();
      const bowP = makePt(0, h + lift + 0.02, 0), br = 0.048 * bowP.p; c.fillStyle = gift.ribbon;
      c.beginPath(); c.ellipse(bowP.sx - br * 0.85, bowP.sy - br * 0.35, br, br * 0.55, -0.4, 0, Math.PI * 2); c.ellipse(bowP.sx + br * 0.85, bowP.sy - br * 0.35, br, br * 0.55, 0.4, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    if (!appState.openedGifts.has(gift.id) && ignition > 0.3 && gift.dropState === 'landed') {
      const pulse = 0.5 + 0.5 * Math.sin(time * 3.2 + gift.id * 1.4), spP = makePt(0, h + 0.06, 0), sr = 0.15 * spP.p;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = (0.35 + 0.5 * pulse) * fade;
      c.drawImage(sprites.glows.gold, spP.sx - sr, spP.sy - sr, sr * 2, sr * 2); c.restore();
    }
    c.restore();
  }

  function drawTrainCar(c, carIndex, angle, ignition) {
    const fade = Math.max(0, 1 - portals.scatterProgress * 1.35); if (fade <= 0.02) return;
    const wx = Math.cos(angle) * TRAIN_RADIUS, wz = Math.sin(angle) * TRAIN_RADIUS;
    const p = project3D(wx, 0.08, wz), nextP = project3D(Math.cos(angle + 0.12) * TRAIN_RADIUS, 0.08, Math.sin(angle + 0.12) * TRAIN_RADIUS);
    const dirAngle = Math.atan2(nextP.sy - p.sy, nextP.sx - p.sx), scale = p.p * 0.138;
    if (carIndex === 0 && portals.mode === 'tree') interactiveHits.push({ type: 'train', sx: p.sx, sy: p.sy, r: Math.max(24, scale * 1.6), z: p.z + 0.4 });
    c.save(); c.globalAlpha = fade; c.translate(p.sx, p.sy);
    const flipX = Math.cos(dirAngle) < 0 ? -1 : 1; c.scale(flipX, 1); c.rotate(Math.sin(dirAngle) * 0.22 * flipX);
    if (carIndex === 0) {
      if (ignition > 0.1) {
        c.save(); c.globalCompositeOperation = 'lighter';
        const beamG = c.createRadialGradient(scale * 1.05, -scale * 0.1, 1, scale * 1.6, 0, scale * 1.6);
        beamG.addColorStop(0, `rgba(255, 240, 178, ${(0.78 * ignition).toFixed(2)})`); beamG.addColorStop(1, 'rgba(255, 200, 96, 0)');
        c.fillStyle = beamG; c.beginPath(); c.moveTo(scale * 0.9, -scale * 0.18); c.lineTo(scale * 2.5, -scale * 0.55); c.lineTo(scale * 2.5, scale * 0.45); c.lineTo(scale * 0.9, scale * 0.08); c.closePath(); c.fill(); c.restore();
      }
      c.fillStyle = '#9e1c2e'; c.beginPath(); c.roundRect(-scale * 0.85, -scale * 0.42, scale * 1.65, scale * 0.58, scale * 0.14); c.fill();
      c.fillStyle = '#751220'; c.fillRect(-scale * 0.88, -scale * 0.88, scale * 0.68, scale * 0.52);
      c.fillStyle = '#ffe594'; c.fillRect(-scale * 0.72, -scale * 0.74, scale * 0.36, scale * 0.26);
      c.fillStyle = '#e5b34c'; c.fillRect(scale * 0.32, -scale * 0.88, scale * 0.24, scale * 0.50); c.fillRect(-scale * 0.04, -scale * 0.42, scale * 0.10, scale * 0.58); c.fillRect(scale * 0.44, -scale * 0.42, scale * 0.08, scale * 0.58);
      c.beginPath(); c.arc(scale * 0.0, -scale * 0.44, scale * 0.18, Math.PI, 0); c.fill();
      c.beginPath(); c.moveTo(scale * 0.8, -scale * 0.1); c.lineTo(scale * 1.1, scale * 0.26); c.lineTo(scale * 0.78, scale * 0.26); c.closePath(); c.fill();
      c.strokeStyle = '#1e7848'; c.lineWidth = 2.2; c.beginPath(); c.arc(scale * 0.82, -scale * 0.16, scale * 0.13, 0, Math.PI * 2); c.stroke();
    } else {
      c.fillStyle = carIndex === 1 ? '#16523b' : '#8c1d32'; c.beginPath(); c.roundRect(-scale * 0.78, -scale * 0.66, scale * 1.56, scale * 0.82, scale * 0.14); c.fill();
      c.fillStyle = '#eef6ff'; c.beginPath(); c.roundRect(-scale * 0.84, -scale * 0.75, scale * 1.68, scale * 0.16, scale * 0.08); c.fill();
      c.fillStyle = ignition > 0.1 ? '#ffea9e' : '#a88a54';
      for (const wxOff of [-0.48, -0.08, 0.32]) { c.beginPath(); c.roundRect(scale * wxOff, -scale * 0.48, scale * 0.28, scale * 0.32, scale * 0.07); c.fill(); }
      c.fillStyle = '#e8ba58'; c.fillRect(-scale * 0.76, -scale * 0.04, scale * 1.52, scale * 0.08);
    }
    c.fillStyle = '#d9a442';
    for (const wxOff of [-0.52, 0.0, 0.52]) { c.beginPath(); c.arc(scale * wxOff, scale * 0.24, scale * 0.17, 0, Math.PI * 2); c.fill(); }
    c.restore();
  }

  function drawCrowningStar(c, wx, wy, wz, sizeMult, t, ignition, isMain) {
    const scatterFade = Math.max(0, 1 - portals.scatterProgress * 1.3); if (scatterFade <= 0.02) return;
    const [tx, ty, tz] = transformTreePoint(wx, wy, wz, isMain ? 0 : -0.9, isMain ? 1.0 : 0.7, isMain ? 0 : 0.6, isMain ? 1.0 : 0.65);
    const sp = project3D(tx, ty, tz);
    const baseR = 0.27 * sizeMult * sp.p * (0.85 + 0.15 * ignition + (isMain ? appState.starBurst * 0.25 : 0));
    if (isMain && portals.mode === 'tree') interactiveHits.push({ type: 'star', sx: sp.sx, sy: sp.sy, r: Math.max(26, baseR * 1.45), z: sp.z + 2 });

    c.save(); c.globalAlpha = scatterFade; c.translate(sp.sx, sp.sy);
    if (ignition > 0.05) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const glowR = baseR * (3.6 + 0.45 * Math.sin(t * 2.2) + (isMain ? appState.starBurst * 1.7 + appState.musicBeat * 0.55 : 0));
      c.globalAlpha = (0.52 + 0.34 * ignition) * scatterFade;
      c.drawImage(sprites.glows.gold, -glowR, -glowR, glowR * 2, glowR * 2);
      if (isMain) {
        c.rotate(t * 0.18);
        for (let i = 0; i < 8; i++) {
          c.rotate(Math.PI / 4);
          const rayLen = baseR * (i % 2 === 0 ? 3.2 : 2.1) * (0.9 + 0.15 * Math.sin(t * 3 + i));
          const rg = c.createLinearGradient(0, 0, 0, -rayLen);
          rg.addColorStop(0, `rgba(255, 248, 212, ${(0.46 * ignition).toFixed(3)})`); rg.addColorStop(1, 'rgba(255, 224, 140, 0)');
          c.fillStyle = rg; c.beginPath(); c.moveTo(-baseR * 0.15, 0); c.lineTo(0, -rayLen); c.lineTo(baseR * 0.15, 0); c.closePath(); c.fill();
        }
      }
      c.restore();
    }
    const spin = Math.sin(cam.rotY * 2 + t * 0.6) * 0.18; c.scale(1 - Math.abs(spin) * 0.18, 1);
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2 - Math.PI * 0.5, aL = a0 - Math.PI / 8, aR = a0 + Math.PI / 8;
      const outerR = i % 2 === 0 ? baseR : baseR * 0.64, innerR = baseR * 0.28;
      c.fillStyle = ignition > 0.2 ? '#fff6cf' : '#c9b88c';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR); c.lineTo(Math.cos(aL) * innerR, Math.sin(aL) * innerR); c.closePath(); c.fill();
      c.fillStyle = ignition > 0.2 ? '#e3a63b' : '#85704a';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR); c.lineTo(Math.cos(aR) * innerR, Math.sin(aR) * innerR); c.closePath(); c.fill();
    }
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(0, 0, baseR * 0.16, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* =========================================================================
   * 8. MAIN 3D Z-SORTED RENDER PASS (10M TREE + DEPTH-SORTED ORBITING SANTA!)
   * ========================================================================= */
  const renderQueue = [];

  function draw3DScene(c, t, theme, ignition) {
    renderQueue.length = 0;
    const morph = appState.stardustMorph;
    const scatter = portals.scatterProgress;
    const useHeavyMain = theme.heavyFlocked;
    const glowKeys = appState.theme === 'crystal' ? ['ice', 'ice', 'gold', 'violet', 'ice']
      : (appState.theme === 'velvet' ? ['rose', 'gold', 'warm', 'rose', 'gold']
        : (appState.theme === 'stardust' ? ['gold', 'mint', 'ice', 'gold', 'violet']
          : ['gold', 'warm', 'gold', 'rose', 'mint']));

    renderQueue.push({ type: 'trunk', z: project3D(0, 0.24, 0).z, ox: 0, oz: 0, h: 0.48, r: 0.145 });
    renderQueue.push({ type: 'trunk', z: project3D(SNOW_TREE_OFFSET.x, 0.14, SNOW_TREE_OFFSET.z).z, ox: SNOW_TREE_OFFSET.x, oz: SNOW_TREE_OFFSET.z, h: 0.26, r: 0.068 });
    renderQueue.push({ type: 'lamp', z: project3D(PLAZA_LAMP_LEFT.x, 0.35, PLAZA_LAMP_LEFT.z).z + 0.02, pos: PLAZA_LAMP_LEFT, chime: true });
    renderQueue.push({ type: 'lamp', z: project3D(PLAZA_LAMP_RIGHT.x, 0.35, PLAZA_LAMP_RIGHT.z).z + 0.02, pos: PLAZA_LAMP_RIGHT, chime: false });
    renderQueue.push({ type: 'bench', z: project3D(BENCH_POS.x, 0.12, BENCH_POS.z).z + 0.01 });

    // TRUE 3D DEPTH-SORTED SANTA SLEIGH IN ACTS 3 & 4 (Flies BEHIND and IN FRONT of 10m Tree!)
    if (santaCeremony.active && santaCeremony.in3D) {
      const sp = project3D(santaCeremony.wx, santaCeremony.wy, santaCeremony.wz);
      renderQueue.push({ type: 'santa3D', z: sp.z + 0.12, sp });
    }

    const pineAlphaBase = Math.max(0, 1 - morph * 0.80) * Math.max(0, 1 - scatter * 1.45);
    if (pineAlphaBase > 0.03) {
      for (let i = 0; i < pineFronds.length; i++) {
        const f = pineFronds[i];
        const [tx, ty, tz] = transformTreePoint(f.wx, f.wy, f.wz, f.sdx, f.sdy, f.sdz, 1.0);
        const p = project3D(tx, ty, tz);
        renderQueue.push({ type: 'pine', z: p.z, p, f, alpha: pineAlphaBase, heavy: useHeavyMain });
      }
    }
    const snowTreeAlpha = Math.max(0, 1 - scatter * 1.45);
    if (snowTreeAlpha > 0.03) {
      for (let i = 0; i < snowTreeFronds.length; i++) {
        const f = snowTreeFronds[i];
        const [tx, ty, tz] = transformTreePoint(f.wx, f.wy, f.wz, f.sdx, f.sdy, f.sdz, 0.65);
        const p = project3D(tx, ty, tz);
        renderQueue.push({ type: 'pine', z: p.z, p, f, alpha: snowTreeAlpha, heavy: true });
      }
    }

    // 116 Harmonious Separated Christmas Tree Fragments (Glass Orbs, Sculpted Pine Sprigs & Jewel Baubles!)
    if (scatter > 0.05) {
      const eased = scatter * scatter * (3 - 2 * scatter);
      for (let i = 0; i < treeFragments.length; i++) {
        const fr = treeFragments[i];
        const orbAng = t * (fr.orbitSpd || 0) * eased;
        const ex = fr.endX * Math.cos(orbAng) - fr.endZ * Math.sin(orbAng);
        const ez = fr.endX * Math.sin(orbAng) + fr.endZ * Math.cos(orbAng);
        const fx = fr.startX + (ex - fr.startX) * eased;
        const fy = fr.startY + (fr.endY - fr.startY) * eased + Math.sin(t * 1.4 + fr.phase) * 0.11 * eased;
        const fz = fr.startZ + (ez - fr.startZ) * eased;
        const p = project3D(fx, fy, fz);
        renderQueue.push({ type: 'treeFrag', z: p.z, p, fr, alpha: Math.min(1, scatter * 1.35) });
      }
    }

    if (scatter < 0.70) {
      for (let i = 0; i < snowCushions.length; i++) {
        const sc = snowCushions[i]; if (sc.amount <= 0.05) continue;
        const [tx, ty, tz] = transformTreePoint(sc.wx, sc.wy, sc.wz, sc.sdx, sc.sdy, sc.sdz, sc.tree === 'main' ? 1.0 : 0.65);
        const p = project3D(tx, ty, tz);
        renderQueue.push({ type: 'snowCushion', z: p.z + 0.025, p, sc });
      }
      for (let i = 0; i < icicleNodes.length; i++) {
        const ic = icicleNodes[i];
        const [tx, ty, tz] = transformTreePoint(ic.wx, ic.wy, ic.wz, ic.sdx, ic.sdy, ic.sdz, 1.0);
        const p = project3D(tx, ty, tz);
        renderQueue.push({ type: 'icicle', z: p.z + 0.03, p, ic });
      }
      for (let i = 0; i < garlandPoints.length - 1; i++) {
        const a = garlandPoints[i], b = garlandPoints[i + 1];
        const [ax, ay, az] = transformTreePoint(a.wx, a.wy, a.wz, a.sdx, a.sdy, a.sdz, 1.0);
        const [bx, by, bz] = transformTreePoint(b.wx, b.wy, b.wz, b.sdx, b.sdy, b.sdz, 1.0);
        const pa = project3D(ax, ay, az), pb = project3D(bx, by, bz);
        renderQueue.push({ type: 'garland', z: (pa.z + pb.z) * 0.5 + 0.02, pa, pb, t: a.t, col: theme.garland, lw: 0.025 });
        const va = velvetRibbonPts[i], vb = velvetRibbonPts[i + 1];
        const [vax, vay, vaz] = transformTreePoint(va.wx, va.wy, va.wz, va.sdx, va.sdy, va.sdz, 1.0);
        const [vbx, vby, vbz] = transformTreePoint(vb.wx, vb.wy, vb.wz, vb.sdx, vb.sdy, vb.sdz, 1.0);
        const pva = project3D(vax, vay, vaz), pvb = project3D(vbx, vby, vbz);
        renderQueue.push({ type: 'garland', z: (pva.z + pvb.z) * 0.5 + 0.022, pa: pva, pb: pvb, t: va.t, col: theme.ribbon2, lw: 0.036 });
      }
    }

    for (let i = 0; i < fairyLights.length; i++) {
      const fl = fairyLights[i];
      const [tx, ty, tz] = transformTreePoint(fl.wx, fl.wy, fl.wz, fl.sdx, fl.sdy, fl.sdz, fl.tree === 'main' ? 1.0 : 0.65);
      const p = project3D(tx, ty, tz);
      renderQueue.push({ type: 'light', z: p.z + 0.04, p, fl, glowKey: glowKeys[fl.colorIdx % glowKeys.length] });
    }

    const sdVis = 0.22 + morph * 0.88 + scatter * 0.55;
    for (let i = 0; i < stardustRibbon.length; i++) {
      const sd = stardustRibbon[i];
      const a = sd.baseAng + t * (0.28 + morph * 0.42 + scatter * 0.35) * (sd.arm === 0 ? 1 : -0.7);
      const rad = sd.r * (1 + Math.sin(t * 1.4 + sd.phase) * 0.04 + scatter * 2.1);
      const p = project3D(Math.cos(a) * rad, sd.wy + scatter * (sd.t - 0.5) * 0.6, Math.sin(a) * rad);
      renderQueue.push({ type: 'stardust', z: p.z + 0.05, p, sd, vis: sdVis, glowKey: sd.arm === 0 ? 'gold' : (appState.theme === 'velvet' ? 'rose' : 'mint') });
    }

    if (scatter < 0.72) {
      for (let i = 0; i < ornaments.length; i++) {
        const o = ornaments[i], [tx, ty, tz] = transformTreePoint(o.wx, o.wy, o.wz, o.sdx, o.sdy, o.sdz, o.tree === 'main' ? 1.0 : 0.65);
        const p = project3D(tx, ty, tz); renderQueue.push({ type: 'ornament', z: p.z + 0.06, p, o });
      }
      for (let i = 0; i < christmasBells.length; i++) {
        const b = christmasBells[i], [tx, ty, tz] = transformTreePoint(b.wx, b.wy, b.wz, b.sdx, b.sdy, b.sdz, b.tree === 'main' ? 1.0 : 0.65);
        const p = project3D(tx, ty, tz); renderQueue.push({ type: 'bell', z: p.z + 0.075, p, b });
      }
      for (let i = 0; i < appState.userDecor.length; i++) {
        const d = appState.userDecor[i], [tx, ty, tz] = transformTreePoint(d.wx, d.wy, d.wz, d.wx * 1.2, 0.2, d.wz * 1.2, 1.0);
        const p = project3D(tx, ty, tz); renderQueue.push({ type: 'userDecor', z: p.z + 0.08, p, d });
      }
      for (let i = 0; i < appState.wishes.length; i++) {
        const w = appState.wishes[i]; if (w.pending) continue;
        const [tx, ty, tz] = transformTreePoint(w.wx, w.wy, w.wz, Math.cos(w.angle) * 1.2, 0.3, Math.sin(w.angle) * 1.2, 1.0);
        const p = project3D(tx, ty, tz); renderQueue.push({ type: 'wish', z: p.z + 0.09, p, w });
      }
    }
    for (let i = 0; i < appState.brushDots.length; i++) {
      const bd = appState.brushDots[i], [tx, ty, tz] = transformTreePoint(bd.wx, bd.wy, bd.wz, bd.wx * 1.2, 0.2, bd.wz * 1.2, 1.0);
      const p = project3D(tx, ty, tz); renderQueue.push({ type: 'brush', z: p.z + 0.072, p, bd });
    }

    // 5 Wrapped Gifts (both mid-air spinning falling AND landed softly on the snow beside the 10m tree!)
    for (let i = 0; i < gifts.length; i++) {
      const g = gifts[i];
      if (g.dropState === 'waiting') continue;
      const p = project3D(g.wx, g.wy + g.h * 0.4, g.wz);
      renderQueue.push({ type: 'gift', z: p.z + 0.06, g });
    }
    for (let car = 0; car < 3; car++) {
      const a = trainAngle - car * 0.22, p = project3D(Math.cos(a) * TRAIN_RADIUS, 0.08, Math.sin(a) * TRAIN_RADIUS);
      renderQueue.push({ type: 'train', z: p.z + 0.05, car, a });
    }
    for (let i = 0; i < fallingSnowClumps.length; i++) { const cl = fallingSnowClumps[i], p = project3D(cl.wx, cl.wy, cl.wz); renderQueue.push({ type: 'snowClump', z: p.z + 0.10, p, cl }); }
    for (let i = 0; i < bellWaves.length; i++) { const bw = bellWaves[i], p = project3D(bw.wx, bw.wy, bw.wz); renderQueue.push({ type: 'bellWave', z: p.z + 0.11, p, bw }); }
    for (let i = 0; i < trainSmoke.length; i++) { const sm = trainSmoke[i], p = project3D(sm.wx, sm.wy, sm.wz); renderQueue.push({ type: 'smoke', z: p.z + 0.05, p, sm }); }
    for (let i = 0; i < sparkles.length; i++) { const sp = sparkles[i], p = project3D(sp.wx, sp.wy, sp.wz); renderQueue.push({ type: 'sparkle', z: p.z + 0.09, p, sp }); }
    for (let i = 0; i < fireflies.length; i++) { const ff = fireflies[i], p = project3D(Math.cos(ff.ang) * ff.r, ff.y, Math.sin(ff.ang) * ff.r); renderQueue.push({ type: 'firefly', z: p.z + 0.06, p, ff }); }
    for (let i = 0; i < musicNotes.length; i++) { const mn = musicNotes[i], p = project3D(mn.wx, mn.wy, mn.wz); renderQueue.push({ type: 'musicNote', z: p.z + 0.10, p, mn }); }

    renderQueue.sort((a, b) => a.z - b.z);

    for (let i = 0; i < renderQueue.length; i++) {
      const item = renderQueue[i];
      if (item.type === 'trunk') { drawTreeTrunk(c, item.ox, item.oz, item.h, item.r); }
      else if (item.type === 'lamp') { drawPlazaStreetlamp(c, item.pos, ignition, item.chime); }
      else if (item.type === 'bench') { drawSnowyParkBench(c); }
      else if (item.type === 'santa3D') {
        const remainingGifts = santaCeremony.droppedMask.some(d => !d);
        drawDetailedSantaSleigh(c, santaCeremony.sx, santaCeremony.sy, santaCeremony.scale, santaCeremony.dir, santaCeremony.bank, santaCeremony.alpha, t, remainingGifts);
      } else if (item.type === 'pine') {
        const { p, f, alpha, heavy } = item, depthShade = Math.max(0.42, Math.min(1.0, 0.72 + p.z * 0.34)), sz = f.scale * p.p;
        const spr = heavy ? sprites.heavySnowPineSprites[f.spriteIdx] : sprites.pineSprites[f.spriteIdx];
        c.save(); c.globalAlpha = alpha * depthShade * (0.74 + 0.26 * ignition);
        c.translate(p.sx, p.sy); c.rotate(f.rot + Math.sin(t * 0.8 + f.phase) * 0.03 + appState.treeSwayX * 0.18);
        c.drawImage(spr, -sz * 0.5, -sz * 0.5, sz, sz); c.restore();
      } else if (item.type === 'treeFrag') {
        const { p, fr, alpha } = item, sz = fr.scale * p.p;
        const depthA = alpha * Math.max(0.42, Math.min(0.96, 0.72 + p.z * 0.22));
        c.save(); c.globalAlpha = depthA; c.translate(p.sx, p.sy);
        if (fr.fragKind === 'orb') {
          // Harmonious Luminous Crystal/Pearl Micro-Sphere Fragment!
          const pulse = 0.90 + 0.14 * Math.sin(t * 2.4 + fr.phase);
          const osz = sz * 2.2 * pulse;
          if (sprites.glassOrbs.length) c.drawImage(sprites.glassOrbs[fr.orbIdx % sprites.glassOrbs.length], -osz * 0.5, -osz * 0.5, osz, osz);
        } else if (fr.fragKind === 'jewel') {
          c.rotate(t * fr.rotSpeed + fr.phase);
          const jSpr = fr.jewelType === 'crystal' ? sprites.specials.crystal : (fr.jewelType === 'snowflake' ? sprites.specials.snowflake : sprites.baubles[fr.baubleColor]);
          c.drawImage(jSpr, -sz * 0.5, -sz * 0.5, sz, sz * (jSpr.height / jSpr.width));
          c.globalCompositeOperation = 'lighter'; c.globalAlpha = depthA * 0.55;
          c.drawImage(sprites.glows.gold, -sz * 0.65, -sz * 0.65, sz * 1.3, sz * 1.3);
        } else {
          // Delicate Mini Spruce Bough + Snow Cushion + Ornament Fragment
          c.rotate(t * fr.rotSpeed + fr.phase);
          c.drawImage(sprites.pineSprites[fr.pineIdx], -sz * 0.5, -sz * 0.5, sz, sz);
          if (fr.hasSnow) c.drawImage(sprites.snowCushions[0], -sz * 0.30, -sz * 0.34, sz * 0.60, sz * 0.36);
          const ornSpr = fr.ornKind === 'bell' ? sprites.specials.bell : (fr.ornKind === 'snowflake' ? sprites.specials.snowflake : sprites.baubles[fr.baubleColor]);
          c.drawImage(ornSpr, sz * 0.04, -sz * 0.10, sz * 0.36, sz * 0.40);
          c.globalCompositeOperation = 'lighter'; c.globalAlpha = depthA * 0.65;
          c.drawImage(sprites.glows.gold, -sz * 0.40, -sz * 0.40, sz * 0.80, sz * 0.80);
        }
        c.restore();
      } else if (item.type === 'snowCushion') {
        const { p, sc } = item, szW = sc.scale * p.p * (0.55 + 0.45 * sc.amount), szH = szW * (52 / 84);
        c.save(); c.globalAlpha = sc.amount * (p.z < -0.25 ? 0.55 : 0.96) * (1 - morph * 0.78) * Math.max(0, 1 - scatter * 1.45);
        c.translate(p.sx, p.sy); c.rotate(appState.treeSwayX * 0.15);
        c.drawImage(sprites.snowCushions[sc.variant], -szW * 0.5, -szH * 0.5, szW, szH); c.restore();
      } else if (item.type === 'icicle') {
        const { p, ic } = item, szW = ic.scale * p.p, szH = szW * (68 / 44);
        c.save(); c.globalAlpha = (p.z < -0.15 ? 0.35 : 0.85) * (1 - morph * 0.7) * Math.max(0, 1 - scatter * 1.45);
        c.drawImage(sprites.icicles[ic.variant], p.sx - szW * 0.5, p.sy - szH * 0.1, szW, szH); c.restore();
      } else if (item.type === 'garland') {
        const { pa, pb, col, lw } = item, lit = ignition > item.t * 0.92 ? 1 : 0.25;
        c.save(); c.strokeStyle = col;
        c.globalAlpha = Math.max(0.18, Math.min(0.95, 0.58 + item.z * 0.45)) * (0.28 + 0.56 * lit) * (1 - morph * 0.45) * Math.max(0, 1 - scatter * 1.5);
        c.lineWidth = Math.max(1.2, lw * pa.p);
        c.beginPath(); c.moveTo(pa.sx, pa.sy); c.lineTo(pb.sx, pb.sy); c.stroke(); c.restore();
      } else if (item.type === 'light') {
        const { p, fl, glowKey } = item, reveal = Math.max(0, Math.min(1, (ignition * 1.18 - fl.t) * 5.0));
        if (reveal <= 0.01) continue;
        let pulse = 1;
        if (appState.lightMode === 'breathe') pulse = 0.55 + 0.45 * Math.sin(t * fl.speed + fl.phase);
        else if (appState.lightMode === 'spiral') pulse = 0.35 + 0.65 * Math.max(0, Math.sin(fl.t * 14 - t * 4.5));
        else if (appState.lightMode === 'music') pulse = 0.38 + 0.42 * (0.5 + 0.5 * Math.sin(fl.t * 10 + appState.musicNotePhase)) + appState.musicBeat * 0.55;
        else pulse = 0.86 + 0.14 * Math.sin(t * 1.4 + fl.phase);
        const totalGlow = Math.min(1.65, (pulse + fl.boost) * reveal), apexAtten = 1 - Math.pow(fl.t, 2.0) * 0.44;
        const r = fl.size * p.p * (1.15 + totalGlow * 0.62) * apexAtten;
        c.save(); c.globalCompositeOperation = 'lighter';
        c.globalAlpha = Math.min(0.88, totalGlow * (p.z < -0.15 ? 0.30 + morph * 0.32 : 1.0) * (0.82 - morph * 0.24) * apexAtten);
        c.drawImage(sprites.glows[glowKey], p.sx - r, p.sy - r, r * 2, r * 2); c.restore();
      } else if (item.type === 'stardust') {
        const { p, sd, vis, glowKey } = item, tw = 0.45 + 0.55 * Math.sin(t * 2.6 + sd.phase), apexAtten = 1 - Math.pow(sd.t, 1.8) * 0.52;
        const r = sd.size * p.p * (0.78 + morph * 0.82 + scatter * 0.45) * (0.68 + 0.48 * tw) * apexAtten;
        c.save(); c.globalCompositeOperation = 'lighter';
        c.globalAlpha = Math.min(0.85, vis * tw * Math.max(0.15, Math.min(1, ignition * 1.2)) * (p.z < 0 ? 0.32 : 0.68) * apexAtten);
        c.drawImage(sprites.glows[glowKey], p.sx - r, p.sy - r, r * 2, r * 2); c.restore();
      } else if (item.type === 'ornament') {
        const { p, o } = item, sz = o.scale * p.p;
        const spr = o.kind === 'bauble' ? sprites.baubles[theme.baubles[o.baubleSlot % theme.baubles.length]] : sprites.specials[o.kind];
        const depthA = (p.z < -0.18 ? 0.55 : 1.0) * Math.max(0, 1 - scatter * 1.45);
        c.save(); c.globalAlpha = depthA * (1 - morph * 0.35); c.translate(p.sx, p.sy);
        c.rotate(o.swing + Math.sin(t * 1.5 + o.phase) * 0.04 + appState.treeSwayX * 0.22);
        c.drawImage(spr, -sz * 0.5, -sz * 0.5, sz, sz * (spr.height / spr.width));
        if (o.glow > 0.04) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = o.glow * 0.95; c.drawImage(sprites.glows.gold, -sz, -sz, sz * 2, sz * 2); }
        c.restore();
        if (p.z > -0.1 && portals.mode === 'tree') interactiveHits.push({ type: 'ornament', o, sx: p.sx, sy: p.sy, r: Math.max(15, sz * 0.52), z: p.z });
      } else if (item.type === 'bell') {
        const { p, b } = item, sz = b.scale * p.p, spr = sprites.specials.bell;
        const depthA = (p.z < -0.18 ? 0.55 : 1.0) * Math.max(0, 1 - scatter * 1.45);
        c.save(); c.globalAlpha = depthA; c.translate(p.sx, p.sy);
        c.rotate(b.swing + Math.sin(t * 1.7 + b.phase) * 0.05 + appState.treeSwayX * 0.35);
        if (ignition > 0.25 && p.z > -0.1) {
          c.save(); c.globalCompositeOperation = 'lighter'; const gr = sz * (0.68 + b.glow * 0.65);
          c.globalAlpha = (0.28 + b.glow * 0.75) * depthA; c.drawImage(sprites.glows.gold, -gr, -gr, gr * 2, gr * 2); c.restore();
        }
        c.drawImage(spr, -sz * 0.5, -sz * 0.45, sz, sz * (spr.height / spr.width)); c.restore();
        if (p.z > -0.12 && portals.mode === 'tree') interactiveHits.push({ type: 'bell', b, sx: p.sx, sy: p.sy, r: Math.max(20, sz * 0.72), z: p.z + 0.35 });
      } else if (item.type === 'userDecor') {
        const { p, d } = item, sz = d.scale * p.p;
        const spr = d.type === 'bauble_ruby' ? sprites.baubles.ruby : (d.type === 'bauble_gold' ? sprites.baubles.gold : sprites.specials[d.type] || sprites.baubles.gold);
        c.save(); c.globalAlpha = Math.max(0, 1 - scatter * 1.45); c.translate(p.sx, p.sy); c.rotate(Math.sin(t * 1.8 + d.phase) * 0.05);
        c.drawImage(spr, -sz * 0.5, -sz * 0.5, sz, sz * (spr.height / spr.width)); c.restore();
      } else if (item.type === 'brush') {
        const { p, bd } = item, r = bd.size * p.p * (0.65 + 0.35 * Math.sin(t * 3.5 + bd.phase));
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = p.z < -0.15 ? 0.38 : 0.94;
        c.drawImage(sprites.glows.gold, p.sx - r, p.sy - r, r * 2, r * 2); c.restore();
      } else if (item.type === 'wish') {
        const { p, w } = item, sz = 0.168 * p.p;
        const spr = w.craft === 'bauble_ruby' ? sprites.baubles.ruby : (w.craft === 'bauble_gold' ? sprites.baubles.gold : sprites.specials[w.craft] || sprites.specials.lantern);
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.8 + w.angle);
        c.save(); c.globalAlpha = Math.max(0, 1 - scatter * 1.45); c.translate(p.sx, p.sy);
        c.save(); c.globalCompositeOperation = 'lighter'; const gr = sz * (0.95 + 0.28 * pulse + (w.glow || 0) * 0.5);
        c.globalAlpha = (p.z < -0.1 ? 0.35 : 0.85) * (0.65 + 0.35 * ignition) * Math.max(0, 1 - scatter * 1.45);
        c.drawImage(sprites.glows.gold, -gr, -gr, gr * 2, gr * 2);
        c.strokeStyle = `rgba(255, 236, 174, ${(0.35 + 0.45 * pulse).toFixed(2)})`; c.lineWidth = 1.25;
        c.beginPath(); c.arc(0, 0, sz * (0.62 + 0.1 * pulse), 0, Math.PI * 2); c.stroke(); c.restore();
        c.rotate((w.swing || 0) + Math.sin(t * 1.6 + w.angle) * 0.05);
        c.drawImage(spr, -sz * 0.5, -sz * 0.5, sz, sz * (spr.height / spr.width)); c.restore();
        if (p.z > -0.15 && portals.mode === 'tree') interactiveHits.push({ type: 'wish', w, sx: p.sx, sy: p.sy, r: Math.max(22, sz * 0.72), z: p.z + 0.45 });
      } else if (item.type === 'gift') { drawGiftBox3D(c, item.g, ignition); }
      else if (item.type === 'train') { drawTrainCar(c, item.car, item.a, ignition); }
      else if (item.type === 'snowClump') {
        const { p, cl } = item, r = cl.size * p.p; c.save(); c.globalAlpha = Math.max(0, cl.life * (cl.isPowder ? 0.65 : 0.94));
        if (cl.isPowder) c.drawImage(sprites.bokehSnow, p.sx - r * 1.8, p.sy - r * 1.8, r * 3.6, r * 3.6);
        else { c.translate(p.sx, p.sy); c.rotate(cl.rot); c.drawImage(sprites.snowCushions[0], -r * 1.3, -r * 0.85, r * 2.6, r * 1.7); }
        c.restore();
      } else if (item.type === 'bellWave') {
        const { p, bw } = item; c.save(); c.strokeStyle = '#ffebb0'; c.globalAlpha = bw.life * 0.85; c.lineWidth = 2.2 * bw.life;
        c.beginPath(); c.arc(p.sx, p.sy, bw.r * p.p, 0, Math.PI * 2); c.stroke(); c.restore();
      } else if (item.type === 'smoke') {
        const { p, sm } = item, r = sm.size * p.p; c.save(); c.globalAlpha = sm.life * 0.52; c.drawImage(sprites.bokehSnow, p.sx - r, p.sy - r, r * 2, r * 2); c.restore();
      } else if (item.type === 'sparkle') {
        const { p, sp } = item, r = sp.size * (p.p / 120) * (0.4 + 0.8 * sp.life);
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.max(0, sp.life); c.drawImage(sprites.glows.gold, p.sx - r * 3, p.sy - r * 3, r * 6, r * 6); c.restore();
      } else if (item.type === 'firefly') {
        const { p, ff } = item, tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.4 + ff.phase)), r = ff.size * (p.p / 135) * 3.5;
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = tw * (0.35 + 0.65 * ignition); c.drawImage(sprites.glows.gold, p.sx - r, p.sy - r, r * 2, r * 2); c.restore();
      } else if (item.type === 'musicNote') {
        const { p, mn } = item, fs = Math.max(11, 0.105 * p.p * (0.85 + 0.25 * Math.sin(t * 3 + mn.phase)));
        c.save(); c.globalAlpha = Math.sin(mn.life * Math.PI) * 0.85; c.font = `600 ${fs}px Georgia, serif`;
        c.fillStyle = '#ffe9a8'; c.shadowColor = 'rgba(255, 212, 110, 0.85)'; c.shadowBlur = 10; c.textAlign = 'center'; c.fillText(mn.glyph, p.sx, p.sy); c.restore();
      }
    }

    drawCrowningStar(c, 0, MAIN_TREE_TOP + 0.10, 0, 1.08, t, ignition, true);
    drawCrowningStar(c, SNOW_TREE_OFFSET.x, SNOW_TREE_OFFSET.height + 0.06, SNOW_TREE_OFFSET.z, 0.44, t, ignition, false);
  }

  function drawWishComets(c) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < wishComets.length; i++) {
      const wc = wishComets[i];
      for (let j = 0; j < wc.trail.length; j++) { const pt = wc.trail[j], a = (j / wc.trail.length) * 0.9, r = 4 + a * 12; c.globalAlpha = a; c.drawImage(sprites.glows.gold, pt.x - r, pt.y - r, r * 2, r * 2); }
    }
    c.restore();
  }

  function drawSnowfall(c) {
    c.save();
    for (let i = 0; i < snowParticles.length; i++) {
      const s = snowParticles[i];
      if (s.layer === 0) { c.globalAlpha = 0.56; c.fillStyle = '#eaf5ff'; c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill(); }
      else if (s.layer === 1) { c.save(); c.globalAlpha = 0.80; c.translate(s.x, s.y); c.rotate(s.rot); c.drawImage(sprites.snowflakes[s.variant], -s.r, -s.r, s.r * 2, s.r * 2); c.restore(); }
      else { c.globalAlpha = 0.36; c.drawImage(sprites.bokehSnow, s.x - s.r, s.y - s.r, s.r * 2, s.r * 2); }
    }
    c.restore();
  }

  /* =========================================================================
   * 9. SIMULATION UPDATE LOOP
   * ========================================================================= */
  let tickerTimer = 0;
  function updateSimulation(dt) {
    time += dt;
    portals.update(dt, audio);
    updateSantaCeremony(dt);
    updateFallingGifts(dt);

    tickerTimer += dt;
    if (tickerTimer > 7.0) {
      tickerTimer = 0;
      appState.tickerIdx = (appState.tickerIdx + 1) % BLESSING_TICKER.length;
      const el = document.getElementById('blessingTickerText');
      if (el) el.textContent = BLESSING_TICKER[appState.tickerIdx];
    }

    if (appState.ignited && appState.ignitionProgress < 1) appState.ignitionProgress = Math.min(1, appState.ignitionProgress + dt * 0.62);
    appState.stardustMorph += (THEMES[appState.theme].stardustTarget - appState.stardustMorph) * Math.min(1, dt * 3.2);

    if (audio.isPlaying && audio.usingRealAudio) {
      appState.musicBeat = Math.max(appState.musicBeat * Math.pow(0.08, dt), audio.sampleBeat(dt) * 0.72);
      appState.musicNotePhase += dt * 2.2;
    } else {
      appState.musicBeat = Math.max(0, appState.musicBeat - dt * 2.8);
    }

    // Update Norwegian Village Chimney Smoke
    for (let i = townChimneySmoke.length - 1; i >= 0; i--) {
      const sm = townChimneySmoke[i];
      sm.x += (sm.vx + Math.sin(time * 1.4 + i) * 6) * dt;
      sm.y += sm.vy * dt;
      sm.r += dt * 5.2;
      sm.life -= dt * 0.34;
      if (sm.life <= 0) townChimneySmoke.splice(i, 1);
    }

    if (appState.treeShakeActive && portals.mode === 'tree') {
      appState.treeSwayVelX += (Math.sin(time * 22) * 0.155 - appState.treeSwayX) * 85 * dt;
      appState.treeSwayVelZ += (Math.cos(time * 18) * 0.10 - appState.treeSwayZ) * 85 * dt;
      appState.treeShakeHoldTick += dt;
      if (appState.treeShakeHoldTick > 0.24) {
        appState.treeShakeHoldTick = 0;
        shakeSnowFromBranches(0, 1.9, 0, 2.4, true);
        audio.playSnowShake(0.65);
        const b = christmasBells[Math.floor(Math.random() * christmasBells.length)];
        b.swingVel += (Math.random() < 0.5 ? -1 : 1) * 14; b.glow = 1.0;
        audio.playChristmasBell(b.pitchIdx, 0.58);
        ornaments.forEach(o => { o.swingVel += (Math.random() - 0.5) * 4.5; });
      }
    } else {
      appState.treeSwayVelX += (-42 * appState.treeSwayX - 6.2 * appState.treeSwayVelX) * dt;
      appState.treeSwayVelZ += (-42 * appState.treeSwayZ - 6.2 * appState.treeSwayVelZ) * dt;
    }
    appState.treeSwayX += appState.treeSwayVelX * dt;
    appState.treeSwayZ += appState.treeSwayVelZ * dt;

    for (let i = 0; i < snowCushions.length; i++) {
      if (snowCushions[i].amount < 1.0 && !appState.treeShakeActive) snowCushions[i].amount = Math.min(1.0, snowCushions[i].amount + dt * 0.065);
    }
    for (let i = fallingSnowClumps.length - 1; i >= 0; i--) {
      const cl = fallingSnowClumps[i];
      cl.wx += cl.vx * dt; cl.wy += cl.vy * dt; cl.wz += cl.vz * dt;
      cl.vy -= (cl.isPowder ? 0.52 : 1.45) * dt; cl.vx *= Math.pow(0.42, dt); cl.vz *= Math.pow(0.42, dt); cl.rot += cl.vrot * dt;
      if (cl.wy < 0.02) { cl.wy = 0.02; cl.vy = 0; cl.vx *= 0.6; cl.vz *= 0.6; cl.life -= dt * 1.8; } else cl.life -= dt * (cl.isPowder ? 0.95 : 0.42);
      if (cl.life <= 0) fallingSnowClumps.splice(i, 1);
    }
    for (let i = bellWaves.length - 1; i >= 0; i--) { bellWaves[i].r += dt * 1.15; bellWaves[i].life -= dt * 1.45; if (bellWaves[i].life <= 0) bellWaves.splice(i, 1); }

    if (!pointer.dragging && !appState.decorMode && portals.mode !== 'portal') {
      if (appState.autoRotate) cam.rotY += dt * ((santaCeremony.active ? 0.09 : 0.16) + appState.swirlEnergy * 0.9);
      cam.rotY += cam.velY * dt; cam.velY *= Math.pow(0.06, dt);
    }
    cam.rotX += (cam.targetRotX - cam.rotX) * Math.min(1, dt * 8);
    cam.zoom += (cam.targetZoom - cam.zoom) * Math.min(1, dt * 8);

    appState.auroraBoost = Math.max(0, appState.auroraBoost - dt * 0.22);
    appState.swirlEnergy = Math.max(0, appState.swirlEnergy - dt * 0.34);
    appState.trainBoost = Math.max(0, appState.trainBoost - dt * 0.28);
    appState.starBurst = Math.max(0, appState.starBurst - dt * 0.85);
    appState.chimePostSpin = Math.max(0, appState.chimePostSpin - dt * 1.4);

    if (audio.isPlaying || appState.chimePostSpin > 0.05) {
      if (portals.mode === 'tree' && Math.random() < dt * (audio.isPlaying ? 1.8 : 6.0)) {
        const ang = Math.random() * Math.PI * 2;
        musicNotes.push({ wx: Math.cos(ang) * 1.5, wy: 0.12, wz: Math.sin(ang) * 1.5, vx: (Math.random() - 0.5) * 0.16, vy: 0.34 + Math.random() * 0.18, vz: (Math.random() - 0.5) * 0.16, glyph: Math.random() < 0.5 ? '♪' : '♫', phase: Math.random() * Math.PI * 2, life: 1.0 });
      }
    }
    for (let i = musicNotes.length - 1; i >= 0; i--) {
      const mn = musicNotes[i]; mn.wx += (mn.vx + Math.sin(time * 2.2 + mn.phase) * 0.08) * dt; mn.wy += mn.vy * dt; mn.wz += mn.vz * dt; mn.life -= dt * 0.36;
      if (mn.life <= 0) musicNotes.splice(i, 1);
    }

    if (pointer.dragging && !pointer.moved && portals.mode === 'tree' && !appState.decorMode && appState.ignited) appState.holdCharge = Math.min(1, appState.holdCharge + dt * 3.1);
    else appState.holdCharge = Math.max(0, appState.holdCharge - dt * 5.0);

    trainAngle += dt * ((appState.ignited ? 0.48 : 0.14) + appState.trainBoost * 0.95);
    if (appState.ignited && portals.mode === 'tree' && Math.random() < dt * (7 + appState.trainBoost * 10)) {
      const chAng = trainAngle + 0.04;
      trainSmoke.push({ wx: Math.cos(chAng) * TRAIN_RADIUS, wy: 0.20, wz: Math.sin(chAng) * TRAIN_RADIUS, vy: 0.22 + Math.random() * 0.12, size: 0.045, life: 1.0 });
    }
    for (let i = trainSmoke.length - 1; i >= 0; i--) { const sm = trainSmoke[i]; sm.wy += sm.vy * dt; sm.size += dt * 0.075; sm.life -= dt * 0.82; if (sm.life <= 0) trainSmoke.splice(i, 1); }

    for (let i = 0; i < ornaments.length; i++) { const o = ornaments[i]; o.swingVel += (-16 * o.swing - 3.2 * o.swingVel) * dt; o.swing += o.swingVel * dt; if (o.glow > 0) o.glow = Math.max(0, o.glow - dt * 1.2); }
    for (let i = 0; i < christmasBells.length; i++) { const b = christmasBells[i]; b.swingVel += (-22 * b.swing - 2.6 * b.swingVel) * dt; b.swing += b.swingVel * dt; if (b.glow > 0) b.glow = Math.max(0, b.glow - dt * 1.1); }
    for (let i = 0; i < appState.wishes.length; i++) { const w = appState.wishes[i]; if (w.swing) w.swing *= Math.pow(0.15, dt); if (w.glow) w.glow = Math.max(0, w.glow - dt * 0.9); }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i]; rp.r += dt * 2.3; rp.life -= dt * 1.1;
      for (let j = 0; j < fairyLights.length; j++) { const fl = fairyLights[j]; if (Math.abs(Math.hypot(fl.wx - rp.wx, fl.wy - rp.wy, fl.wz - rp.wz) - rp.r) < 0.24) fl.boost = Math.max(fl.boost, rp.life * 1.15); }
      if (rp.life <= 0) ripples.splice(i, 1);
    }
    for (let i = 0; i < fairyLights.length; i++) if (fairyLights[i].boost > 0) fairyLights[i].boost = Math.max(0, fairyLights[i].boost - dt * 2.2);
    for (let i = sparkles.length - 1; i >= 0; i--) { const sp = sparkles[i]; sp.wx += sp.vx * dt; sp.wy += sp.vy * dt; sp.wz += sp.vz * dt; sp.vy -= 0.72 * dt; sp.life -= sp.decay * dt; if (sp.life <= 0) sparkles.splice(i, 1); }
    for (let i = 0; i < fireflies.length; i++) { const ff = fireflies[i]; ff.ang += ff.speed * dt; ff.y += ff.vy * dt; if (ff.y > 3.9) { ff.y = 0.08; ff.r = 0.72 + Math.random() * 1.5; } }
    if (Math.random() < dt * 0.14) spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) { const s = shootingStars[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.25; if (s.life <= 0) shootingStars.splice(i, 1); }
    fwEngine.update(dt, W, H, appState.ignited && portals.mode === 'tree');
    for (let i = wishComets.length - 1; i >= 0; i--) {
      const wc = wishComets[i]; wc.t += dt * 1.15;
      const dest = project3D(wc.target.wx, wc.target.wy, wc.target.wz), u = Math.min(1, wc.t), inv = 1 - u;
      wc.trail.push({ x: inv * inv * wc.sx + 2 * inv * u * wc.cx + u * u * dest.sx, y: inv * inv * wc.sy + 2 * inv * u * wc.cy + u * u * dest.sy });
      if (wc.trail.length > 22) wc.trail.shift();
      if (wc.t >= 1) {
        wc.target.pending = false; wc.target.glow = 1.4;
        spawnSparkles(wc.target.wx, wc.target.wy, wc.target.wz, 34, '#fff2c2');
        ripples.push({ wx: wc.target.wx, wy: wc.target.wy, wz: wc.target.wz, r: 0.05, life: 1.0 });
        audio.playSparkleArpeggio(); wishComets.splice(i, 1); updateCounters();
        showToast('浪漫祝福已挂上十米圣诞树梢 · 点击发光星环即可重温');
      }
    }
    const swirl = appState.swirlEnergy;
    for (let i = 0; i < snowParticles.length; i++) {
      const s = snowParticles[i], sway = Math.sin(time * 0.9 + s.phase) * 18;
      if (swirl > 0.02) { const dx = s.x - cam.screenCX, dy = s.y - cam.screenCY, dist = Math.max(40, Math.hypot(dx, dy)); s.x += (-dy / dist * 290 * swirl + sway * 1.5) * dt; s.y += (dx / dist * 160 * swirl - 70 * swirl + s.vy * 0.5) * dt; }
      else { s.x += (s.vx + sway) * dt; s.y += s.vy * dt; }
      s.rot += s.vrot * (1 + swirl * 3) * dt;
      if (s.y > H + 30) { s.y = -24; s.x = Math.random() * W; } if (s.y < -40) { s.y = H + 20; s.x = Math.random() * W; }
      if (s.x > W + 30) s.x = -24; if (s.x < -30) s.x = W + 24;
    }
  }

  function renderFrame(targetCtx, width, height, includePortals = true) {
    const theme = THEMES[appState.theme], ignition = 0.20 + 0.80 * appState.ignitionProgress;
    interactiveHits = [];
    if (!includePortals || portals.warpProgress < 0.99) {
      drawOpenAirSalangenTown(targetCtx, width, height, time, theme, ignition);
      drawSnowyPlazaGroundDetails(targetCtx, time, ignition);
      draw3DScene(targetCtx, time, theme, ignition);
      // Unobstructed Foreground Fireworks Pass (Puppy, Kitten, Panda, Starry Sky, Words & Crown-Scatter NEVER blocked by tree!)
      fwEngine.drawForeground(targetCtx, time);
      drawWishComets(targetCtx);
      drawSnowfall(targetCtx);
      drawSantaMerryChristmasBanner(targetCtx, width, height, time);
      if (appState.holdCharge > 0.18 && portals.mode === 'tree') {
        targetCtx.save(); targetCtx.strokeStyle = appState.treeShakeActive ? '#ffffff' : 'rgba(255, 232, 168, 0.88)';
        targetCtx.lineWidth = appState.treeShakeActive ? 2.6 : 2.0;
        const r = 24 + (appState.treeShakeActive ? Math.sin(time * 24) * 5 + 8 : appState.holdCharge * 10);
        targetCtx.beginPath(); targetCtx.arc(appState.holdX, appState.holdY, r, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * appState.holdCharge); targetCtx.stroke(); targetCtx.restore();
      }
      if (includePortals) portals.drawCrystalShards(targetCtx, width, height, time, cam.rotY);
    }
    if (includePortals && portals.warpProgress > 0.01) portals.drawActivePortal(targetCtx, width, height, time);
  }

  let offlineRenderMode = false;
  function stepDeterministicFrame(dt = 1 / 60) {
    updateSimulation(dt);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    renderFrame(ctx, W, H, true);
  }
  function fastForwardSim(n, dt = 1 / 60) {
    for (let i = 0; i < n; i++) updateSimulation(dt);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    renderFrame(ctx, W, H, true);
  }

  function mainLoop(now) {
    if (!offlineRenderMode) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now; updateSimulation(dt);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); renderFrame(ctx, W, H, true);
    } else {
      lastFrameTime = now;
    }
    requestAnimationFrame(mainLoop);
  }

  /* =========================================================================
   * 10. UNIFIED TOUCH / MOUSE / LONG-PRESS / RIGHT-CLICK / SCROLL CONTROLLER
   * ========================================================================= */
  const pointer = { activePointers: new Map(), dragging: false, moved: false, startX: 0, startY: 0, lastX: 0, lastY: 0, pinchStartDist: 0, pinchStartZoom: 1, lastBrushTime: 0, longPressTimer: null, didLongPress: false };

  function placeDecorAt(px, py, isBrush = false) {
    const hit3D = screenToTreeSurface(px, py);
    if (!hit3D) { if (!isBrush) showToast('请轻触圣诞树枝叶处挂上饰品'); return; }
    if (isBrush) {
      const now = performance.now(); if (now - pointer.lastBrushTime < 35) return; pointer.lastBrushTime = now;
      appState.brushDots.push({ wx: hit3D.wx * 1.03, wy: hit3D.wy, wz: hit3D.wz * 1.03, size: 0.055 + Math.random() * 0.035, phase: Math.random() * Math.PI * 2 });
      if (appState.brushDots.length > 260) appState.brushDots.shift(); if (Math.random() < 0.25) audio.playChime(); return;
    }
    appState.userDecor.push({ wx: hit3D.wx * 1.03, wy: hit3D.wy, wz: hit3D.wz * 1.03, type: appState.decorTool, scale: 0.145, phase: Math.random() * Math.PI * 2 });
    spawnSparkles(hit3D.wx, hit3D.wy, hit3D.wz, 18, '#ffe9a8'); ripples.push({ wx: hit3D.wx, wy: hit3D.wy, wz: hit3D.wz, r: 0.04, life: 0.85 }); audio.playChime(); saveLocalState();
  }

  function handleCanvasTap(px, py) {
    audio.initContext();
    if (!appState.ignited) { triggerIgniteCeremony(); return; }
    if (portals.mode === 'portal') {
      const msg = portals.triggerWorldClick(px, py, W, H, audio);
      if (msg) showToast(msg);
      return;
    }
    if (portals.mode === 'scattered') {
      const shard = portals.hitTestShard(px, py);
      if (shard) enterPortalScene(shard.id); else audio.playChime();
      return;
    }
    if (appState.decorMode) { placeDecorAt(px, py, appState.decorTool === 'stardust_brush'); return; }

    let best = null;
    for (let i = 0; i < interactiveHits.length; i++) {
      const h = interactiveHits[i];
      if (Math.hypot(px - h.sx, py - h.sy) <= h.r && (!best || h.z > best.z)) best = h;
    }
    if (best) {
      if (best.type === 'wish') {
        const w = best.w; w.glow = 1.3; w.swing = 0.45; audio.playSparkleArpeggio();
        spawnSparkles(w.wx, w.wy, w.wz, 24, '#fff1bd'); ripples.push({ wx: w.wx, wy: w.wy, wz: w.wz, r: 0.05, life: 1.0 });
        openReadingCard(`致 ${appState.recipient || activeProfile.name} · 星梢祈愿`, 'WISH ORNAMENT', activeProfile.name.slice(-1), w.text, '—— ' + (w.author || '冬日祝福')); return;
      }
      if (best.type === 'bell') { ringChristmasBell(best.b, false); return; }
      if (best.type === 'gift') { openGift(best.gift); return; }
      if (best.type === 'train') {
        appState.trainBoost = 1.0; audio.playTrainWhistle();
        spawnSparkles(Math.cos(trainAngle) * TRAIN_RADIUS, 0.22, Math.sin(trainAngle) * TRAIN_RADIUS, 22, '#ffe08a');
        showToast('呜—— 萨兰广场特快鸣笛启程！'); return;
      }
      if (best.type === 'chimeLamp') {
        appState.chimePostSpin = 1.5; appState.trainBoost = Math.max(appState.trainBoost, 1.05); appState.auroraBoost = Math.max(appState.auroraBoost, 0.75);
        audio.playWindUpRatchet(); if (!audio.isPlaying) { audio.startTrack(audio.trackIndex); syncMusicUI(); }
        for (let k = 0; k < 8; k++) { const a = k * 0.78; musicNotes.push({ wx: PLAZA_LAMP_LEFT.x + Math.cos(a) * 0.25, wy: 0.9, wz: PLAZA_LAMP_LEFT.z + Math.sin(a) * 0.25, vx: Math.cos(a) * 0.25, vy: 0.42 + Math.random() * 0.22, vz: Math.sin(a) * 0.25, glyph: k % 2 === 0 ? '♪' : '♫', phase: k, life: 1.0 }); }
        showToast('广场路灯风铃奏响 · 暖光音符飘满萨兰雪夜！'); return;
      }
      if (best.type === 'star') {
        appState.starBurst = 1.25; appState.auroraBoost = 0.95; audio.playSparkleArpeggio();
        spawnSparkles(0, MAIN_TREE_TOP + 0.12, 0, 44, '#fff5c8'); ripples.push({ wx: 0, wy: MAIN_TREE_TOP, wz: 0, r: 0.05, life: 1.2 });
        showToast(`十米圣诞树圣星闪耀 · 愿 ${appState.recipient || activeProfile.name} 岁岁长明`); return;
      }
      if (best.type === 'moon') {
        spawnShootingStar(best.sx, best.sy);
        startSantaDeliveryCeremony(true);
        return;
      }
      if (best.type === 'ornament') {
        const o = best.o; o.swingVel += (Math.random() < 0.5 ? -1 : 1) * 7.5; o.glow = 1.1; audio.playChime(o.noteIdx);
        spawnSparkles(o.wx, o.wy, o.wz, 14, '#ffe8a8'); ripples.push({ wx: o.wx, wy: o.wy, wz: o.wz, r: 0.04, life: 0.9 });
        shakeSnowFromBranches(o.wx, o.wy, o.wz, 0.58, false); audio.playSnowShake(0.65);
        showToast('叮咚—— 挂饰轻晃，簌簌抖落枝头新雪！'); return;
      }
    }

    const treeHit = screenToTreeSurface(px, py);
    const snowTreeP = project3D(SNOW_TREE_OFFSET.x, SNOW_TREE_OFFSET.height * 0.52, SNOW_TREE_OFFSET.z);
    const hitSnowTree = Math.hypot(px - snowTreeP.sx, py - snowTreeP.sy) < snowTreeP.p * 0.62;
    if (treeHit || hitSnowTree) {
      const target = hitSnowTree ? { wx: SNOW_TREE_OFFSET.x, wy: SNOW_TREE_OFFSET.height * 0.55, wz: SNOW_TREE_OFFSET.z } : treeHit;
      const knocked = shakeSnowFromBranches(target.wx, target.wy, target.wz, hitSnowTree ? 0.65 : 0.82, false);
      appState.treeSwayVelX += (Math.random() < 0.5 ? -1 : 1) * 1.5; audio.playSnowShake(0.95);
      showToast(knocked > 0 ? '簌簌落雪—— 已将枝头积雪抖落！长按可摇动整棵十米圣诞树' : '枝头粉雪轻扬 · 长按树身可摇动整棵树与金铃');
      return;
    }

    if (py < H * 0.62) {
      const fwMsg = fwEngine.launchSmartSkyTap(px / W, py / H, W, H);
      if (fwMsg) showToast(fwMsg);
      if (Math.random() < 0.42) spawnShootingStar(px, py);
    } else audio.playChime();
  }

  function openGift(gift) {
    const isNew = !appState.openedGifts.has(gift.id);
    appState.openedGifts.add(gift.id); updateCounters(); saveLocalState();
    spawnSparkles(gift.targetWx, gift.h + 0.14, gift.targetWz, 38, '#ffe599');
    audio.playSparkleArpeggio();
    if (gift.effect === 'aurora') appState.auroraBoost = 1.4;
    else if (gift.effect === 'santa') setTimeout(() => startSantaDeliveryCeremony(true), 400);
    else if (gift.effect === 'fireworks') launchChoreographedFireworks();
    else if (gift.effect === 'train') { appState.trainBoost = 1.3; audio.playTrainWhistle(); }
    else if (gift.effect === 'swirl') triggerSwirl(false);
    openReadingCard(gift.title, gift.eyebrow, gift.seal, gift.body, gift.author);
    if (isNew && appState.openedGifts.size === gifts.length) {
      setTimeout(() => { appState.auroraBoost = 1.6; launchChoreographedFireworks(); showToast(`冬日奇迹解锁 · 圣诞老人送给${activeProfile.shortName}的 5 份礼盒已全部集齐！`); }, 900);
    }
  }

  canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); toggleScatterMode(); });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 2) return;
    canvas.setPointerCapture(e.pointerId);
    pointer.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointer.activePointers.size === 1) {
      pointer.dragging = true; pointer.moved = false; pointer.didLongPress = false;
      pointer.startX = pointer.lastX = e.clientX; pointer.startY = pointer.lastY = e.clientY;
      appState.holdX = e.clientX; appState.holdY = e.clientY; cam.velY = 0;
      if (appState.decorMode && appState.decorTool === 'stardust_brush' && portals.mode === 'tree') placeDecorAt(e.clientX, e.clientY, true);
      else if (portals.mode === 'tree' && !appState.decorMode && appState.ignited) {
        clearTimeout(pointer.longPressTimer);
        pointer.longPressTimer = setTimeout(() => {
          if (pointer.dragging && !pointer.moved && portals.mode === 'tree') {
            pointer.didLongPress = true; appState.treeShakeActive = true; appState.treeShakeHoldTick = 0.25;
            showToast('正在摇动十米圣诞树 · 漫天落雪与金铃齐鸣！');
          }
        }, 310);
      }
    } else if (pointer.activePointers.size === 2) {
      clearTimeout(pointer.longPressTimer); appState.treeShakeActive = false;
      const pts = Array.from(pointer.activePointers.values());
      pointer.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pointer.pinchStartZoom = portals.mode === 'portal' ? portals.targetCamZ : cam.targetZoom;
      pointer.moved = true;
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointer.dragging) {
      if (portals.mode === 'scattered') { const hit = portals.hitTestShard(e.clientX, e.clientY); portals.hoveredShardId = hit ? hit.id : null; canvas.style.cursor = hit ? 'pointer' : 'grab'; }
      else if (portals.mode === 'portal') {
        portals.setLookOffset((e.clientX / W) * 2 - 1, (e.clientY / H) * 2 - 1);
        if (portals.activePortalId === 'flowers') {
          const hitF = portals.hitTestFlower(e.clientX, e.clientY);
          portals.hoveredFlowerId = hitF ? hitF.id : null;
          canvas.style.cursor = (hitF || portals.focusedFlowerId) ? 'pointer' : 'move';
        } else {
          portals.hoveredFlowerId = null;
          canvas.style.cursor = 'move';
        }
      }
      else canvas.style.cursor = appState.decorMode ? 'crosshair' : 'grab';
      return;
    }
    if (!pointer.activePointers.has(e.pointerId)) return;
    pointer.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointer.activePointers.size === 2) {
      const pts = Array.from(pointer.activePointers.values()), dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pointer.pinchStartDist > 10) {
        if (portals.mode === 'portal') portals.targetCamZ = Math.max(0, Math.min(5150, pointer.pinchStartZoom + (dist - pointer.pinchStartDist) * 4.2));
        else cam.targetZoom = Math.max(0.75, Math.min(1.65, pointer.pinchStartZoom * (dist / pointer.pinchStartDist)));
      }
      return;
    }
    const dx = e.clientX - pointer.lastX, dy = e.clientY - pointer.lastY;
    if (Math.hypot(e.clientX - pointer.startX, e.clientY - pointer.startY) > 7) { pointer.moved = true; clearTimeout(pointer.longPressTimer); appState.treeShakeActive = false; }
    if (portals.mode === 'portal') portals.setLookOffset(portals.targetEyeX - dx * 0.0055, portals.targetEyeY - dy * 0.0055);
    else if (appState.decorMode && appState.decorTool === 'stardust_brush' && portals.mode === 'tree') placeDecorAt(e.clientX, e.clientY, true);
    else if (!appState.treeShakeActive) { const dRotY = dx * 0.0068; cam.rotY += dRotY; cam.velY = dRotY * 22; cam.targetRotX = Math.max(-0.16, Math.min(0.36, cam.targetRotX + dy * 0.0036)); }
    pointer.lastX = e.clientX; pointer.lastY = e.clientY;
  });

  function endPointer(e) {
    clearTimeout(pointer.longPressTimer);
    const wasSingle = pointer.activePointers.size === 1;
    pointer.activePointers.delete(e.pointerId); appState.treeShakeActive = false;
    if (wasSingle && !pointer.moved && !pointer.didLongPress && e.button !== 2) handleCanvasTap(e.clientX, e.clientY);
    if (pointer.activePointers.size === 0) pointer.dragging = false;
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (portals.mode === 'portal') portals.adjustZoom(-e.deltaY * 1.15);
    else cam.targetZoom = Math.max(0.75, Math.min(1.65, cam.targetZoom - e.deltaY * 0.0008));
  }, { passive: false });

  let lastShakeTime = 0;
  function onDeviceMotion(e) {
    const acc = e.accelerationIncludingGravity; if (!acc) return;
    if (Math.hypot(acc.x || 0, acc.y || 0, acc.z || 0) > 22 && performance.now() - lastShakeTime > 1500 && portals.mode === 'tree') { lastShakeTime = performance.now(); triggerSwirl(true); }
  }
  function onDeviceOrientation(e) {
    if (portals.mode !== 'portal' || e.gamma === null || e.beta === null) return;
    portals.setLookOffset(Math.max(-1, Math.min(1, e.gamma / 28)), Math.max(-1, Math.min(1, (e.beta - 45) / 28)));
  }
  function tryEnableSensors() {
    if (appState.shakeEnabled) return;
    const enable = () => { window.addEventListener('devicemotion', onDeviceMotion); window.addEventListener('deviceorientation', onDeviceOrientation); appState.shakeEnabled = true; };
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') DeviceMotionEvent.requestPermission().then(res => { if (res === 'granted') enable(); }).catch(() => {});
    else if ('ondevicemotion' in window) enable();
  }

  /* =========================================================================
   * 11. UI, MODALS, POSTCARD & SHARE LINK
   * ========================================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3900);
  }
  function closeAllTrays(exceptId = null) {
    ['themeTray', 'decorTray', 'musicTray', 'fireworkTray'].forEach(id => {
      const el = document.getElementById(id);
      if (el && id !== exceptId) el.classList.remove('open');
    });
    if (exceptId !== 'themeTray') document.getElementById('themeDockBtn').classList.remove('active');
    if (exceptId !== 'fireworkTray') document.getElementById('fireworkDockBtn').classList.remove('active');
    if (exceptId !== 'decorTray') { document.getElementById('decorDockBtn').classList.remove('active'); if (appState.decorMode) { appState.decorMode = false; canvas.classList.remove('decor-mode'); } }
  }
  function openModal(id) { closeAllTrays(); document.getElementById(id).classList.add('open'); }
  function closeModal(id) { document.getElementById(id).classList.remove('open'); }
  function openReadingCard(title, eyebrow, seal, body, author) {
    document.getElementById('cardTitle').textContent = title; document.getElementById('cardEyebrow').textContent = eyebrow;
    document.getElementById('cardSeal').textContent = seal; document.getElementById('cardBody').textContent = body;
    document.getElementById('cardAuthor').textContent = author; openModal('cardModal');
  }
  function syncMusicUI() {
    document.getElementById('musicBtn').classList.toggle('playing', audio.isPlaying);
    document.getElementById('musicLabel').textContent = audio.isPlaying ? audio.getCurrentTrackName() : '背景音乐';
    document.getElementById('muteToggleBtn').textContent = audio.isPlaying ? '暂停音乐' : '播放音乐';
    document.querySelectorAll('#musicTray [data-track]').forEach(el => el.classList.toggle('active', Number(el.dataset.track) === audio.trackIndex && (!audio.customUrl || audio.audioEl.getAttribute('data-src') !== audio.customUrl)));
  }
  function updateCounters() {
    document.getElementById('giftCounterText').textContent = `礼盒 ${appState.openedGifts.size}/${gifts.length}`;
    document.getElementById('wishCounterText').textContent = `祝福 ${appState.wishes.filter(w => !w.pending).length}`;
    const badge = document.getElementById('recipientBadge');
    badge.textContent = appState.sender ? `${activeProfile.badge} · 来自 ${appState.sender}` : activeProfile.badge;
    badge.classList.add('visible');
  }

  function applyRecipientProfile(profileId, silent = false) {
    const next = window.RECIPIENT_PROFILES && window.RECIPIENT_PROFILES[profileId];
    if (!next) return;
    activeProfile = next;
    DEFAULT_WISHES = activeProfile.wishes;
    BLESSING_TICKER = activeProfile.ticker;
    GIFT_CONFIGS = GIFT_VISUALS.map((v, i) => ({ ...v, ...activeProfile.gifts[i] }));
    gifts.forEach((g, i) => Object.assign(g, activeProfile.gifts[i]));
    appState.recipient = activeProfile.name;
    appState.tickerIdx = 0;
    portals.setProfile(activeProfile);

    // Refresh wishes on tree to match this recipient!
    const customOnly = appState.wishes.filter(w => w.isCustom);
    appState.wishes = DEFAULT_WISHES.map(w => {
      const wy = 0.46 + w.yNorm * (MAIN_TREE_TOP - 0.72), r = treeRadiusAt(wy) * 1.06;
      return { ...w, wx: Math.cos(w.angle) * r, wy, wz: Math.sin(w.angle) * r, isCustom: false, pending: false, swing: 0, glow: 0 };
    }).concat(customOnly);

    document.title = activeProfile.pageTitle;
    const igniteSpan = document.querySelector('#igniteBtn span');
    if (igniteSpan) igniteSpan.textContent = activeProfile.igniteLabel;
    const tickerEl = document.getElementById('blessingTickerText');
    if (tickerEl) tickerEl.textContent = BLESSING_TICKER[0];
    const fwNameBtn = document.getElementById('fwNameChip');
    if (fwNameBtn) fwNameBtn.textContent = `「${activeProfile.fwNameText}」`;
    const fwPhraseBtn = document.getElementById('fwPhraseChip');
    if (fwPhraseBtn) fwPhraseBtn.textContent = `「${activeProfile.fwPhraseText}」`;
    const wishModalTitle = document.getElementById('wishModalTitle');
    if (wishModalTitle) wishModalTitle.textContent = `给${activeProfile.shortName}再挂一枚祝福`;
    const postcardTitle = document.getElementById('postcardModalTitle');
    if (postcardTitle) postcardTitle.textContent = `致${activeProfile.shortName} · 2026 圣诞贺卡`;
    const presetBtns = document.querySelectorAll('#wishModal [data-preset]');
    presetBtns.forEach((btn, idx) => {
      if (activeProfile.presets[idx]) btn.dataset.preset = activeProfile.presets[idx];
    });
    document.querySelectorAll('#profileSwitcher [data-profile]').forEach(el => el.classList.toggle('active', el.dataset.profile === activeProfile.id));
    updateCounters();
    if (!silent) showToast(`已切换为「${activeProfile.relation} · ${activeProfile.name}」专属定制版！`);
  }
  function setTheme(themeKey, silent = false) {
    if (!THEMES[themeKey]) return;
    appState.theme = themeKey; sprites.buildThemeSprites(THEMES[themeKey]);
    document.querySelectorAll('#themeTray [data-theme]').forEach(el => el.classList.toggle('active', el.dataset.theme === themeKey));
    const metaTheme = document.querySelector('meta[name="theme-color"]'); if (metaTheme) metaTheme.setAttribute('content', THEMES[themeKey].sky[0]);
    if (!silent) { audio.playChime(); appState.auroraBoost = 0.65; if (THEMES[themeKey].heavyFlocked) refillAllSnowOnTrees(true); showToast(`已切换至「${THEMES[themeKey].name}」雪夜`); saveLocalState(); }
  }

  let latestPostcardUrl = '';
  function generatePostcard() {
    const pc = document.createElement('canvas'), pw = 1080, ph = 1440; pc.width = pw; pc.height = ph;
    const pctx = pc.getContext('2d'), prevCX = cam.screenCX, prevCY = cam.screenCY, prevFov = cam.fovScale, prevW = W, prevH = H;
    W = pw; H = ph; cam.screenCX = pw * 0.5; cam.screenCY = ph * 0.49; cam.fovScale = (ph * 0.62 / 4.35) * cam.camDist;
    renderFrame(pctx, pw, ph, portals.mode === 'portal');
    W = prevW; H = prevH; cam.screenCX = prevCX; cam.screenCY = prevCY; cam.fovScale = prevFov;

    const vig = pctx.createRadialGradient(pw / 2, ph / 2, pw * 0.35, pw / 2, ph / 2, ph * 0.68);
    vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(2,5,14,0.48)'); pctx.fillStyle = vig; pctx.fillRect(0, 0, pw, ph);
    pctx.strokeStyle = 'rgba(255, 255, 255, 0.38)'; pctx.lineWidth = 1.5; pctx.strokeRect(42, 42, pw - 84, ph - 84);
    pctx.textAlign = 'center';
    pctx.fillStyle = '#ffffff'; pctx.font = '600 44px -apple-system, "PingFang SC", Georgia, serif'; pctx.fillText('MERRY CHRISTMAS', pw / 2, 126);
    pctx.fillStyle = 'rgba(255, 232, 178, 0.92)'; pctx.font = '500 24px -apple-system, "PingFang SC", sans-serif';
    pctx.fillText(activeProfile.postcardSubtitle, pw / 2, 168);
    pctx.fillStyle = '#fff8ea'; pctx.font = '500 28px -apple-system, "PingFang SC", serif';
    pctx.fillText(activeProfile.postcardFooter, pw / 2, ph - 122);
    pctx.fillStyle = 'rgba(255, 232, 178, 0.82)'; pctx.font = '400 21px -apple-system, "PingFang SC", sans-serif';
    pctx.fillText(appState.sender ? `—— ${appState.sender}` : `SALANGEN WINTER · FOR ${activeProfile.name}`, pw / 2, ph - 82);
    latestPostcardUrl = pc.toDataURL('image/png'); document.getElementById('postcardImg').src = latestPostcardUrl; openModal('postcardModal');
  }

  function encodeSharePayload(obj) { const b = new TextEncoder().encode(JSON.stringify(obj)); let s = ''; b.forEach(x => { s += String.fromCharCode(x); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decodeSharePayload(str) { let b64 = str.replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '='; const bin = atob(b64), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return JSON.parse(new TextDecoder().decode(bytes)); }
  function buildShareUrl() {
    const to = document.getElementById('shareToInput').value.trim() || activeProfile.name, from = document.getElementById('shareFromInput').value.trim();
    appState.recipient = to; appState.sender = from; updateCounters();
    const cw = appState.wishes.filter(w => w.isCustom).slice(-6).map(w => ({ t: w.text, a: w.author, c: w.craft, y: +w.yNorm.toFixed(2), g: +w.angle.toFixed(2) }));
    const base = window.location.href.split('#')[0].split('?')[0];
    const multi = window.RECIPIENT_PROFILES && Object.keys(window.RECIPIENT_PROFILES).length > 1;
    const prefix = multi ? `${base}?person=${activeProfile.id}` : base;
    return `${prefix}#tree=` + encodeSharePayload({ th: appState.theme, lm: appState.lightMode, to, fr: from, w: cw });
  }
  function saveLocalState() {
    try { localStorage.setItem(getStorageKey(), JSON.stringify({ theme: appState.theme, lightMode: appState.lightMode, openedGifts: Array.from(appState.openedGifts), customWishes: appState.wishes.filter(w => w.isCustom), userDecor: appState.userDecor.slice(-60) })); } catch (_) {}
  }
  function hydrateState() {
    appState.wishes = DEFAULT_WISHES.map(w => {
      const wy = 0.46 + w.yNorm * (MAIN_TREE_TOP - 0.72), r = treeRadiusAt(wy) * 1.06;
      return { ...w, wx: Math.cos(w.angle) * r, wy, wz: Math.sin(w.angle) * r, isCustom: false, pending: false, swing: 0, glow: 0 };
    });
    try {
      const saved = JSON.parse(localStorage.getItem(getStorageKey()) || 'null');
      if (saved) {
        if (saved.theme && THEMES[saved.theme]) setTheme(saved.theme, true);
        if (saved.lightMode) appState.lightMode = saved.lightMode;
        if (Array.isArray(saved.openedGifts)) {
          saved.openedGifts.forEach(id => appState.openedGifts.add(id));
          if (saved.openedGifts.length > 0) ensureAllGiftsLanded();
        }
        if (Array.isArray(saved.userDecor)) appState.userDecor = saved.userDecor;
        if (Array.isArray(saved.customWishes)) saved.customWishes.forEach(cw => { const wy = 0.46 + (cw.yNorm || 0.5) * (MAIN_TREE_TOP - 0.72), ang = cw.angle || Math.random() * Math.PI * 2, r = treeRadiusAt(wy) * 1.06; appState.wishes.push({ ...cw, wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r, isCustom: true, pending: false, swing: 0, glow: 0 }); });
      }
    } catch (_) {}
    if (window.location.hash && window.location.hash.startsWith('#tree=')) {
      try {
        const p = decodeSharePayload(window.location.hash.slice(6));
        if (p.th && THEMES[p.th]) setTheme(p.th, true); if (p.lm) appState.lightMode = p.lm;
        if (p.to) appState.recipient = p.to; if (p.fr) appState.sender = p.fr;
        if (Array.isArray(p.w)) p.w.forEach(item => { const wy = 0.46 + (item.y || 0.5) * (MAIN_TREE_TOP - 0.72), ang = item.g || Math.random() * Math.PI * 2, r = treeRadiusAt(wy) * 1.06; appState.wishes.push({ text: item.t, author: item.a, craft: item.c || 'lantern', yNorm: item.y || 0.5, angle: ang, wx: Math.cos(ang) * r, wy, wz: Math.sin(ang) * r, isCustom: true, pending: false, swing: 0, glow: 0 }); });
      } catch (_) {}
    }
    document.querySelectorAll('#themeTray [data-light]').forEach(el => el.classList.toggle('active', el.dataset.light === appState.lightMode));
    updateCounters();
  }

  /* =========================================================================
   * 12. DOM EVENT WIRING
   * ========================================================================= */
  function bindUI() {
    document.getElementById('igniteBtn').addEventListener('click', () => { tryEnableSensors(); triggerIgniteCeremony(); });

    document.getElementById('musicBtn').addEventListener('click', () => {
      const tray = document.getElementById('musicTray'), open = !tray.classList.contains('open');
      closeAllTrays(open ? 'musicTray' : null); tray.classList.toggle('open', open);
      if (!appState.ignited) triggerIgniteCeremony(); else if (!audio.isPlaying && open) { audio.startTrack(audio.trackIndex); syncMusicUI(); }
    });
    document.querySelectorAll('#musicTray [data-track]').forEach(btn => btn.addEventListener('click', () => { audio.startTrack(Number(btn.dataset.track)); syncMusicUI(); showToast(`正在播放《${audio.tracks[Number(btn.dataset.track)].name}》`); }));
    document.getElementById('muteToggleBtn').addEventListener('click', () => { const p = audio.toggle(); syncMusicUI(); showToast(p ? `继续播放《${audio.getCurrentTrackName()}》` : '背景音乐已静音'); });
    const customAudioInput = document.getElementById('customAudioInput');
    document.getElementById('uploadMusicBtn').addEventListener('click', () => customAudioInput.click());
    customAudioInput.addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; audio.loadCustomFile(f); syncMusicUI(); showToast(`已导入并播放《${audio.getCurrentTrackName()}》`); });

    document.getElementById('postcardBtn').addEventListener('click', () => { if (!appState.ignited) triggerIgniteCeremony(); audio.playChime(); generatePostcard(); });
    document.getElementById('downloadPostcardBtn').addEventListener('click', () => { if (!latestPostcardUrl) return; const a = document.createElement('a'); a.href = latestPostcardUrl; a.download = `2026-salangen-christmas-${activeProfile.id}.png`; document.body.appendChild(a); a.click(); document.body.removeChild(a); showToast('贺卡已开始下载 · 手机用户也可长按图片保存'); });
    document.getElementById('shareBtn').addEventListener('click', () => { document.getElementById('shareToInput').value = appState.recipient; document.getElementById('shareFromInput').value = appState.sender; document.getElementById('shareUrlOutput').value = buildShareUrl(); openModal('shareModal'); });
    ['shareToInput', 'shareFromInput'].forEach(id => document.getElementById(id).addEventListener('input', () => { document.getElementById('shareUrlOutput').value = buildShareUrl(); }));
    document.getElementById('copyShareBtn').addEventListener('click', async () => {
      const url = buildShareUrl(); document.getElementById('shareUrlOutput').value = url;
      try { await navigator.clipboard.writeText(url); showToast(`献给${activeProfile.shortName}的专属链接已复制！`); }
      catch (_) { const inp = document.getElementById('shareUrlOutput'); inp.focus(); inp.select(); try { document.execCommand('copy'); } catch (__) {} showToast('已选中链接，可直接复制分享'); }
    });
    document.getElementById('zenBtn').addEventListener('click', () => {
      appState.zenMode = !appState.zenMode; closeAllTrays();
      document.getElementById('uiLayer').classList.toggle('zen-hidden', appState.zenMode);
      document.getElementById('zenBtn').classList.toggle('active', appState.zenMode);
      if (appState.zenMode) showToast('沉浸模式 · 再次点击右上角恢复界面');
    });

    document.getElementById('giftCounterPill').addEventListener('click', () => showToast('点击树下彩色礼盒拆开 5 重惊喜，或点击金色铃铛与广场列车！'));
    document.getElementById('wishCounterPill').addEventListener('click', () => {
      const w = appState.wishes[Math.floor(Math.random() * appState.wishes.length)];
      if (w) { audio.playSparkleArpeggio(); openReadingCard(`致 ${appState.recipient || activeProfile.name} · 星梢祝福`, 'CELESTIAL BLESSING', activeProfile.name.slice(-1), w.text, '—— ' + (w.author || 'Merry Christmas')); }
    });
    document.getElementById('autoRotatePill').addEventListener('click', () => { appState.autoRotate = !appState.autoRotate; document.getElementById('autoRotateText').textContent = appState.autoRotate ? '自转 · 开' : '自转 · 关'; });
    const santaReplayPill = document.getElementById('santaReplayPill');
    if (santaReplayPill) {
      santaReplayPill.addEventListener('click', () => {
        if (!appState.ignited) { triggerIgniteCeremony(); return; }
        startSantaDeliveryCeremony(true);
      });
    }

    document.getElementById('themeDockBtn').addEventListener('click', () => { const tray = document.getElementById('themeTray'), open = !tray.classList.contains('open'); closeAllTrays(open ? 'themeTray' : null); tray.classList.toggle('open', open); document.getElementById('themeDockBtn').classList.toggle('active', open); });
    document.querySelectorAll('#themeTray [data-theme]').forEach(btn => btn.addEventListener('click', () => { if (!appState.ignited) triggerIgniteCeremony(); setTheme(btn.dataset.theme); }));
    document.querySelectorAll('#themeTray [data-light]').forEach(btn => btn.addEventListener('click', () => { appState.lightMode = btn.dataset.light; document.querySelectorAll('#themeTray [data-light]').forEach(el => el.classList.toggle('active', el.dataset.light === appState.lightMode)); audio.playChime(); saveLocalState(); showToast(`灯效已切换：${btn.textContent}`); }));

    document.getElementById('scatterDockBtn').addEventListener('click', () => toggleScatterMode());
    document.getElementById('wishDockBtn').addEventListener('click', () => { if (!appState.ignited) triggerIgniteCeremony(); openModal('wishModal'); });
    document.querySelectorAll('#wishCraftRow [data-craft]').forEach(btn => btn.addEventListener('click', () => { appState.wishCraft = btn.dataset.craft; document.querySelectorAll('#wishCraftRow [data-craft]').forEach(el => el.classList.toggle('active', el.dataset.craft === appState.wishCraft)); }));
    document.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => { document.getElementById('wishTextInput').value = btn.dataset.preset; }));
    document.getElementById('submitWishBtn').addEventListener('click', () => {
      const text = document.getElementById('wishTextInput').value.trim() || activeProfile.defaultWishText;
      const author = document.getElementById('wishAuthorInput').value.trim() || activeProfile.defaultAuthor;
      const wishObj = { text, author, craft: appState.wishCraft, yNorm: 0.22 + Math.random() * 0.58, angle: Math.PI * 0.5 - cam.rotY + (Math.random() - 0.5) * 0.85, isCustom: true, pending: true, wx: 0, wy: 1.9, wz: 0, swing: 0, glow: 1 };
      appState.wishes.push(wishObj); closeModal('wishModal'); document.getElementById('wishTextInput').value = '';
      showToast('专属祝福已启程，正飞向圣诞树梢…'); launchWishComet(wishObj); saveLocalState();
    });

    document.getElementById('decorDockBtn').addEventListener('click', () => {
      if (!appState.ignited) triggerIgniteCeremony();
      if (portals.mode !== 'tree') { portals.mode = 'tree'; syncPortalUI(); }
      const tray = document.getElementById('decorTray'), open = !tray.classList.contains('open');
      closeAllTrays(open ? 'decorTray' : null); tray.classList.toggle('open', open);
      document.getElementById('decorDockBtn').classList.toggle('active', open);
      appState.decorMode = open; canvas.classList.toggle('decor-mode', open);
      if (open) showToast('装扮模式开启 · 轻触十米圣诞树枝叶挂上饰品');
    });
    document.querySelectorAll('#decorTray [data-tool]').forEach(btn => btn.addEventListener('click', () => {
      appState.decorTool = btn.dataset.tool; document.querySelectorAll('#decorTray [data-tool]').forEach(el => el.classList.toggle('active', el.dataset.tool === appState.decorTool));
      document.getElementById('decorHint').textContent = appState.decorTool === 'stardust_brush' ? '在圣诞树上按住滑动，亲手绘制环绕树身的 3D 星光灯带' : '轻触旋转中的树身任意位置，即可将饰品稳稳挂上枝梢';
    }));
    document.getElementById('undoDecorBtn').addEventListener('click', () => { if (appState.decorTool === 'stardust_brush' && appState.brushDots.length) appState.brushDots.splice(-12); else if (appState.userDecor.length) appState.userDecor.pop(); saveLocalState(); showToast('已撤销上一笔装扮'); });
    document.getElementById('clearDecorBtn').addEventListener('click', () => { appState.userDecor = []; appState.brushDots = []; saveLocalState(); showToast('已清空亲手添加的饰品与星光笔迹'); });
    document.getElementById('doneDecorBtn').addEventListener('click', () => { closeAllTrays(); showToast('装扮已保存！'); });

    document.getElementById('shakeDockBtn').addEventListener('click', () => { if (!appState.ignited) triggerIgniteCeremony(); tryEnableSensors(); triggerSwirl(false); });
    document.getElementById('fireworkDockBtn').addEventListener('click', () => {
      if (!appState.ignited) triggerIgniteCeremony();
      const tray = document.getElementById('fireworkTray'), open = !tray.classList.contains('open');
      closeAllTrays(open ? 'fireworkTray' : null);
      tray.classList.toggle('open', open);
      document.getElementById('fireworkDockBtn').classList.toggle('active', open);
      if (open) {
        fwEngine.launchCrownScatter(W, H);
        appState.auroraBoost = Math.max(appState.auroraBoost, 0.75);
        showToast('爆头散花烟花已升空！点下方按钮可放小狗、熊猫与祝福字形烟花');
      }
    });
    document.querySelectorAll('#fireworkTray [data-fw]').forEach(btn => btn.addEventListener('click', () => {
      if (!appState.ignited) triggerIgniteCeremony();
      const fwType = btn.dataset.fw;
      appState.auroraBoost = Math.max(appState.auroraBoost, 0.75);
      if (fwType === 'crown') {
        fwEngine.launchCrownScatter(W, H);
        showToast('爆头散花升空 · 中心慢速旋转上升 → 爆头铺满全屏 → 同时炸开！');
      } else if (fwType === 'starry') {
        fwEngine.launchStarrySky(W, H, 0.50, 0.23, true);
        showToast('满天星雨烟花盛放 · 万千星辰悬空闪烁！');
      } else if (fwType === 'grand') {
        fwEngine.launchGrandShow(W, H, activeProfile.fwNameText);
        showToast(`盛典烟花秀已为${activeProfile.shortName}华丽绽放！`);
      } else if (fwType === 'word_christmas') {
        const lbl = fwEngine.launchCustomText('圣诞快乐', W, H);
        showToast(`连续发射中 · ${lbl}将在无遮挡高空同时爆开！`);
      } else if (fwType === 'word_name') {
        const lbl = fwEngine.launchCustomText(activeProfile.fwNameText, W, H, ['#fff5f9', '#ffb8d6', '#ffe08a']);
        showToast(`连续发射中 · ${lbl}即将同时爆开！`);
      } else if (fwType === 'word_phrase') {
        const lbl = fwEngine.launchCustomText(activeProfile.fwPhraseText, W, H, ['#eefcff', '#8de4ff', '#ffe28c']);
        showToast(`连续发射中 · ${lbl}即将同时爆开！`);
      } else if (fwType === 'autotoggle') {
        fwEngine.autoShow = !fwEngine.autoShow;
        btn.classList.toggle('active', fwEngine.autoShow);
        btn.textContent = fwEngine.autoShow ? '连放·开' : '连放·关';
        showToast(fwEngine.autoShow ? '已开启主界面背景烟花自动连放' : '已关闭背景烟花自动连放');
      } else {
        const lbl = fwEngine.launchFormation(fwType, W, H);
        showToast(`连续发射中 · ${lbl}将在空旷夜空同时爆开！`);
      }
    }));

    // 5-Person Recipient Profile Switcher inside Share Modal!
    document.querySelectorAll('#profileSwitcher [data-profile]').forEach(btn => btn.addEventListener('click', () => {
      applyRecipientProfile(btn.dataset.profile);
      document.getElementById('shareToInput').value = activeProfile.name;
      document.getElementById('shareUrlOutput').value = buildShareUrl();
    }));

    // Individual Flower Direct Focus Bar inside Layer 04!
    document.querySelectorAll('#flowerBar [data-flower]').forEach(btn => btn.addEventListener('click', () => {
      const fId = btn.dataset.flower;
      if (fId === 'overview') {
        portals.unfocusFlower();
        showToast('已返回六朵独立花卉全景花园');
      } else if (portals.focusedFlowerId === fId) {
        const msg = portals.bloomFlower(fId, W, H, audio);
        if (msg) showToast(msg);
      } else {
        const msg = portals.focusFlower(fId, audio);
        if (msg) showToast(msg);
      }
      syncFlowerBarUI();
    }));

    // 5-Layer Continuous 3D Voyage HUD Controls
    document.getElementById('backToShardsBtn').addEventListener('click', () => { portals.exitPortal(true); audio.playPortalWarp(false); syncPortalUI(); showToast('已返回圣诞树碎片星图'); });
    document.getElementById('backToTreeBtn').addEventListener('click', () => { portals.exitPortal(false); audio.playShatterScatter(false); syncPortalUI(); showToast('圣诞树碎片已重聚'); });
    document.getElementById('autoDollyBtn').addEventListener('click', () => { const on = portals.toggleAutoDolly(); document.getElementById('autoDollyBtn').classList.toggle('active', on); showToast(on ? '自动穿越 5 重 3D 世界已开启' : '已切换为手动滚轮穿越'); });
    document.getElementById('portalPostcardBtn').addEventListener('click', () => { audio.playChime(); generatePostcard(); });
    document.querySelectorAll('#portalSwitcher [data-portal]').forEach(btn => btn.addEventListener('click', () => {
      portals.jumpToZone(btn.dataset.portal);
      audio.playPortalWarp(true);
      syncPortalUI();
      if (btn.dataset.portal === 'flowers') showToast('独立繁花花园 · 点击任意一朵高清特写，再点一下优雅绽放！');
      if (btn.dataset.portal === 'paris') showToast('巴黎山坡远眺点 · 满天星烟花正于铁塔夜空华丽绽放！');
    }));
    document.getElementById('depthSlider').addEventListener('input', (e) => { portals.autoCruise = false; document.getElementById('autoDollyBtn').classList.remove('active'); portals.setDepthNormalized(Number(e.target.value) / 100); });

    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') { e.preventDefault(); if (!appState.ignited) { triggerIgniteCeremony(); return; } const p = audio.toggle(); syncMusicUI(); showToast(p ? `正在播放《${audio.getCurrentTrackName()}》` : '背景音乐已暂停'); }
      else if (e.code === 'Escape') { const m = document.querySelector('.modal-backdrop.open'); if (m) { m.classList.remove('open'); return; } if (portals.mode === 'portal') { portals.exitPortal(true); audio.playPortalWarp(false); syncPortalUI(); } else if (portals.mode === 'scattered') toggleScatterMode(); }
      else if (e.code === 'KeyR') toggleScatterMode();
      else if (e.code === 'KeyS') { if (!appState.ignited) triggerIgniteCeremony(); else startSantaDeliveryCeremony(true); }
      else if (portals.mode === 'portal' && (e.code === 'ArrowRight' || e.code === 'ArrowLeft')) {
        const next = (portals.activeZoneIndex + (e.code === 'ArrowRight' ? 1 : -1) + portals.defs.length) % portals.defs.length;
        portals.jumpToZone(portals.defs[next].id); syncPortalUI();
      }
    });

    document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
    document.querySelectorAll('.modal-backdrop').forEach(bd => bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.remove('open'); }));
  }

  /* =========================================================================
   * 13. BOOTSTRAP
   * ========================================================================= */
  updateLayout();
  window.addEventListener('resize', updateLayout);
  initWorldData();
  hydrateState();
  bindUI();
  applyRecipientProfile(activeProfile.id, true);
  syncMusicUI();
  syncPortalUI();
  // Comprehensive control handle for live demo recording & testing
  window.__SALANGEN_APP__ = {
    ignite: () => triggerIgniteCeremony(),
    startSanta: () => startSantaDeliveryCeremony(true),
    setSantaTime: (sec) => { santaCeremony.active = true; santaCeremony.elapsed = sec; updateSantaCeremony(0.016); },
    ensureGifts: () => ensureAllGiftsLanded(),
    openGift: (idx) => openGift(gifts[idx]),
    closeModals: () => document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open')),
    shakeSnow: () => { shakeSnowFromBranches(0, 1.8, 0, 1.6, false); appState.treeSwayVelX += 2.2; showToast('簌簌落雪—— 抖落枝头积雪！'); },
    shakeWholeTree: (on) => { appState.treeShakeActive = on; if (on) showToast('长按摇动圣诞树 · 落雪与金铃齐鸣！'); },
    ringBell: (idx = 0) => ringChristmasBell(christmasBells[idx % christmasBells.length], false),
    toggleScatter: () => toggleScatterMode(),
    enterPortal: (id) => enterPortalScene(id),
    jumpZone: (id) => { portals.jumpToZone(id); syncPortalUI(); },
    focusFlower: (id) => { const m = portals.focusFlower(id, audio); if (m) showToast(m); syncFlowerBarUI(); },
    bloomFlower: (id) => { const m = portals.bloomFlower(id, W, H, audio); if (m) showToast(m); syncFlowerBarUI(); },
    unfocusFlower: () => { portals.unfocusFlower(); syncFlowerBarUI(); },
    backToTree: () => { portals.exitPortal(false); syncPortalUI(); },
    applyProfile: (id) => applyRecipientProfile(id, true),
    getProfile: () => activeProfile,
    setOfflineMode: (on) => {
      offlineRenderMode = !!on;
      if (on) {
        const style = document.createElement('style');
        style.id = 'offline-no-transition';
        style.textContent = '#igniteBtn, #uiLayer, #uiLayer *, #portalHud, #portalHud *, .modal-backdrop, .toast { transition: none !important; }';
        if (!document.getElementById('offline-no-transition')) document.head.appendChild(style);
      }
    },
    stepFrame: (dt) => stepDeterministicFrame(dt),
    stepFrames: (n, dt = 1 / 60) => { for (let i = 0; i < n; i++) stepDeterministicFrame(dt); },
    fastForward: (n, dt = 1 / 60) => fastForwardSim(n, dt),
    portals,
    fwEngine
  };
  requestAnimationFrame(mainLoop);
})();
