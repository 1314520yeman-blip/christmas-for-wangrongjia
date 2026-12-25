/* ============================================================================
 * js/portals.js (V6) — Ultra-Refined Real-Time 5-Layer 3D Continuous Voyage
 *   Layer 01 (0    .. 1150) : 挪威 · 极光雪谷 — Silk Vertical-Ray Aurora, Rorbuer Houses & Fjord Ice
 *   Layer 02 (1150 .. 2300) : 星海 · 花莲与灯塔 — 34 Luminous Floating Lotus Lanterns & Lighthouse
 *   Layer 03 (2300 .. 3450) : 巴黎 · 山坡烟花铁塔 — Foreground Hillside Overlook + Eiffel Tower
 *                             Illuminated Slogan + Continuous Starry-Sky Fireworks Symphony (NO flowers!)
 *   Layer 04 (3450 .. 4600) : 繁花 · 独立花朵花园 — 6 Independent, Realistic Botanical Individuals
 *                             (Tulip, Violet, Casablanca Lily, Champagne Rose, Yoshino Sakura, Mist Hydrangea)
 *                             Click ANY flower -> Smooth 4K Vector Macro Close-Up -> Click again to BLOOM
 *                             & scatter THAT exact flower's translucent petals!
 *   Layer 05 (4600 .. 5750) : 星河 · 专属星耀祝愿 — Golden 8-Point North Star Constellation (NO hearts!)
 * ============================================================================ */
(function (global) {
  'use strict';

  const ZONE_DEPTH = 1150;
  const MAX_Z = 5150;

  const ZONES = [
    {
      id: 'norway', index: 0, startZ: 120,
      title: '挪威 · 极光雪谷', en: 'LAYER 01 · NORWAY AURORA & FJORD',
      desc: '漫步 3D 挪威冰雪峡湾：丝绒竖纹北极光、厚雪红木屋与冰面浮冰，滚轮推进进入下一重世界。',
      accent: '#76f7cc',
      skyTop: [3, 8, 22], skyMid: [10, 24, 48], skyBot: [18, 40, 62]
    },
    {
      id: 'arctic', index: 1, startZ: 1320,
      title: '星海 · 花莲与灯塔', en: 'LAYER 02 · GLOWING LOTUS & LIGHTHOUSE',
      desc: '三十四盏发光花莲在星夜波浪间随波轻摇、倒映暖光，极地灯塔光束划过晶莹冰海。',
      accent: '#8ce0ff',
      skyTop: [4, 10, 28], skyMid: [13, 28, 58], skyBot: [22, 46, 80]
    },
    {
      id: 'paris', index: 2, startZ: 2360,
      title: '巴黎 · 山坡烟花铁塔', en: 'LAYER 03 · PARIS HILLSIDE & STARRY FIREWORKS',
      desc: '立于微雪山坡远眺点亮专属标语的埃菲尔铁塔，满天星般的各色华丽烟花正连绵绽放！',
      accent: '#ffd88a',
      skyTop: [8, 10, 26], skyMid: [18, 20, 48], skyBot: [30, 26, 52]
    },
    {
      id: 'flowers', index: 3, startZ: 3610,
      title: '繁花 · 独立花朵花园', en: 'LAYER 04 · INDIVIDUAL BOTANICAL SANCTUARY',
      desc: '六朵风格迥异的独立真实花卉（郁金香/紫罗兰/白百合/香槟玫瑰/吉野樱/雾蓝绣球）：点任意一朵进入高清特写，再点一下看它优雅绽放！',
      accent: '#f0d8c8',
      skyTop: [8, 11, 22], skyMid: [16, 22, 36], skyBot: [22, 30, 40]
    },
    {
      id: 'cosmos', index: 4, startZ: 4820,
      title: '星河 · 专属星耀祝愿', en: 'LAYER 05 · CELESTIAL STARLIGHT',
      desc: '璀璨八芒星辉与飘落花瓣交织，定格只属于你的 2026 圣诞真挚祝福。',
      accent: '#ffe296',
      skyTop: [5, 6, 20], skyMid: [14, 14, 42], skyBot: [26, 22, 56]
    }
  ];

  // 6 Independent, Individually Clickable, High-Detail Botanical Flowers — Gallery-Grade 6-Lane Spacing (ZERO Touching!)
  const INDIVIDUAL_FLOWERS_SPEC = [
    { id: 'tulip',     species: 0, name: '荷兰郁金香', en: 'Dutch Tulip',       x: -332, z: 4070, stemH: 112, r: 49, accent: '#e5a496', note: '奶油杏粉重瓣郁金香 · 柔和丝绒脉络' },
    { id: 'violet',    species: 1, name: '法国紫罗兰', en: 'Sweet Violet',      x: -200, z: 4135, stemH: 102, r: 48, accent: '#b79fd8', note: '深邃暮紫三簇紫罗兰 · 细腻金芯花纹' },
    { id: 'lily',      species: 2, name: '白百合',     en: 'Casablanca Lily',   x: -66,  z: 4055, stemH: 118, r: 48, accent: '#f3efe6', note: '羊脂白六瓣星百合 · 肉桂花蕊与青翠花喉' },
    { id: 'hydrangea', species: 5, name: '雾蓝绣球',   en: 'Mist Hydrangea',    x: 68,   z: 4145, stemH: 108, r: 49, accent: '#a8c6e4', note: '雾蓝淡紫二十二瓣绣球花团 · 柔光层次' },
    { id: 'rose',      species: 3, name: '香槟玫瑰',   en: 'Champagne Rose',    x: 202,  z: 4065, stemH: 114, r: 45, accent: '#e8bea8', note: '暖杏香槟英伦花园玫瑰 · 30 瓣细腻卷边' },
    { id: 'sakura',    species: 4, name: '染井吉野樱', en: 'Yoshino Sakura',    x: 334,  z: 4110, stemH: 116, r: 50, accent: '#f4d5df', note: '轻透淡粉吉野樱花枝 · 樱花瓣缺口与细蕊' }
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRGB(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  class PortalSystem {
    constructor(sprites, profile) {
      this.sprites = sprites;
      this.profile = profile || (global.getActiveProfile ? global.getActiveProfile() : null);
      this.defs = ZONES;
      this.flowersSpec = INDIVIDUAL_FLOWERS_SPEC;
      this.mode = 'tree'; // 'tree' | 'scattered' | 'portal'
      this.scatterProgress = 0;
      this.warpProgress = 0;
      this.activeZoneIndex = 0;
      this.hoveredShardId = null;
      this.hoveredFlowerId = null;
      this.onZoneChange = null;
      this.onFlowerFocusChange = null;

      this.camZ = 120;
      this.targetCamZ = 120;
      this.camX = 0;
      this.targetCamX = 0;
      this.camY = 12;
      this.targetCamY = 12;
      this.targetEyeX = 0;
      this.targetEyeY = 0;
      this.eyeX = 0;
      this.eyeY = 0;
      this.autoCruise = false;
      this.worldBoost = 0;

      // Individual Botanical Flowers State — EVERY Flower Owns Its Own Real Modeled Individual Petals!
      this.focusedFlowerId = null;
      this.flowerStates = INDIVIDUAL_FLOWERS_SPEC.map(f => ({
        ...f,
        bloomTarget: 0.22,
        bloom: 0.22,
        phase: 'intact', // 'intact' | 'blooming' | 'scattering' | 'exploding' | 'regrowing'
        phaseTimer: 0,
        regrowScale: 1,
        glow: 0,
        lastScreen: null,
        petals: this.sprites.buildIndividualPetalSet(f.species).map(p => ({
          ...p,
          state: 'attached', // 'attached' | 'drifting' | 'floating' | 'charging' | 'exploded'
          lastX: 0, lastY: 0, lastW: 30, lastH: 45, lastRot: 0,
          sx: 0, sy: 0, curW: 30, curH: 45, curRot: 0,
          startX: 0, startY: 0, ctrlX: 0, ctrlY: 0, destX: 0, destY: 0,
          driftT: 0, driftDur: 1.1,
          vrot: 0, flip: 0, vflip: 0, swayPhase: Math.random() * Math.PI * 2,
          detachAt: 0, explodeAt: 0, chargeGlow: 0
        }))
      }));
      this.petalBurstSparks = []; // Shimmering iridescent shards & stardust created when EACH individual petal explodes!
      this.petalShockRings = [];  // Delicate luminous burst rings around each exploding petal!
      this.flowerBannerText = '';
      this.flowerBannerSub = '';
      this.flowerBannerTimer = 0;
      this.lastW = 1280;
      this.lastH = 720;

      // Continuous Starry-Sky Fireworks Symphony Inside Layer 03 (Paris Hillside Overlook!)
      this.parisRockets = [];
      this.parisSparks = [];
      this.parisFlashes = [];
      this.parisFwTimer = 0.25;

      this.shardHitboxes = [];
      this.bursts3D = [];
      this.ripples = [];

      this._init3DWorldGeometry();
    }

    setProfile(profile) {
      this.profile = profile;
    }

    _init3DWorldGeometry() {
      let s = 20261225;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

      // 0. Global 3D Starfield Tunnel
      this.tunnelStars = [];
      for (let i = 0; i < 360; i++) {
        this.tunnelStars.push({
          x: (rnd() - 0.5) * 1450, y: (rnd() - 0.5) * 900, z: rnd() * 6200,
          r: 1.0 + rnd() * 2.4,
          tint: rnd() < 0.35 ? '#ffe8be' : (rnd() < 0.35 ? '#cde8ff' : '#ffffff'),
          phase: rnd() * Math.PI * 2
        });
      }

      // 1. ZONE 0 (Norway Fjord): Glacial Peaks, Rorbuer Houses, Ice Floes & Sky Lanterns
      this.norwayPeaks = [];
      for (let i = 0; i < 22; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.norwayPeaks.push({
          x: side * (220 + rnd() * 195), z: 210 + Math.floor(i / 2) * 96 + rnd() * 28,
          h: 225 + rnd() * 175, w: 150 + rnd() * 98, side
        });
      }
      this.norwayPines = [];
      for (let i = 0; i < 42; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.norwayPines.push({ x: side * (112 + rnd() * 170), z: 175 + (i / 42) * 990, h: 48 + rnd() * 48 });
      }
      this.norwayCabins = [
        { x: -138, z: 420, wall: '#9c2430', roof: '#ffffff', w: 46, h: 30, wins: 2 },
        { x: 146,  z: 500, wall: '#b87f32', roof: '#f4f9ff', w: 50, h: 32, wins: 3 },
        { x: -126, z: 660, wall: '#2a4666', roof: '#ffffff', w: 44, h: 28, wins: 2 },
        { x: 132,  z: 790, wall: '#94222c', roof: '#f5faff', w: 48, h: 31, wins: 2 },
        { x: -144, z: 930, wall: '#b0782c', roof: '#ffffff', w: 52, h: 34, wins: 3 },
        { x: 138,  z: 1030, wall: '#9a2430', roof: '#eef8ff', w: 45, h: 29, wins: 2 }
      ];
      this.fjordIceFloes = [];
      for (let i = 0; i < 24; i++) {
        this.fjordIceFloes.push({
          x: (rnd() - 0.5) * 320, z: 200 + rnd() * 940,
          rx: 18 + rnd() * 34, rz: 10 + rnd() * 18, phase: rnd() * Math.PI * 2
        });
      }
      this.norwayDiamondSnow = [];
      for (let i = 0; i < 75; i++) {
        this.norwayDiamondSnow.push({
          x: (rnd() - 0.5) * 560, y: -90 + rnd() * 320, z: 160 + rnd() * 960,
          vy: 14 + rnd() * 20, phase: rnd() * Math.PI * 2, size: 2 + rnd() * 3
        });
      }
      this.skyLanterns = [];
      for (let i = 0; i < 22; i++) {
        this.skyLanterns.push({
          x: (rnd() - 0.5) * 420, y: -50 + rnd() * 250, z: 240 + rnd() * 900,
          vy: 13 + rnd() * 13, phase: rnd() * Math.PI * 2, size: 9 + rnd() * 8
        });
      }

      // 2. ZONE 1 (Starlit Ocean, 34 Glowing Floating Lotus Lanterns & Lighthouse)
      this.icebergs = [];
      for (let i = 0; i < 16; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.icebergs.push({ x: side * (135 + rnd() * 210), z: 1280 + i * 64 + rnd() * 25, h: 68 + rnd() * 100, w: 62 + rnd() * 68 });
      }
      this.lotusLanterns = [];
      for (let i = 0; i < 34; i++) {
        this.lotusLanterns.push({
          x: (rnd() - 0.5) * 420,
          z: 1230 + (i / 34) * 1020 + (rnd() - 0.5) * 28,
          variant: i % 3, size: 32 + rnd() * 18, phase: rnd() * Math.PI * 2
        });
      }

      // 3. ZONE 2 (Paris Hillside Overlook + 3D Eiffel Tower + Glittering City Lights & Continuous Starry Fireworks!)
      this.eiffelZ = 3040;
      this.eiffelLights = [];
      for (let i = 0; i < 155; i++) {
        const u = rnd(), hw = this._eiffelHalfW(u), side = Math.floor(rnd() * 4), span = (rnd() * 2 - 1) * hw;
        const lx = side < 2 ? span : (side === 2 ? -hw : hw);
        const lz = side === 0 ? -hw : (side === 1 ? hw : span);
        this.eiffelLights.push({ x: lx, y: -135 + u * 435, z: this.eiffelZ + lz, phase: rnd() * Math.PI * 2, speed: 4 + rnd() * 7 });
      }
      // Sparkling Paris skyline & Champ de Mars evening lights below the hillside
      this.parisCityLights = [];
      for (let i = 0; i < 95; i++) {
        this.parisCityLights.push({
          x: (rnd() - 0.5) * 760,
          y: -134 + (rnd() - 0.5) * 8,
          z: 2740 + rnd() * 580,
          size: 3 + rnd() * 5.5,
          tint: rnd() < 0.72 ? 'gold' : 'warm',
          phase: rnd() * Math.PI * 2
        });
      }

      // 4. ZONE 3 (Botanical Sanctuary Soft Grass Blades & Subtle Ambient Fireflies — Focus on the 6 Real Individual Flowers!)
      this.gardenGrass = [];
      for (let i = 0; i < 120; i++) {
        this.gardenGrass.push({
          x: (rnd() - 0.5) * 860,
          z: 3680 + rnd() * 780,
          h: 16 + rnd() * 26,
          lean: (rnd() - 0.5) * 14,
          phase: rnd() * Math.PI * 2
        });
      }
      this.flowerFireflies = [];
      for (let i = 0; i < 64; i++) {
        this.flowerFireflies.push({
          x: (rnd() - 0.5) * 620, y: -88 + rnd() * 200, z: 3680 + rnd() * 760,
          phase: rnd() * Math.PI * 2, speed: 0.65 + rnd() * 1.2, size: 1.8 + rnd() * 2.8
        });
      }

      // 5. ZONE 4 (Deep Space Spiral Galaxy + 8-Point North Star Constellation — ZERO HEARTS!)
      this.galaxyStars = [];
      for (let i = 0; i < 760; i++) {
        const arm = i % 3, dist = 42 + Math.pow(rnd(), 0.72) * 470;
        const ang = (arm * Math.PI * 2) / 3 + dist * 0.0115 + (rnd() - 0.5) * 0.65;
        this.galaxyStars.push({
          baseAng: ang, dist, y: (rnd() - 0.5) * 140 * (1 - dist / 620),
          zCenter: 5260 + (rnd() - 0.5) * 620, size: 1.8 + rnd() * 4.2,
          glowKey: i % 3 === 0 ? 'gold' : (i % 3 === 1 ? 'ice' : 'mint'), phase: rnd() * Math.PI * 2
        });
      }
      this.starConstellation = [];
      for (let i = 0; i < 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        const starR = 132 + Math.pow(Math.abs(Math.cos(a * 4)), 2.4) * 112;
        this.starConstellation.push({
          x: Math.cos(a) * starR, y: Math.sin(a) * starR + 24, z: 5440 + Math.sin(a * 8) * 24,
          size: 3.2 + (i % 4) * 1.3, glowKey: i % 4 === 0 ? 'ice' : 'gold', phase: a * 3
        });
      }
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        this.starConstellation.push({
          x: Math.cos(a) * 260, y: Math.sin(a) * 170 + 24, z: 5460 + Math.cos(a * 2) * 35,
          size: 2.6 + (i % 3) * 1.0, glowKey: i % 2 === 0 ? 'mint' : 'violet', phase: a * 2
        });
      }
    }

    _eiffelHalfW(u) { return 12 + Math.pow(1 - u, 2.25) * 135; }

    /* =========================================================================
     * PUBLIC NAVIGATION & INDIVIDUAL BOTANICAL FLOWER FOCUS / BLOOM API
     * ========================================================================= */
    toggleScatter() {
      if (this.mode === 'portal') { this.exitPortal(true); return 'scattered'; }
      this.mode = this.mode === 'tree' ? 'scattered' : 'tree';
      return this.mode;
    }

    enterPortal(id) {
      const normalized = id === 'roses' ? 'flowers' : id;
      const zone = ZONES.find(z => z.id === normalized) || ZONES[0];
      this.mode = 'portal';
      this.activeZoneIndex = zone.index;
      this.camZ = Math.max(0, zone.startZ - 260);
      this.targetCamZ = zone.startZ;
      this.targetCamX = 0; this.targetCamY = 12;
      this.targetEyeX = 0; this.targetEyeY = 0;
      this.worldBoost = 0.65;
      this.bursts3D = []; this.ripples = [];
      this.unfocusFlower(true);
      if (zone.id === 'paris') this._seedParisStarryShow();
      else { this.parisSparks = []; this.parisRockets = []; this.parisFlashes = []; }
      if (zone.id !== 'flowers') { this._resetAllFlowerPetals(); this.flowerBannerTimer = 0; }
    }

    jumpToZone(id) {
      const normalized = id === 'roses' ? 'flowers' : id;
      const zone = ZONES.find(z => z.id === normalized); if (!zone) return;
      this.autoCruise = false;
      this.camZ = zone.startZ;
      this.targetCamZ = zone.startZ;
      this.activeZoneIndex = zone.index;
      this.worldBoost = 0.65;
      this.unfocusFlower(true);
      if (zone.id === 'paris') this._seedParisStarryShow();
      else { this.parisSparks = []; this.parisRockets = []; this.parisFlashes = []; }
      if (zone.id !== 'flowers') { this._resetAllFlowerPetals(); this.flowerBannerTimer = 0; }
      if (this.onZoneChange) this.onZoneChange(zone);
    }

    _resetFlowerPetals(fl) {
      fl.phase = 'intact';
      fl.phaseTimer = 0;
      fl.regrowScale = 1;
      fl.bloomTarget = 0.24;
      fl.petals.forEach(p => {
        p.state = 'attached';
        p.chargeGlow = 0;
        p.driftT = 0;
      });
    }

    _resetAllFlowerPetals() {
      this.flowerStates.forEach(fl => this._resetFlowerPetals(fl));
      this.petalBurstSparks = [];
      this.petalShockRings = [];
    }

    // Focus Camera Smoothly Directly Onto ONE Specific Independent Flower for 2K Vector Macro Close-Up!
    focusFlower(flowerId, audio = null) {
      const fl = this.flowerStates.find(f => f.id === flowerId);
      if (!fl) return null;
      if (this.focusedFlowerId !== fl.id) {
        this.flowerBannerTimer = 0;
        this._resetAllFlowerPetals();
      }
      this.autoCruise = false;
      this.focusedFlowerId = fl.id;
      this.targetCamX = fl.x;
      this.targetCamY = -124 + fl.stemH + 4;
      this.targetCamZ = fl.z - 220;
      this.targetEyeX = 0; this.targetEyeY = 0;
      fl.bloomTarget = Math.max(fl.bloomTarget, 0.36);
      fl.glow = 1.0;
      if (audio) audio.playRoseBloom();
      if (this.onFlowerFocusChange) this.onFlowerFocusChange(fl);
      return `已拉近「${fl.name}」超清微距特写 · 再点一下花朵，花瓣将逐片分离散落并逐一炸开！`;
    }

    unfocusFlower(silent = false) {
      const had = this.focusedFlowerId !== null;
      this.focusedFlowerId = null;
      this._resetAllFlowerPetals();
      if (ZONES[this.activeZoneIndex] && ZONES[this.activeZoneIndex].id === 'flowers') {
        this.targetCamX = 0;
        this.targetCamY = 12;
        this.targetCamZ = ZONES[3].startZ;
      }
      if (had && !silent && this.onFlowerFocusChange) this.onFlowerFocusChange(null);
    }

    // TRUE INDIVIDUAL-PETAL BLOOM -> PHYSICAL DETACHMENT -> IRREGULAR SCREEN SCATTER -> PER-PETAL EXPLOSION!
    bloomFlower(flowerId, W, H, audio = null) {
      const fl = this.flowerStates.find(f => f.id === flowerId);
      if (!fl) return null;
      const vw = W || this.lastW || 1280, vh = H || this.lastH || 720;

      // If flower already finished exploding, regrow fresh attached petals cleanly first!
      if (fl.phase !== 'intact') this._resetFlowerPetals(fl);

      fl.phase = 'scattering';
      fl.phaseTimer = 0;
      fl.bloomTarget = 1.0;
      fl.glow = 1.4;
      this.worldBoost = 1.1;

      const prof = this.profile;
      this.flowerBannerText = prof ? prof.flowerTitle : `「${fl.name}」花瓣分离绽放`;
      this.flowerBannerSub = `${fl.name} · 独立花瓣散落界面并逐一炸开 ✦`;
      this.flowerBannerTimer = 6.2;

      // Schedule EVERY real attached petal on this flower to peel off organically -> float to a unique irregular spot across the entire interface -> charge & explode individually!
      const total = fl.petals.length;
      const marginX = vw * 0.09, marginTop = vh * 0.21, marginBot = vh * 0.72;
      // Golden-ratio quasirandom scatter with organic jitter so petals spread irregularly across the ENTIRE screen with crisp airy breathing space!
      fl.petals.forEach((p, idx) => {
        const order = (p.detachOrder !== undefined ? p.detachOrder : (idx / total));
        p.state = 'attached';
        p.detachAt = 0.26 + order * 0.74; // Smooth flower unfurl first (0..0.26s), then real petals peel away visibly one by one!
        p.driftDur = 0.88 + (idx % 5) * 0.12;
        const rx = ((idx * 0.6180339887 + 0.13 + (Math.sin(idx * 7.3) * 0.08)) % 1 + 1) % 1;
        const ry = ((idx * 0.3819660113 + 0.19 + (Math.cos(idx * 5.1) * 0.10)) % 1 + 1) % 1;
        p.destX = marginX + rx * (vw - marginX * 2);
        p.destY = marginTop + ry * (marginBot - marginTop);
        p.vrot = (idx % 2 === 0 ? 1 : -1) * (0.85 + (idx % 4) * 0.42);
        p.flip = (idx * 0.9) % (Math.PI * 2);
        p.vflip = 1.35 + (idx % 5) * 0.50;
        p.chargeGlow = 0;
        p.explodeAt = p.detachAt + p.driftDur + 0.62 + (idx / total) * 1.35;
      });

      if (audio) audio.playRoseBloom();
      return `✦ 「${fl.name}」的每片独立花瓣正在分离散落界面，随后逐一炸开星辉！`;
    }

    _explodeSinglePetal(p, audio) {
      p.state = 'exploded';
      const sc = Math.max(1, (this.lastW || 1280) / 1280);
      const cx = p.sx, cy = p.sy - p.curH * 0.35;
      // Delicate luminous shock-ring right around this exploding individual petal!
      this.petalShockRings.push({ x: cx, y: cy, r: Math.max(p.curW, p.curH) * 0.22, maxR: Math.max(p.curW, p.curH) * 1.55, col: p.hi, life: 1.0 });

      // Shatter THIS specific petal into 38 fine glittering micro-petal shards + iridescent botanical pollen stardust!
      const cols = [p.hi, p.mid, p.sparkColor || '#fff2c2', '#ffffff'];
      for (let i = 0; i < 38; i++) {
        const a = (i / 38) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const spd = (38 + Math.pow(Math.random(), 0.6) * 185) * sc;
        const isShard = i < 14;
        this.petalBurstSparks.push({
          x: cx + (Math.random() - 0.5) * p.curW * 0.45,
          y: cy + (Math.random() - 0.5) * p.curH * 0.45,
          vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 24 * sc,
          color: cols[i % cols.length],
          isShard,
          size: (isShard ? (4.0 + Math.random() * 4.2) : (1.9 + Math.random() * 2.5)) * sc,
          rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 8,
          life: 1.15 + Math.random() * 0.45,
          decay: isShard ? 0.62 : 0.72,
          phase: Math.random() * Math.PI * 2
        });
      }
      if (audio && Math.random() < 0.35) audio.playChime(Math.floor(Math.random() * 10));
    }

    hitTestFlower(px, py) {
      let best = null;
      for (let i = 0; i < this.flowerStates.length; i++) {
        const fl = this.flowerStates[i];
        if (!fl.lastScreen) continue;
        const d = Math.hypot(px - fl.lastScreen.sx, py - fl.lastScreen.sy);
        if (d <= fl.lastScreen.hitR && (!best || fl.lastScreen.z < best.lastScreen.z)) best = fl;
      }
      return best;
    }

    exitPortal(toScattered = false) {
      this.mode = toScattered ? 'scattered' : 'tree';
      this.autoCruise = false;
      this.unfocusFlower(true);
      if (!toScattered) this.warpProgress = Math.min(this.warpProgress, 0.25);
    }

    toggleAutoDolly() { this.autoCruise = !this.autoCruise; if (this.autoCruise) this.unfocusFlower(); return this.autoCruise; }
    setDepthNormalized(v) { this.unfocusFlower(); this.targetCamZ = Math.max(0, Math.min(MAX_Z, v * MAX_Z)); }
    getDepthNormalized() { return Math.max(0, Math.min(1, this.camZ / MAX_Z)); }
    adjustZoom(delta) {
      this.autoCruise = false;
      if (this.focusedFlowerId && Math.abs(delta) > 25) this.unfocusFlower();
      this.targetCamZ = Math.max(0, Math.min(MAX_Z, this.targetCamZ + delta * 1.45));
    }
    setLookOffset(nx, ny) { this.targetEyeX = Math.max(-1, Math.min(1, nx)); this.targetEyeY = Math.max(-1, Math.min(1, ny)); }
    get activePortalId() { return ZONES[this.activeZoneIndex] ? ZONES[this.activeZoneIndex].id : 'norway'; }

    triggerWorldClick(px, py, W, H, audio) {
      const z = ZONES[this.activeZoneIndex];

      // LAYER 04: INDIVIDUAL CLICKABLE FLOWERS — CLICK ANY FLOWER FOR MACRO -> CLICK AGAIN TO BLOOM!
      if (z.id === 'flowers') {
        this.ripples.push({ x: px, y: py, r: 10, life: 1.0 });
        if (this.focusedFlowerId) {
          // Clicking while in macro close-up blooms THAT exact flower wide open!
          return this.bloomFlower(this.focusedFlowerId, W, H, audio);
        }
        // In panoramic garden view: hit-test the 6 independent botanical flowers!
        const hit = this.hitTestFlower(px, py);
        if (hit) {
          return this.focusFlower(hit.id, audio);
        }
        // If user clicked slightly between flowers, gently select the nearest one horizontally
        let nearest = null, bestD = Infinity;
        for (const fl of this.flowerStates) {
          if (!fl.lastScreen) continue;
          const d = Math.hypot(px - fl.lastScreen.sx, py - fl.lastScreen.sy);
          if (d < bestD) { bestD = d; nearest = fl; }
        }
        if (nearest && bestD < Math.min(W, H) * 0.28) return this.focusFlower(nearest.id, audio);
        return '点击任意一朵独立花卉（郁金香/紫罗兰/白百合/香槟玫瑰/吉野樱/绣球）放大特写！';
      }

      // LAYER 03 (Paris Hillside Overlook): Launch extra grand Starry-Sky Fireworks above Eiffel Tower!
      if (z.id === 'paris') {
        this.ripples.push({ x: px, y: py, r: 8, life: 1.0 });
        this.worldBoost = 1.1;
        this._spawnParisFirework(px / W, Math.min(0.46, py / H), 'starry');
        this._spawnParisFirework(0.24 + Math.random() * 0.52, 0.16 + Math.random() * 0.18, 'willow');
        if (audio) audio.playFireworkPop();
        return '巴黎夜空满天星烟花绽放 · 埃菲尔铁塔光影闪耀！';
      }

      // Other 3D worlds interactive bursts
      this.ripples.push({ x: px, y: py, r: 8, life: 1.0 });
      this.worldBoost = 1.0;
      const worldX = this.camX + ((px - W * 0.5) / W) * 420;
      const worldY = this.camY - ((py - H * 0.5) / H) * 280;
      const worldZ = this.camZ + 380;
      for (let i = 0; i < 36; i++) {
        const a = Math.random() * Math.PI * 2, el = (Math.random() - 0.5) * Math.PI, sp = 90 + Math.random() * 210;
        this.bursts3D.push({ x: worldX, y: worldY, z: worldZ, vx: Math.cos(a) * Math.cos(el) * sp, vy: Math.sin(el) * sp, vz: Math.sin(a) * Math.cos(el) * sp, color: z.accent, size: 3 + Math.random() * 5, life: 1.0 });
      }
      if (z.id === 'norway') { if (audio) audio.playSparkleArpeggio(); return '挪威极光帷幕舞动 · 峡湾木屋与冰晶雪谷熠熠生辉！'; }
      if (z.id === 'arctic') { if (audio) audio.playLighthouseHorn(); return '极地灯塔光束全开 · 三十四盏发光花莲照亮星海！'; }
      if (audio) audio.playCelestialBloom();
      return (this.profile ? this.profile.cosmosTitle : '致朋友') + ' · 祝你 2026 圣诞快乐、平安顺遂！';
    }

    /* =========================================================================
     * LAYER 03 CONTINUOUS PARIS STARRY-SKY FIREWORKS ANIMATION
     * ========================================================================= */
    _seedParisStarryShow() {
      this.parisRockets = [];
      this.parisSparks = [];
      this.parisFlashes = [];
      this.parisFwTimer = 0.12;
      // Immediately fill the Paris sky with rich starry fireworks & gold willows!
      this._spawnParisFirework(0.22, 0.22, 'starry');
      this._spawnParisFirework(0.78, 0.20, 'starry');
      this._spawnParisFirework(0.36, 0.15, 'willow');
      this._spawnParisFirework(0.66, 0.17, 'ring');
      this._spawnParisFirework(0.50, 0.14, 'starry');
    }

    _spawnParisFirework(nx, ny, style = 'starry') {
      const palettes = [
        ['#ffffff', '#ffe59c', '#ffb65c'],
        ['#ffffff', '#b8ecff', '#62b4ff'],
        ['#fff6f9', '#ffc4d8', '#ffd898'],
        ['#f2fff8', '#98f5d2', '#ffe89c']
      ];
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      this.parisRockets.push({
        nx, ny, sx: nx + (Math.random() - 0.5) * 0.08, sy: 0.68,
        t: 0, dur: 0.42 + Math.random() * 0.22, style, pal, trail: []
      });
    }

    _updateParisFireworks(dt) {
      this.parisFwTimer -= dt;
      if (this.parisFwTimer <= 0) {
        this.parisFwTimer = 0.30 + Math.random() * 0.32; // Rich, sparkling starry-sky symphony!
        const nx = 0.10 + Math.random() * 0.80;
        const ny = 0.08 + Math.random() * 0.30;
        const r = Math.random();
        const style = r < 0.50 ? 'starry' : (r < 0.80 ? 'willow' : 'ring');
        this._spawnParisFirework(nx, ny, style);
      }

      for (let i = this.parisRockets.length - 1; i >= 0; i--) {
        const rk = this.parisRockets[i];
        rk.t += dt / rk.dur;
        const u = Math.min(1, rk.t), ease = 1 - Math.pow(1 - u, 1.8);
        rk.cx = rk.sx + (rk.nx - rk.sx) * ease;
        rk.cy = rk.sy + (rk.ny - rk.sy) * ease;
        rk.trail.push({ x: rk.cx, y: rk.cy });
        if (rk.trail.length > 9) rk.trail.shift();
        if (u >= 1) {
          this.parisFlashes.push({ nx: rk.nx, ny: rk.ny, col: rk.pal[1], life: 1.0 });
          const isStarry = rk.style === 'starry';
          const isWillow = rk.style === 'willow';
          const isRing = rk.style === 'ring';
          const cnt = isStarry ? 76 : (isWillow ? 58 : 44);
          for (let k = 0; k < cnt; k++) {
            const a = (k / cnt) * Math.PI * 2 + (isRing ? 0 : (Math.random() - 0.5) * 0.22);
            const spd = isStarry ? (0.04 + Math.pow(Math.random(), 0.52) * 0.24)
              : (isRing ? (k % 2 === 0 ? 0.16 : 0.09) : (0.04 + Math.random() * 0.18));
            this.parisSparks.push({
              x: rk.nx, y: rk.ny, px: rk.nx, py: rk.ny,
              vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 1.15,
              col: rk.pal[k % rk.pal.length],
              life: isStarry ? (1.55 + Math.random() * 0.9) : (1.05 + Math.random() * 0.45),
              decay: isStarry ? 0.40 : (isWillow ? 0.52 : 0.68),
              drag: isStarry ? 0.08 : 0.16,
              grav: isWillow ? 0.11 : (isStarry ? 0.018 : 0.065),
              size: isStarry ? (1.5 + Math.random() * 1.4) : (1.7 + Math.random() * 1.3),
              strobe: isStarry || (k % 3 === 0),
              phase: Math.random() * Math.PI * 2
            });
          }
          this.parisRockets.splice(i, 1);
        }
      }

      for (let i = this.parisSparks.length - 1; i >= 0; i--) {
        const sp = this.parisSparks[i];
        sp.px = sp.x; sp.py = sp.y;
        sp.x += sp.vx * dt; sp.y += sp.vy * dt;
        sp.vx *= Math.pow(sp.drag, dt);
        sp.vy = sp.vy * Math.pow(sp.drag, dt) + sp.grav * dt;
        sp.life -= sp.decay * dt;
        if (sp.life <= 0) this.parisSparks.splice(i, 1);
      }
      for (let i = this.parisFlashes.length - 1; i >= 0; i--) {
        this.parisFlashes[i].life -= dt * 2.5;
        if (this.parisFlashes[i].life <= 0) this.parisFlashes.splice(i, 1);
      }
    }

    /* =========================================================================
     * UPDATE LOOP
     * ========================================================================= */
    update(dt, audio = null) {
      const targetScatter = (this.mode === 'scattered' || this.mode === 'portal') ? 1 : 0;
      this.scatterProgress += (targetScatter - this.scatterProgress) * Math.min(1, dt * 4.4);
      if (Math.abs(this.scatterProgress - targetScatter) < 0.002) this.scatterProgress = targetScatter;

      const targetWarp = this.mode === 'portal' ? 1 : 0;
      this.warpProgress += (targetWarp - this.warpProgress) * Math.min(1, dt * 7.5);
      if (Math.abs(this.warpProgress - targetWarp) < 0.025) this.warpProgress = targetWarp;

      if (this.warpProgress > 0.01) {
        if (this.autoCruise) {
          this.targetCamZ += dt * 195;
          if (this.targetCamZ > MAX_Z) this.targetCamZ = 0;
        }
        this.camZ += (this.targetCamZ - this.camZ) * Math.min(1, dt * 5.2);
        this.eyeX += (this.targetEyeX - this.eyeX) * Math.min(1, dt * 5.5);
        this.eyeY += (this.targetEyeY - this.eyeY) * Math.min(1, dt * 5.5);

        const desiredX = this.focusedFlowerId ? this.targetCamX : this.eyeX * 72;
        const desiredY = this.focusedFlowerId ? this.targetCamY : (14 - this.eyeY * 44);
        this.camX += (desiredX - this.camX) * Math.min(1, dt * 5.0);
        this.camY += (desiredY - this.camY) * Math.min(1, dt * 5.0);

        this.worldBoost = Math.max(0, this.worldBoost - dt * 0.45);
        this.flowerBannerTimer = Math.max(0, this.flowerBannerTimer - dt);

        for (let i = 0; i < this.skyLanterns.length; i++) { const sl = this.skyLanterns[i]; sl.y += sl.vy * dt; if (sl.y > 240) sl.y = -80; }
        for (let i = 0; i < this.norwayDiamondSnow.length; i++) { const ds = this.norwayDiamondSnow[i]; ds.y -= ds.vy * dt; if (ds.y < -120) ds.y = 220; }

        if (this.camZ > 1750 && this.camZ < 3500) this._updateParisFireworks(dt);

        // Step ALL 6 independent flowers AND every individual petal's 4-stage lifecycle!
        for (let i = 0; i < this.flowerStates.length; i++) {
          const fl = this.flowerStates[i];
          fl.bloom += (fl.bloomTarget - fl.bloom) * Math.min(1, dt * 3.8);
          fl.glow = Math.max(0, fl.glow - dt * 0.85);

          if (fl.phase === 'scattering') {
            fl.phaseTimer += dt;
            let allExploded = true;
            for (let k = 0; k < fl.petals.length; k++) {
              const p = fl.petals[k];
              if (p.state === 'attached') {
                allExploded = false;
                if (fl.phaseTimer >= p.detachAt) {
                  // Physically detach THIS exact petal from its real position on the flower!
                  p.state = 'drifting';
                  p.startX = p.lastX; p.startY = p.lastY;
                  p.sx = p.lastX; p.sy = p.lastY;
                  p.startW = p.lastW; p.startH = p.lastH;
                  p.curW = p.lastW; p.curH = p.lastH;
                  p.curRot = p.lastRot;
                  p.driftT = 0;
                  // Graceful curved wind-arc control point to irregular scatter destination!
                  p.ctrlX = (p.startX + p.destX) * 0.5 + Math.sin(k * 2.3) * (this.lastW * 0.14);
                  p.ctrlY = Math.min(p.startY, p.destY) - (this.lastH * 0.14) + Math.cos(k * 1.9) * (this.lastH * 0.08);
                }
              } else if (p.state === 'drifting') {
                allExploded = false;
                p.driftT += dt / p.driftDur;
                const u = Math.min(1, p.driftT);
                const ease = 1 - Math.pow(1 - u, 2.4);
                const inv = 1 - ease;
                p.sx = inv * inv * p.startX + 2 * inv * ease * p.ctrlX + ease * ease * p.destX;
                p.sy = inv * inv * p.startY + 2 * inv * ease * p.ctrlY + ease * ease * p.destY;
                // Gentle 3D depth-perspective scale as each petal drifts out across the screen so every single petal stays airy & distinct!
                const depthScale = 1 - ease * 0.34;
                p.curW = p.startW * depthScale;
                p.curH = p.startH * depthScale;
                p.curRot += p.vrot * dt;
                p.flip += p.vflip * dt;
                if (u >= 1) p.state = 'floating';
              } else if (p.state === 'floating' || p.state === 'charging') {
                allExploded = false;
                // Gentle suspended buoyant 3D float across the interface before exploding!
                p.sx += Math.sin(fl.phaseTimer * 1.8 + p.swayPhase) * 14 * dt;
                p.sy += Math.cos(fl.phaseTimer * 1.5 + p.swayPhase) * 10 * dt;
                p.curRot += p.vrot * 0.45 * dt;
                p.flip += p.vflip * 0.65 * dt;
                const rem = p.explodeAt - fl.phaseTimer;
                if (rem <= 0.34 && rem > 0) {
                  p.state = 'charging';
                  p.chargeGlow = 1 - rem / 0.34;
                } else if (rem <= 0) {
                  this._explodeSinglePetal(p, audio);
                }
              }
            }
            if (allExploded) {
              fl.phase = 'regrowing';
              fl.phaseTimer = 0;
              fl.regrowScale = 0.01;
            }
          } else if (fl.phase === 'regrowing') {
            fl.phaseTimer += dt;
            if (fl.phaseTimer > 1.35) {
              // Smoothly regrow fresh intact flower petals after the full-screen cascade finishes!
              fl.regrowScale = Math.min(1, (fl.phaseTimer - 1.35) / 0.9);
              fl.petals.forEach(p => { p.state = 'attached'; p.chargeGlow = 0; });
              fl.bloomTarget = 0.32;
              if (fl.regrowScale >= 1) fl.phase = 'intact';
            }
          }
        }

        // Update Per-Petal Explosion Micro-Shards, Stardust & Shock Rings!
        for (let i = this.petalBurstSparks.length - 1; i >= 0; i--) {
          const sp = this.petalBurstSparks[i];
          sp.x += sp.vx * dt; sp.y += sp.vy * dt;
          sp.vx *= Math.pow(0.18, dt); sp.vy = sp.vy * Math.pow(0.22, dt) + 34 * dt;
          sp.rot += sp.vrot * dt; sp.life -= sp.decay * dt;
          if (sp.life <= 0) this.petalBurstSparks.splice(i, 1);
        }
        for (let i = this.petalShockRings.length - 1; i >= 0; i--) {
          const sr = this.petalShockRings[i];
          sr.r += (sr.maxR - sr.r) * Math.min(1, dt * 6.5);
          sr.life -= dt * 2.2;
          if (sr.life <= 0) this.petalShockRings.splice(i, 1);
        }

        const newZoneIdx = Math.max(0, Math.min(ZONES.length - 1, Math.floor((this.camZ + 220) / ZONE_DEPTH)));
        if (newZoneIdx !== this.activeZoneIndex) {
          this.activeZoneIndex = newZoneIdx;
          if (ZONES[newZoneIdx].id !== 'flowers') this.unfocusFlower();
          if (ZONES[newZoneIdx].id === 'paris' && this.parisSparks.length === 0) this._seedParisStarryShow();
          if (this.onZoneChange) this.onZoneChange(ZONES[newZoneIdx]);
        }

        const slider = document.getElementById('depthSlider');
        if (slider && document.activeElement !== slider) slider.value = Math.round(this.getDepthNormalized() * 100);

        for (let i = this.bursts3D.length - 1; i >= 0; i--) {
          const b = this.bursts3D[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
          b.vx *= Math.pow(0.25, dt); b.vy *= Math.pow(0.25, dt); b.vz *= Math.pow(0.25, dt); b.life -= dt * 0.9;
          if (b.life <= 0) this.bursts3D.splice(i, 1);
        }
        for (let i = this.ripples.length - 1; i >= 0; i--) {
          const rp = this.ripples[i]; rp.r += dt * 220; rp.life -= dt * 1.25;
          if (rp.life <= 0) this.ripples.splice(i, 1);
        }
      }
    }

    /* =========================================================================
     * SHATTERED TREE PORTAL PRISMS (5 Apple Liquid Glass Cards — NO HEARTS!)
     * ========================================================================= */
    drawCrystalShards(c, W, H, t, rotY) {
      this.shardHitboxes = [];
      if (this.scatterProgress < 0.08 || this.warpProgress > 0.96) return;

      const vis = Math.min(1, (this.scatterProgress - 0.08) / 0.82) * (1 - this.warpProgress);
      const isPortrait = H > W * 1.05;
      const cx = W * 0.5, cy = H * (isPortrait ? 0.46 : 0.455);

      const cards = ZONES.map((z, i) => {
        let x, y, depth, sc;
        if (isPortrait) {
          const pos = [[-0.25, -0.19], [0.25, -0.15], [-0.25, 0.03], [0.25, 0.07], [0.0, 0.24]][i];
          x = cx + pos[0] * W * vis + Math.sin(t + i) * 4;
          y = cy + pos[1] * H * vis + Math.cos(t * 1.1 + i) * 5;
          depth = 0.2; sc = 0.95 * (0.45 + 0.55 * vis);
        } else {
          const spread = i - 2, rx = Math.min(W * 0.195, 228);
          x = cx + spread * rx * vis + Math.sin(rotY * 0.6) * 24;
          y = cy + (Math.abs(spread) === 1 ? -54 : (Math.abs(spread) === 2 ? 42 : -18)) * vis + Math.sin(t * 1.3 + i * 1.2) * 7;
          depth = 1 - Math.abs(spread) * 0.25;
          sc = (1.02 - Math.abs(spread) * 0.05) * (0.45 + 0.55 * vis);
        }
        return { z, x, y, depth, sc, i };
      });

      c.save(); c.globalAlpha = vis * 0.36; c.strokeStyle = 'rgba(255, 240, 200, 0.72)'; c.lineWidth = 1.2; c.setLineDash([4, 6]);
      c.beginPath(); cards.forEach((pt, idx) => idx === 0 ? c.moveTo(pt.x, pt.y) : c.lineTo(pt.x, pt.y)); c.stroke(); c.setLineDash([]); c.restore();

      const baseW = isPortrait ? Math.min(156, W * 0.40) : Math.min(194, W * 0.158);
      const baseH = baseW * 0.74;

      cards.forEach(({ z, x, y, depth, sc, i }) => {
        const isHover = this.hoveredShardId === z.id, fSc = sc * (isHover ? 1.10 : 1.0);
        const w = baseW * fSc, h = baseH * fSc, hw = w * 0.5, hh = h * 0.5;
        this.shardHitboxes.push({ id: z.id, x, y, r: Math.max(hw, hh) * 1.06, depth });

        c.save(); c.globalAlpha = vis; c.translate(x, y);
        c.save(); c.globalCompositeOperation = 'lighter';
        const gr = Math.max(w, h) * (isHover ? 0.92 : 0.68);
        const hg = c.createRadialGradient(0, 0, 10, 0, 0, gr);
        hg.addColorStop(0, z.accent + '48'); hg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = hg; c.beginPath(); c.arc(0, 0, gr, 0, Math.PI * 2); c.fill(); c.restore();

        c.save(); c.shadowColor = 'rgba(0,0,0,0.62)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
        const bg = c.createLinearGradient(-hw, -hh, hw, hh);
        bg.addColorStop(0, 'rgba(30, 38, 56, 0.84)'); bg.addColorStop(1, 'rgba(12, 16, 28, 0.92)');
        c.fillStyle = bg; c.beginPath(); c.roundRect(-hw, -hh, w, h, 20); c.fill(); c.restore();

        c.save(); c.beginPath(); c.roundRect(-hw, -hh, w, h, 20); c.clip();
        this._drawShardMini3DEmblem(c, z, w, h, t); c.restore();

        c.strokeStyle = isHover ? '#ffffff' : 'rgba(255, 255, 255, 0.28)'; c.lineWidth = isHover ? 1.8 : 1.1;
        c.beginPath(); c.roundRect(-hw, -hh, w, h, 20); c.stroke();

        c.fillStyle = z.accent; c.font = `600 ${isPortrait ? 9.5 : 10}px -apple-system, sans-serif`; c.textAlign = 'center';
        c.fillText(`3D LAYER 0${i + 1}`, 0, hh - 30);
        c.fillStyle = '#ffffff'; c.font = `600 ${isPortrait ? 12 : 13.5}px -apple-system, "PingFang SC", sans-serif`;
        c.fillText(z.title, 0, hh - 13);
        c.restore();
      });
    }

    _drawShardMini3DEmblem(c, z, w, h, t) {
      const cy = -h * 0.12;
      c.save(); c.strokeStyle = z.accent; c.fillStyle = z.accent + '28'; c.lineWidth = 1.4;
      if (z.id === 'norway') {
        c.beginPath();
        c.moveTo(-w * 0.38, cy + 28); c.lineTo(-w * 0.14, cy - 22); c.lineTo(w * 0.06, cy + 28);
        c.moveTo(-w * 0.08, cy + 28); c.lineTo(w * 0.16, cy - 30); c.lineTo(w * 0.38, cy + 28);
        c.fill(); c.stroke();
      } else if (z.id === 'arctic') {
        if (this.sprites && this.sprites.lotusLanterns[0]) {
          const ls = 58 + Math.sin(t * 2) * 3;
          c.drawImage(this.sprites.lotusLanterns[0], -ls * 0.5, cy - ls * 0.38, ls, ls * 0.75);
        }
      } else if (z.id === 'paris') {
        c.beginPath();
        c.moveTo(0, cy - 34); c.quadraticCurveTo(w * 0.05, cy + 2, w * 0.24, cy + 28);
        c.moveTo(0, cy - 34); c.quadraticCurveTo(-w * 0.05, cy + 2, -w * 0.24, cy + 28);
        c.moveTo(-w * 0.14, cy + 6); c.lineTo(w * 0.14, cy + 6);
        c.moveTo(-w * 0.08, cy - 12); c.lineTo(w * 0.08, cy - 12); c.stroke();
        // Tiny firework sparkle above Eiffel emblem
        c.fillStyle = '#ffe9a8';
        [[-22, -24], [24, -20], [18, -32]].forEach(([sx, sy]) => { c.beginPath(); c.arc(sx, cy + sy, 2.2, 0, Math.PI * 2); c.fill(); });
      } else if (z.id === 'flowers') {
        if (this.sprites && this.sprites.flowerSpecies.length >= 5) {
          c.drawImage(this.sprites.flowerSpecies[1], -40, cy - 16, 38, 38);
          c.drawImage(this.sprites.flowerSpecies[4], 4, cy - 16, 38, 38);
          c.drawImage(this.sprites.flowerSpecies[0], -22, cy - 28, 44, 44);
        }
      } else {
        c.save(); c.translate(0, cy); c.rotate(t * 0.22);
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2, r = i % 2 === 0 ? 28 : 10;
          i === 0 ? c.moveTo(Math.cos(a) * r, Math.sin(a) * r) : c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255, 240, 195, 0.52)'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(0, 0, 34, 13, -0.35, 0, Math.PI * 2); c.stroke();
        c.restore();
      }
      c.restore();
    }

    hitTestShard(px, py) {
      let best = null;
      for (let i = 0; i < this.shardHitboxes.length; i++) {
        const s = this.shardHitboxes[i];
        if (Math.hypot(px - s.x, py - s.y) <= s.r && (!best || s.depth > best.depth)) best = s;
      }
      return best;
    }

    /* =========================================================================
     * REAL-TIME 3D MULTI-LAYER VOYAGE RENDERER
     * ========================================================================= */
    _proj(wx, wy, wz, W, H, yaw, pitch) {
      const rx = wx - this.camX, ry = wy - this.camY, rz = wz - this.camZ;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = rx * cy - rz * sy, z1 = rx * sy + rz * cy;
      const y2 = ry * cp - z1 * sp, z2 = ry * sp + z1 * cp;
      if (z2 < 14 || z2 > 1650) return null;
      const f = Math.min(W, H) * 0.94;
      return { sx: W * 0.5 + (x1 / z2) * f, sy: H * 0.5 - (y2 / z2) * f, z: z2, sc: f / z2, fog: Math.max(0, Math.min(1, 1 - (z2 - 220) / 1380)) };
    }

    drawActivePortal(c, W, H, t) {
      if (this.warpProgress < 0.01) return;
      this.lastW = W; this.lastH = H;
      c.save();
      c.globalAlpha = Math.min(1, this.warpProgress * 1.15);
      const yaw = this.focusedFlowerId ? this.eyeX * 0.08 : this.eyeX * 0.24;
      const pitch = this.focusedFlowerId ? this.eyeY * 0.06 : this.eyeY * 0.16;

      const zoneFloat = Math.max(0, Math.min(ZONES.length - 1.001, this.camZ / ZONE_DEPTH));
      const zIdx = Math.floor(zoneFloat), zFrac = zoneFloat - zIdx;
      const zA = ZONES[zIdx], zB = ZONES[Math.min(ZONES.length - 1, zIdx + 1)];
      const skyG = c.createLinearGradient(0, 0, 0, H);
      skyG.addColorStop(0, lerpRGB(zA.skyTop, zB.skyTop, zFrac));
      skyG.addColorStop(0.55, lerpRGB(zA.skyMid, zB.skyMid, zFrac));
      skyG.addColorStop(1, lerpRGB(zA.skyBot, zB.skyBot, zFrac));
      c.fillStyle = skyG; c.fillRect(0, 0, W, H);

      c.save();
      for (let i = 0; i < this.tunnelStars.length; i++) {
        const st = this.tunnelStars[i], relZ = ((st.z - this.camZ) % 1500 + 1500) % 1500 + 25;
        const p = this._proj(st.x, st.y, this.camZ + relZ, W, H, yaw, pitch); if (!p) continue;
        c.globalAlpha = p.fog * (0.45 + 0.55 * Math.sin(t * 2.5 + st.phase)) * 0.9;
        c.fillStyle = st.tint; c.beginPath(); c.arc(p.sx, p.sy, Math.max(0.7, st.r * p.sc * 0.28), 0, Math.PI * 2); c.fill();
      }
      c.restore();

      if (this.camZ < 1450) this._drawZone0Norway(c, W, H, t, yaw, pitch);
      if (this.camZ > 450 && this.camZ < 2400) this._drawZone1Arctic(c, W, H, t, yaw, pitch);
      if (this.camZ > 1650 && this.camZ < 3420) this._drawZone2ParisHillside(c, W, H, t, yaw, pitch);
      if (this.camZ > 2950 && this.camZ < 4850) this._drawZone3IndividualFlowers(c, W, H, t, yaw, pitch);
      if (this.camZ > 3950) this._drawZone4GalaxyFinale(c, W, H, t, yaw, pitch);

      // Render Detached Individual Sculpted Petals Floating Irregularly Across Interface + Individual Petal Explosions!
      this._drawDetachedPetalsAndExplosions(c, t);

      // Refined Botanical Bloom Banner (cleanly centered away from top-left panel!)
      if (this.flowerBannerTimer > 0.05 && ZONES[this.activeZoneIndex].id === 'flowers') {
        const a = Math.min(1, this.flowerBannerTimer * 0.85);
        c.save(); c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle';
        const by = Math.max(108, H * 0.16);
        c.fillStyle = '#ffffff'; c.shadowColor = 'rgba(14, 18, 30, 0.92)'; c.shadowBlur = 18;
        c.font = `600 ${Math.min(24, Math.max(16, W * 0.020))}px -apple-system, "PingFang SC", serif`;
        c.fillText(this.flowerBannerText, W * 0.54, by);
        c.font = `400 ${Math.min(13.5, Math.max(11, W * 0.011))}px -apple-system, "PingFang SC", sans-serif`;
        c.fillStyle = '#f6e2be';
        c.fillText(this.flowerBannerSub, W * 0.54, by + 28);
        c.restore();
      }

      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.bursts3D.length; i++) {
        const b = this.bursts3D[i], p = this._proj(b.x, b.y, b.z, W, H, yaw, pitch); if (!p) continue;
        const r = Math.max(2, b.size * p.sc * 0.45 * b.life); c.globalAlpha = b.life;
        c.drawImage(this.sprites.glows.gold, p.sx - r * 2.5, p.sy - r * 2.5, r * 5, r * 5);
      }
      c.restore();
      for (let i = 0; i < this.ripples.length; i++) {
        const rp = this.ripples[i]; c.save(); c.strokeStyle = ZONES[this.activeZoneIndex].accent; c.globalAlpha = rp.life * 0.72; c.lineWidth = 2;
        c.beginPath(); c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); c.stroke(); c.restore();
      }

      const vig = c.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.36, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
      vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(2,5,14,0.46)');
      c.fillStyle = vig; c.fillRect(0, 0, W, H);
      c.restore();
    }

    /* ---------------- ZONE 0: NORWAY (VERTICAL-RAY SILK AURORA, RORBUER & ICE FLOES) ---------------- */
    _drawZone0Norway(c, W, H, t, yaw, pitch) {
      c.save(); c.globalCompositeOperation = 'screen';
      for (let ribbon = 0; ribbon < 2; ribbon++) {
        const segs = 34;
        for (let i = 0; i < segs; i++) {
          const u = i / segs, z = 250 + u * 880;
          const x = Math.sin(u * 6.5 + t * (0.48 + ribbon * 0.18) + ribbon * 2.4) * 260 + (ribbon === 0 ? -45 : 70);
          const yBot = 105 + Math.cos(u * 5.2 - t * 0.6 + ribbon) * 26, rayH = 145 + Math.sin(u * 14 + t * 1.9 + ribbon) * 48;
          const pBot = this._proj(x, yBot, z, W, H, yaw, pitch), pTop = this._proj(x + Math.sin(t + i) * 12, yBot + rayH, z, W, H, yaw, pitch);
          if (!pBot || !pTop) continue;
          const shimmer = 0.45 + 0.55 * Math.sin(i * 1.35 + t * 2.6 + ribbon * 1.9);
          const a = pBot.fog * (0.16 + 0.16 * this.worldBoost) * shimmer, rayW = Math.max(10, 46 * pBot.sc);
          const lg = c.createLinearGradient(pBot.sx, pBot.sy, pTop.sx, pTop.sy);
          if (ribbon === 0) {
            lg.addColorStop(0, `rgba(74,255,198,${(a * 1.45).toFixed(3)})`); lg.addColorStop(0.28, `rgba(42,224,178,${(a * 1.05).toFixed(3)})`);
            lg.addColorStop(0.72, `rgba(110,152,255,${(a * 0.55).toFixed(3)})`); lg.addColorStop(1, 'rgba(130,80,240,0)');
          } else {
            lg.addColorStop(0, `rgba(116,242,255,${(a * 1.25).toFixed(3)})`); lg.addColorStop(0.38, `rgba(164,118,255,${(a * 0.82).toFixed(3)})`);
            lg.addColorStop(0.78, `rgba(240,128,206,${(a * 0.35).toFixed(3)})`); lg.addColorStop(1, 'rgba(190,90,220,0)');
          }
          c.strokeStyle = lg; c.lineWidth = rayW; c.lineCap = 'round';
          c.beginPath(); c.moveTo(pBot.sx, pBot.sy); c.lineTo(pTop.sx, pTop.sy); c.stroke();
        }
      }
      c.restore();

      c.save();
      for (let zi = 0; zi < 18; zi++) {
        const z = 140 + zi * 64, pL = this._proj(-440, -118, z, W, H, yaw, pitch), pR = this._proj(440, -118, z, W, H, yaw, pitch);
        if (!pL || !pR) continue;
        c.strokeStyle = `rgba(128, 242, 218, ${(pL.fog * 0.22).toFixed(3)})`; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(pL.sx, pL.sy); c.lineTo(pR.sx, pR.sy); c.stroke();
      }
      this.fjordIceFloes.forEach(fl => {
        const bob = Math.sin(t * 1.3 + fl.phase) * 1.6;
        const p = this._proj(fl.x, -117 + bob, fl.z, W, H, yaw, pitch); if (!p) return;
        const rx = fl.rx * p.sc, ry = fl.rz * p.sc * 0.42; if (rx < 2) return;
        c.save(); c.globalAlpha = p.fog * 0.85;
        const ig = c.createRadialGradient(p.sx, p.sy - ry * 0.2, 1, p.sx, p.sy, rx);
        ig.addColorStop(0, '#ffffff'); ig.addColorStop(0.65, '#c4e6ff'); ig.addColorStop(1, '#588cb8');
        c.fillStyle = ig; c.beginPath(); c.ellipse(p.sx, p.sy, rx, Math.max(1.5, ry), 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(240, 252, 255, 0.72)'; c.lineWidth = 1; c.stroke(); c.restore();
      });
      c.restore();

      [...this.norwayPeaks].sort((a, b) => b.z - a.z).forEach(pk => {
        const baseY = -120, tip = this._proj(pk.x, baseY + pk.h, pk.z, W, H, yaw, pitch);
        const fL = this._proj(pk.x - pk.w, baseY, pk.z - pk.w * 0.45, W, H, yaw, pitch), fM = this._proj(pk.x, baseY, pk.z - pk.w * 0.72, W, H, yaw, pitch), fR = this._proj(pk.x + pk.w, baseY, pk.z - pk.w * 0.45, W, H, yaw, pitch);
        if (!tip || !fL || !fM || !fR) return;
        c.save(); c.globalAlpha = tip.fog;
        const gL = c.createLinearGradient(tip.sx, tip.sy, fL.sx, fL.sy); gL.addColorStop(0, '#eef8ff'); gL.addColorStop(0.24, '#5a8ab8'); gL.addColorStop(0.68, '#1b3557'); gL.addColorStop(1, '#081629');
        c.fillStyle = gL; c.beginPath(); c.moveTo(tip.sx, tip.sy); c.lineTo(fL.sx, fL.sy); c.lineTo(fM.sx, fM.sy); c.closePath(); c.fill();
        const gR = c.createLinearGradient(tip.sx, tip.sy, fR.sx, fR.sy); gR.addColorStop(0, '#ffffff'); gR.addColorStop(0.36, '#c2e2fc'); gR.addColorStop(0.75, '#4674a2'); gR.addColorStop(1, '#122c4a');
        c.fillStyle = gR; c.beginPath(); c.moveTo(tip.sx, tip.sy); c.lineTo(fM.sx, fM.sy); c.lineTo(fR.sx, fR.sy); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(235, 250, 255, 0.55)'; c.lineWidth = Math.max(0.8, 1.5 * tip.sc);
        c.beginPath(); c.moveTo(fL.sx, fL.sy); c.lineTo(tip.sx, tip.sy); c.lineTo(fR.sx, fR.sy); c.stroke(); c.restore();
      });

      [...this.norwayPines].sort((a, b) => b.z - a.z).forEach(pn => {
        const base = this._proj(pn.x, -118, pn.z, W, H, yaw, pitch); if (!base) return;
        const ph = pn.h * base.sc; c.save(); c.globalAlpha = base.fog * 0.92;
        c.drawImage(this.sprites.bgPineSprite, base.sx - ph * 0.34, base.sy - ph, ph * 0.68, ph); c.restore();
      });

      [...this.norwayCabins].sort((a, b) => b.z - a.z).forEach((cb, idx) => {
        const p = this._proj(cb.x, -114, cb.z, W, H, yaw, pitch); if (!p) return;
        const sw = cb.w * p.sc, sh = cb.h * p.sc, rh = sh * 0.72;
        c.save(); c.globalAlpha = p.fog;
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let r = 0; r < 5; r++) {
          const rw = sw * (0.55 - r * 0.08), ry = p.sy + 4 + r * (5.5 * p.sc);
          c.fillStyle = `rgba(255, 214, 128, ${(0.24 - r * 0.04).toFixed(2)})`;
          c.fillRect(p.sx - rw * 0.5 + Math.sin(t * 2.8 + r + idx) * 3, ry, rw, Math.max(1.5, 2.4 * p.sc));
        }
        c.restore();
        c.strokeStyle = '#3b281e'; c.lineWidth = Math.max(1.2, 2.2 * p.sc);
        for (const ox of [-0.42, -0.14, 0.14, 0.42]) { c.beginPath(); c.moveTo(p.sx + sw * ox, p.sy); c.lineTo(p.sx + sw * ox, p.sy + sh * 0.22); c.stroke(); }
        c.fillStyle = '#dceefb'; c.fillRect(p.sx - sw * 0.62, p.sy - sh * 0.08, sw * 1.24, sh * 0.12);
        c.fillStyle = cb.wall; c.fillRect(p.sx - sw * 0.52, p.sy - sh, sw * 1.04, sh);
        c.strokeStyle = '#f2f7fc'; c.lineWidth = Math.max(0.8, 1.3 * p.sc); c.strokeRect(p.sx - sw * 0.52, p.sy - sh, sw * 1.04, sh);
        c.fillStyle = '#1f2e42'; c.beginPath(); c.moveTo(p.sx - sw * 0.62, p.sy - sh + 2); c.lineTo(p.sx, p.sy - sh - rh); c.lineTo(p.sx + sw * 0.62, p.sy - sh + 2); c.closePath(); c.fill();
        c.fillStyle = cb.roof; c.beginPath(); c.moveTo(p.sx - sw * 0.64, p.sy - sh + 2); c.quadraticCurveTo(p.sx - sw * 0.25, p.sy - sh - rh * 0.65, p.sx, p.sy - sh - rh - 3 * p.sc); c.quadraticCurveTo(p.sx + sw * 0.25, p.sy - sh - rh * 0.65, p.sx + sw * 0.64, p.sy - sh + 2); c.lineTo(p.sx + sw * 0.50, p.sy - sh + 4 * p.sc); c.lineTo(p.sx, p.sy - sh - rh + 5 * p.sc); c.lineTo(p.sx - sw * 0.50, p.sy - sh + 4 * p.sc); c.closePath(); c.fill();
        const winW = sw * 0.20, winH = sh * 0.36;
        for (let w = 0; w < cb.wins; w++) {
          const wx = p.sx - sw * 0.38 + (cb.wins === 2 ? w * sw * 0.52 : w * sw * 0.28), wy = p.sy - sh * 0.66;
          c.fillStyle = '#ffe59c'; c.fillRect(wx, wy, winW, winH);
          c.strokeStyle = 'rgba(110, 66, 26, 0.72)'; c.lineWidth = Math.max(0.6, 1 * p.sc); c.strokeRect(wx, wy, winW, winH);
          c.beginPath(); c.moveTo(wx + winW * 0.5, wy); c.lineTo(wx + winW * 0.5, wy + winH); c.moveTo(wx, wy + winH * 0.5); c.lineTo(wx + winW, wy + winH * 0.5); c.stroke();
        }
        c.fillStyle = '#ffe08a'; c.fillRect(p.sx - sw * 0.08, p.sy - sh - rh * 0.45, sw * 0.16, rh * 0.28);
        c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(this.sprites.glows.warm, p.sx - sw * 0.9, p.sy - sh * 1.1, sw * 1.8, sw * 1.5); c.restore(); c.restore();
      });

      c.save(); c.globalCompositeOperation = 'lighter';
      this.norwayDiamondSnow.forEach(ds => {
        const p = this._proj(ds.x + Math.sin(t * 1.4 + ds.phase) * 16, ds.y, ds.z, W, H, yaw, pitch); if (!p) return;
        const r = ds.size * p.sc * 0.9; c.globalAlpha = p.fog * (0.45 + 0.55 * Math.sin(t * 4 + ds.phase));
        c.drawImage(this.sprites.glows.ice, p.sx - r * 2, p.sy - r * 2, r * 4, r * 4);
      });
      c.restore();

      this.skyLanterns.forEach(sl => {
        const p = this._proj(sl.x + Math.sin(t + sl.phase) * 14, sl.y, sl.z, W, H, yaw, pitch); if (!p) return;
        const r = sl.size * p.sc; c.save(); c.globalAlpha = p.fog * 0.92;
        c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(this.sprites.glows.warm, p.sx - r * 2.2, p.sy - r * 2.2, r * 4.4, r * 4.4); c.restore();
        c.fillStyle = '#ffe5a6'; c.beginPath(); c.roundRect(p.sx - r * 0.45, p.sy - r * 0.65, r * 0.9, r * 1.25, r * 0.3); c.fill(); c.restore();
      });
    }

    /* ---------------- ZONE 1: STARLIT OCEAN + 34 GLOWING FLOATING LOTUS LANTERNS + LIGHTHOUSE ---------------- */
    _drawZone1Arctic(c, W, H, t, yaw, pitch) {
      const rows = 16, cols = 14, grid = [];
      for (let r = 0; r < rows; r++) {
        const row = [], wz = 1140 + r * 76;
        for (let col = 0; col < cols; col++) {
          const wx = -520 + col * 80, wy = -114 + Math.sin(wx * 0.018 + t * 2.2) * 11 + Math.cos(wz * 0.022 - t * 1.8) * 10;
          row.push({ p: this._proj(wx, wy, wz, W, H, yaw, pitch), h: wy });
        }
        grid.push(row);
      }
      for (let r = rows - 2; r >= 0; r--) {
        for (let col = 0; col < cols - 1; col++) {
          const a = grid[r][col], b = grid[r][col + 1], d = grid[r + 1][col], e = grid[r + 1][col + 1];
          if (!a.p || !b.p || !d.p || !e.p) continue;
          const crest = Math.max(0, Math.min(1, (a.h + 125) / 26)), fog = a.p.fog;
          c.fillStyle = `rgba(${Math.round(10 + crest * 34)},${Math.round(36 + crest * 76)},${Math.round(80 + crest * 88)},${(fog * 0.68).toFixed(3)})`;
          c.strokeStyle = `rgba(156, 232, 255, ${(fog * (0.14 + crest * 0.32)).toFixed(3)})`;
          c.lineWidth = 0.85; c.beginPath(); c.moveTo(a.p.sx, a.p.sy); c.lineTo(b.p.sx, b.p.sy); c.lineTo(e.p.sx, e.p.sy); c.lineTo(d.p.sx, d.p.sy); c.closePath(); c.fill(); c.stroke();
        }
      }

      [...this.lotusLanterns].sort((a, b) => b.z - a.z).forEach((lt, idx) => {
        const waveY = -108 + Math.sin(lt.x * 0.018 + t * 2.2) * 10 + Math.cos(lt.z * 0.022 - t * 1.8) * 9;
        const p = this._proj(lt.x + Math.sin(t * 0.7 + lt.phase) * 8, waveY, lt.z, W, H, yaw, pitch); if (!p) return;
        const szW = lt.size * p.sc * 1.55, szH = szW * 0.75, pulse = 0.82 + 0.18 * Math.sin(t * 2.8 + lt.phase);
        c.save(); c.globalAlpha = p.fog * 0.96;
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let r = 0; r < 4; r++) {
          const rw = szW * (0.62 - r * 0.12), ry = p.sy + szH * 0.16 + r * (szH * 0.16);
          c.fillStyle = lt.variant === 0 ? `rgba(255, 198, 214, ${(0.28 - r * 0.055) * pulse})` : `rgba(255, 224, 146, ${(0.30 - r * 0.06) * pulse})`;
          c.beginPath(); c.ellipse(p.sx + Math.sin(t * 3 + r + idx) * 2.5, ry, rw * 0.5, Math.max(1.2, szH * 0.055), 0, 0, Math.PI * 2); c.fill();
        }
        const glowR = szW * (0.85 + 0.25 * this.worldBoost); c.globalAlpha = p.fog * 0.55 * pulse;
        c.drawImage(this.sprites.glows[lt.variant === 2 ? 'ice' : 'warm'], p.sx - glowR, p.sy - glowR * 0.9, glowR * 2, glowR * 1.8); c.restore();
        if (this.sprites && this.sprites.lotusLanterns.length) {
          c.translate(p.sx, p.sy); c.rotate(Math.sin(t * 1.6 + lt.phase) * 0.08);
          c.drawImage(this.sprites.lotusLanterns[lt.variant], -szW * 0.5, -szH * 0.65, szW, szH);
        }
        c.restore();
      });

      [...this.icebergs].sort((a, b) => b.z - a.z).forEach(ib => {
        const yB = -115, tip = this._proj(ib.x, yB + ib.h, ib.z, W, H, yaw, pitch);
        const lPt = this._proj(ib.x - ib.w, yB, ib.z - 25, W, H, yaw, pitch), mPt = this._proj(ib.x + ib.w * 0.12, yB - 6, ib.z - 45, W, H, yaw, pitch), rPt = this._proj(ib.x + ib.w, yB, ib.z - 15, W, H, yaw, pitch);
        if (!tip || !lPt || !mPt || !rPt) return;
        c.save(); c.globalAlpha = tip.fog * 0.92;
        const g1 = c.createLinearGradient(tip.sx, tip.sy, lPt.sx, lPt.sy); g1.addColorStop(0, '#f2fcff'); g1.addColorStop(0.55, '#6ecbf2'); g1.addColorStop(1, '#15598a');
        c.fillStyle = g1; c.beginPath(); c.moveTo(tip.sx, tip.sy); c.lineTo(lPt.sx, lPt.sy); c.lineTo(mPt.sx, mPt.sy); c.closePath(); c.fill();
        const g2 = c.createLinearGradient(tip.sx, tip.sy, rPt.sx, rPt.sy); g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.5, '#9ce4ff'); g2.addColorStop(1, '#1d75a8');
        c.fillStyle = g2; c.beginPath(); c.moveTo(tip.sx, tip.sy); c.lineTo(mPt.sx, mPt.sy); c.lineTo(rPt.sx, rPt.sy); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(235, 252, 255, 0.72)'; c.lineWidth = 1.2; c.stroke(); c.restore();
      });

      const lx = 135, lz = 1980, lbY = -112, lh = 225, baseP = this._proj(lx, lbY, lz, W, H, yaw, pitch), topP = this._proj(lx, lbY + lh, lz, W, H, yaw, pitch);
      if (baseP && topP) {
        c.save(); c.globalAlpha = baseP.fog;
        for (let b = 0; b < 5; b++) {
          const p0 = this._proj(lx, lbY + (b / 5) * lh, lz, W, H, yaw, pitch), p1 = this._proj(lx, lbY + ((b + 1) / 5) * lh, lz, W, H, yaw, pitch);
          if (!p0 || !p1) continue;
          const w0 = (26 - (b / 5) * 9) * p0.sc, w1 = (26 - ((b + 1) / 5) * 9) * p1.sc;
          c.fillStyle = b % 2 === 0 ? '#c92a3b' : '#f0f7ff';
          c.beginPath(); c.moveTo(p0.sx - w0, p0.sy); c.lineTo(p0.sx + w0, p0.sy); c.lineTo(p1.sx + w1, p1.sy); c.lineTo(p1.sx - w1, p1.sy); c.closePath(); c.fill();
        }
        const lr = 18 * topP.sc;
        c.save(); c.globalCompositeOperation = 'lighter'; c.translate(topP.sx, topP.sy - lr * 0.5);
        const sweep = Math.sin(t * 0.8) * 0.55, bLen = (360 + this.worldBoost * 180) * topP.sc;
        for (const ang of [sweep, sweep + Math.PI]) {
          c.save(); c.rotate(ang);
          const bg = c.createLinearGradient(0, 0, bLen, 0); bg.addColorStop(0, 'rgba(255, 246, 200, 0.78)'); bg.addColorStop(0.45, 'rgba(255, 214, 126, 0.25)'); bg.addColorStop(1, 'rgba(255, 200, 100, 0)');
          c.fillStyle = bg; c.beginPath(); c.moveTo(0, -lr * 0.35); c.lineTo(bLen, -lr * 4.5); c.lineTo(bLen, lr * 4.5); c.lineTo(0, lr * 0.35); c.closePath(); c.fill(); c.restore();
        }
        c.drawImage(this.sprites.glows.gold, -lr * 2.8, -lr * 2.8, lr * 5.6, lr * 5.6); c.restore(); c.restore();
      }
    }

    /* =========================================================================
     * ZONE 2: PARIS HILLSIDE OVERLOOK + 3D EIFFEL TOWER + ILLUMINATED SLOGAN
     *         + CONTINUOUS STARRY-SKY FIREWORKS ANIMATION (ZERO FLOWERS!)
     * ========================================================================= */
    _drawZone2ParisHillside(c, W, H, t, yaw, pitch) {
      const tz = this.eiffelZ, baseY = -135, totalH = 445;

      // 1. CONTINUOUS STARRY-SKY FIREWORKS SYMPHONY ERUPTING ALL OVER THE PARIS SKY!
      this._drawParisFireworks(c, W, H, t);

      // 2. Glittering Distant Paris City Lights & Seine Shimmer Below the Hillside
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.parisCityLights.length; i++) {
        const cl = this.parisCityLights[i], p = this._proj(cl.x, cl.y, cl.z, W, H, yaw, pitch);
        if (!p) continue;
        const tw = 0.55 + 0.45 * Math.sin(t * 2.4 + cl.phase), r = cl.size * p.sc * 1.4;
        c.globalAlpha = p.fog * tw * 0.72;
        c.drawImage(this.sprites.glows[cl.tint], p.sx - r, p.sy - r, r * 2, r * 2);
      }
      c.restore();

      // 3. 3D Architectural Eiffel Tower Rising Ahead Across the Valley!
      const segs = 22;
      const draw3DSeg = (x1, y1, z1, x2, y2, z2, col, lw) => {
        const p1 = this._proj(x1, y1, z1, W, H, yaw, pitch), p2 = this._proj(x2, y2, z2, W, H, yaw, pitch);
        if (!p1 || !p2) return;
        c.strokeStyle = col; c.lineWidth = Math.max(0.8, lw * ((p1.sc + p2.sc) * 0.5));
        c.beginPath(); c.moveTo(p1.sx, p1.sy); c.lineTo(p2.sx, p2.sy); c.stroke();
      };
      c.save();
      for (let i = 0; i < segs; i++) {
        const u0 = i / segs, u1 = (i + 1) / segs, y0 = baseY + u0 * totalH, y1 = baseY + u1 * totalH;
        const w0 = this._eiffelHalfW(u0), w1 = this._eiffelHalfW(u1);
        const c0 = [[-w0, -w0], [w0, -w0], [w0, w0], [-w0, w0]], c1 = [[-w1, -w1], [w1, -w1], [w1, w1], [-w1, w1]];
        const alpha = 0.78 + u0 * 0.22, legCol = `rgba(255, 214, 128, ${alpha.toFixed(2)})`, latCol = `rgba(255, 224, 160, ${(alpha * 0.56).toFixed(2)})`;
        for (let f = 0; f < 4; f++) {
          const nf = (f + 1) % 4;
          draw3DSeg(c0[f][0], y0, tz + c0[f][1], c1[f][0], y1, tz + c1[f][1], legCol, 3.6);
          if (u0 >= 0.20) {
            draw3DSeg(c0[f][0], y0, tz + c0[f][1], c0[nf][0], y0, tz + c0[nf][1], latCol, 1.8);
            draw3DSeg(c0[f][0], y0, tz + c0[f][1], c1[nf][0], y1, tz + c1[nf][1], latCol, 1.3);
            draw3DSeg(c0[nf][0], y0, tz + c0[nf][1], c1[f][0], y1, tz + c1[f][1], latCol, 1.3);
          }
        }
      }
      [0.24, 0.48, 0.88].forEach(u => {
        const y = baseY + u * totalH, w = this._eiffelHalfW(u) * 1.12;
        const pts = [this._proj(-w, y, tz - w, W, H, yaw, pitch), this._proj(w, y, tz - w, W, H, yaw, pitch), this._proj(w, y, tz + w, W, H, yaw, pitch), this._proj(-w, y, tz + w, W, H, yaw, pitch)];
        if (pts.every(Boolean)) {
          c.fillStyle = 'rgba(255, 212, 128, 0.36)'; c.strokeStyle = '#fff0be'; c.lineWidth = 2.0;
          c.beginPath(); pts.forEach((p, idx) => idx === 0 ? c.moveTo(p.sx, p.sy) : c.lineTo(p.sx, p.sy)); c.closePath(); c.fill(); c.stroke();
        }
      });
      for (const zOff of [-this._eiffelHalfW(0.04), this._eiffelHalfW(0.04)]) {
        const archPts = [];
        for (let k = 0; k <= 14; k++) { const a = (k / 14) * Math.PI, p = this._proj(-Math.cos(a) * 102, baseY + Math.sin(a) * 92, tz + zOff, W, H, yaw, pitch); if (p) archPts.push(p); }
        if (archPts.length > 2) { c.strokeStyle = '#ffe394'; c.lineWidth = Math.max(2, 3.2 * archPts[0].sc); c.beginPath(); archPts.forEach((p, idx) => idx === 0 ? c.moveTo(p.sx, p.sy) : c.lineTo(p.sx, p.sy)); c.stroke(); }
      }
      const topBase = this._proj(0, baseY + totalH, tz, W, H, yaw, pitch), topTip = this._proj(0, baseY + totalH + 55, tz, W, H, yaw, pitch);
      if (topBase && topTip) {
        c.strokeStyle = '#fff8dc'; c.lineWidth = Math.max(1.5, 2.5 * topTip.sc); c.beginPath(); c.moveTo(topBase.sx, topBase.sy); c.lineTo(topTip.sx, topTip.sy); c.stroke();
        c.save(); c.globalCompositeOperation = 'lighter'; c.translate(topBase.sx, topBase.sy); const beamLen = 350 * topBase.sc;
        for (const a of [t * 0.7, t * 0.7 + Math.PI]) {
          c.save(); c.rotate(Math.sin(a) * 0.45);
          const bg = c.createLinearGradient(0, 0, beamLen, 0); bg.addColorStop(0, 'rgba(255, 226, 172, 0.56)'); bg.addColorStop(1, 'rgba(140, 180, 255, 0)');
          c.fillStyle = bg; c.beginPath(); c.moveTo(0, -3); c.lineTo(beamLen, -36); c.lineTo(beamLen, 36); c.lineTo(0, 3); c.closePath(); c.fill(); c.restore();
        }
        c.restore();
      }
      // Eiffel Champagne Diamond Sparkle Lights
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.eiffelLights.length; i++) {
        const l = this.eiffelLights[i], p = this._proj(l.x, l.y, l.z, W, H, yaw, pitch); if (!p) continue;
        const flash = Math.pow(Math.max(0, Math.sin(t * l.speed + l.phase)), this.worldBoost > 0.1 ? 3 : 6);
        const glow = 0.25 + flash * (0.75 + this.worldBoost * 0.8), r = (9 + glow * 14) * p.sc * 0.5;
        c.globalAlpha = Math.min(1, glow * p.fog); c.drawImage(this.sprites.glows[i % 5 === 0 ? 'ice' : 'gold'], p.sx - r, p.sy - r, r * 2, r * 2);
      }
      c.restore();

      // 4. ILLUMINATED LED SLOGAN BANNER ON THE EIFFEL TOWER 1ST PLATFORM!
      const sloganP = this._proj(0, baseY + totalH * 0.255, tz - this._eiffelHalfW(0.25) - 6, W, H, yaw, pitch);
      if (sloganP && sloganP.z < 920) {
        const sloganText = this.profile ? this.profile.eiffelSlogan : 'MERRY CHRISTMAS · 2026';
        c.save();
        c.globalAlpha = Math.min(1, sloganP.fog * 1.15);
        const fs = Math.max(11, Math.min(18, 12.5 * sloganP.sc));
        c.font = `600 ${fs}px -apple-system, "PingFang SC", sans-serif`;
        const tw = c.measureText(sloganText).width + 32;
        const bh = fs * 2.1;
        // Frosted champagne-gold architectural banner panel mounted on tower girder
        c.fillStyle = 'rgba(18, 16, 30, 0.80)';
        c.strokeStyle = 'rgba(255, 224, 150, 0.86)';
        c.lineWidth = 1.5;
        c.shadowColor = 'rgba(255, 212, 118, 0.65)'; c.shadowBlur = 16;
        c.beginPath(); c.roundRect(sloganP.sx - tw * 0.5, sloganP.sy - bh * 0.5, tw, bh, bh * 0.45); c.fill(); c.stroke();
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff5d6';
        c.fillText(sloganText, sloganP.sx, sloganP.sy + 0.5);
        c.restore();
      }
      c.restore();

      // 5. NEAREST FOREGROUND: SCENIC PARISIAN HILLSIDE OVERLOOK LOOKING OUT AT THE EIFFEL TOWER!
      //    (Fades smoothly out as the camera flies past the tower into Layer 04!)
      const hillVis = Math.max(0, Math.min(1, 1 - Math.max(0, this.camZ - 2660) / 380)) * Math.max(0, Math.min(1, (this.camZ - 1900) / 350));
      if (hillVis > 0.02) {
        this._drawParisHillsideOverlook(c, W, H, t, hillVis, yaw);
      }
    }

    _drawParisFireworks(c, W, H, t) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.parisFlashes.length; i++) {
        const fl = this.parisFlashes[i], fx = fl.nx * W, fy = fl.ny * H, fr = Math.min(W, H) * 0.24;
        const g = c.createRadialGradient(fx, fy, 4, fx, fy, fr);
        g.addColorStop(0, `rgba(255,248,224,${(fl.life * 0.26).toFixed(3)})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g; c.beginPath(); c.arc(fx, fy, fr, 0, Math.PI * 2); c.fill();
      }
      for (let i = 0; i < this.parisRockets.length; i++) {
        const rk = this.parisRockets[i];
        for (let j = 1; j < rk.trail.length; j++) {
          const p0 = rk.trail[j - 1], p1 = rk.trail[j], u = j / rk.trail.length;
          c.strokeStyle = `rgba(255,232,174,${(u * 0.85).toFixed(2)})`; c.lineWidth = 0.9 + u * 1.8;
          c.beginPath(); c.moveTo(p0.x * W, p0.y * H); c.lineTo(p1.x * W, p1.y * H); c.stroke();
        }
        c.drawImage(this.sprites.glows.gold, rk.cx * W - 9, rk.cy * H - 9, 18, 18);
      }
      for (let i = 0; i < this.parisSparks.length; i++) {
        const sp = this.parisSparks[i]; if (sp.life <= 0) continue;
        const tw = sp.strobe ? (0.35 + 0.65 * Math.abs(Math.sin(t * 22 + sp.phase))) : 1;
        const a = Math.min(1, sp.life) * tw;
        c.globalAlpha = a * 0.85; c.strokeStyle = sp.col; c.lineWidth = sp.size; c.lineCap = 'round';
        c.beginPath(); c.moveTo(sp.px * W, sp.py * H); c.lineTo(sp.x * W, sp.y * H); c.stroke();
        c.globalAlpha = a; c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(sp.x * W, sp.y * H, sp.size * 0.52, 0, Math.PI * 2); c.fill();
        if (sp.strobe && i % 3 === 0) {
          const r = sp.size * 3.4; c.globalAlpha = a * 0.45;
          c.drawImage(this.sprites.glows.gold, sp.x * W - r, sp.y * H - r, r * 2, r * 2);
        }
      }
      c.restore();
    }

    _drawParisHillsideOverlook(c, W, H, t, alpha, yaw) {
      const shiftX = -yaw * W * 0.22;
      const hillBaseY = H * 0.78;
      c.save(); c.globalAlpha = alpha;

      // Sweeping foreground dark snow-dusted hillside ridge (rising higher on left & right framing the Eiffel view!)
      const hg = c.createLinearGradient(0, hillBaseY - H * 0.14, 0, H);
      hg.addColorStop(0, '#172336');
      hg.addColorStop(0.32, '#0e1726');
      hg.addColorStop(1, '#050912');
      c.fillStyle = hg;
      c.beginPath();
      c.moveTo(-40, H + 10);
      c.lineTo(-40, hillBaseY - H * 0.10);
      c.bezierCurveTo(W * 0.22 + shiftX, hillBaseY - H * 0.14, W * 0.36 + shiftX, hillBaseY - H * 0.01, W * 0.50 + shiftX, hillBaseY + H * 0.01);
      c.bezierCurveTo(W * 0.66 + shiftX, hillBaseY + H * 0.02, W * 0.80 + shiftX, hillBaseY - H * 0.12, W + 40, hillBaseY - H * 0.08);
      c.lineTo(W + 40, H + 10);
      c.closePath(); c.fill();

      // Moonlight silver frost highlight tracing the crest of the hillside!
      c.strokeStyle = 'rgba(195, 220, 248, 0.34)'; c.lineWidth = 2.0;
      c.beginPath();
      c.moveTo(-40, hillBaseY - H * 0.10);
      c.bezierCurveTo(W * 0.22 + shiftX, hillBaseY - H * 0.14, W * 0.36 + shiftX, hillBaseY - H * 0.01, W * 0.50 + shiftX, hillBaseY + H * 0.01);
      c.bezierCurveTo(W * 0.66 + shiftX, hillBaseY + H * 0.02, W * 0.80 + shiftX, hillBaseY - H * 0.12, W + 40, hillBaseY - H * 0.08);
      c.stroke();

      // Silhouetted hillside winter pines framing the left & right overlook edges
      [[0.05, 0.17, 130], [0.13, 0.13, 98], [0.87, 0.12, 102], [0.95, 0.16, 134]].forEach(([nx, yUp, ph]) => {
        const px = nx * W + shiftX * 1.1, py = hillBaseY - H * yUp + ph * 0.42;
        c.drawImage(this.sprites.bgPineSprite, px - ph * 0.34, py - ph, ph * 0.68, ph);
      });

      // Vintage Parisian Wrought-Iron Overlook Balustrade & Warm Glowing Hilltop Streetlamps!
      const railY = hillBaseY + H * 0.015;
      c.strokeStyle = 'rgba(28, 36, 52, 0.92)'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(W * 0.18 + shiftX, railY - 14); c.quadraticCurveTo(W * 0.50 + shiftX, railY + 2, W * 0.82 + shiftX, railY - 12); c.stroke();
      for (let i = 0; i <= 16; i++) {
        const u = i / 16, rx = W * (0.18 + u * 0.64) + shiftX;
        const ry = railY - 14 + Math.sin(u * Math.PI) * 14;
        c.lineWidth = 1.6; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx, ry + 32); c.stroke();
      }
      // Two warm vintage Parisian hilltop lamps flanking the viewpoint
      [0.21, 0.79].forEach(nx => {
        const lx = nx * W + shiftX, ly = railY - 14;
        c.strokeStyle = '#192232'; c.lineWidth = 3.2;
        c.beginPath(); c.moveTo(lx, ly + 28); c.lineTo(lx, ly - 58); c.stroke();
        c.save(); c.globalCompositeOperation = 'lighter';
        c.drawImage(this.sprites.glows.gold, lx - 38, ly - 98, 76, 76); c.restore();
        c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(lx, ly - 62, 6, 0, Math.PI * 2); c.fill();
      });

      c.restore();
    }

    /* =========================================================================
     * ZONE 3: 6 INDEPENDENT, MUSEUM-GRADE INDIVIDUAL BOTANICAL FLOWERS!
     * Each flower stands as an independent clickable 3D specimen rendered via
     * high-DPI procedural vector botanical artistry (ZERO cheap neon bitmaps!)
     * ========================================================================= */
    _drawZone3IndividualFlowers(c, W, H, t, yaw, pitch) {
      // 1. Serene Moonlit Botanical Sanctuary Terrace Ground
      const rows = 12, cols = 12, grid = [];
      for (let r = 0; r < rows; r++) {
        const row = [], wz = 3560 + r * 84;
        for (let col = 0; col < cols; col++) {
          const wx = -540 + col * 98;
          const wy = -126 + Math.sin(wx * 0.007) * 9 + Math.cos((wz - 3560) * 0.008) * 8;
          row.push(this._proj(wx, wy, wz, W, H, yaw, pitch));
        }
        grid.push(row);
      }
      for (let r = rows - 2; r >= 0; r--) {
        for (let col = 0; col < cols - 1; col++) {
          const a = grid[r][col], b = grid[r][col + 1], d = grid[r + 1][col], e = grid[r + 1][col + 1];
          if (!a || !b || !d || !e) continue;
          c.fillStyle = `rgba(14, 28, 26, ${(a.fog * 0.88).toFixed(3)})`;
          c.strokeStyle = `rgba(195, 224, 212, ${(a.fog * 0.05).toFixed(3)})`;
          c.lineWidth = 0.7;
          c.beginPath(); c.moveTo(a.sx, a.sy); c.lineTo(b.sx, b.sy); c.lineTo(e.sx, e.sy); c.lineTo(d.sx, d.sy); c.closePath(); c.fill(); c.stroke();
        }
      }

      // 2. Soft Natural Botanical Grass Blades Framing the 6 Individual Flowers
      c.save();
      for (let i = 0; i < this.gardenGrass.length; i++) {
        const gr = this.gardenGrass[i];
        const pB = this._proj(gr.x, -124, gr.z, W, H, yaw, pitch);
        const pT = this._proj(gr.x + gr.lean + Math.sin(t * 1.4 + gr.phase) * 6, -124 + gr.h, gr.z, W, H, yaw, pitch);
        if (!pB || !pT) continue;
        c.strokeStyle = `rgba(42, 82, 62, ${(pT.fog * 0.58).toFixed(2)})`;
        c.lineWidth = Math.max(1, 2.0 * pT.sc); c.lineCap = 'round';
        c.beginPath(); c.moveTo(pB.sx, pB.sy); c.quadraticCurveTo(pB.sx, (pB.sy + pT.sy) * 0.5, pT.sx, pT.sy); c.stroke();
      }
      c.restore();

      // 3. Soft Moonlit Fireflies Drifting Gently
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.flowerFireflies.length; i++) {
        const ff = this.flowerFireflies[i];
        const p = this._proj(ff.x + Math.sin(t * ff.speed + ff.phase) * 24, ff.y + Math.cos(t * 1.0 + ff.phase) * 14, ff.z, W, H, yaw, pitch);
        if (!p) continue;
        const tw = 0.3 + 0.7 * Math.sin(t * 2.4 + ff.phase), r = ff.size * p.sc * 2.0;
        c.globalAlpha = p.fog * tw * 0.65;
        c.drawImage(this.sprites.glows.gold, p.sx - r, p.sy - r, r * 2, r * 2);
      }
      c.restore();

      // 4. THE 6 INDEPENDENT BOTANICAL INDIVIDUAL FLOWERS (Sorted Back-to-Front, Vector-Rendered at Full DPI!)
      const sortedFlowers = [...this.flowerStates].sort((a, b) => b.z - a.z);
      for (let i = 0; i < sortedFlowers.length; i++) {
        const fl = sortedFlowers[i];
        const isFocused = (this.focusedFlowerId === fl.id);
        const isOtherDimmed = (this.focusedFlowerId !== null && !isFocused);

        const sway = Math.sin(t * 1.35 + fl.species * 1.4) * (isFocused ? 4.5 : 8.5);
        const baseP = this._proj(fl.x, -124, fl.z, W, H, yaw, pitch);
        const headP = this._proj(fl.x + sway, -124 + fl.stemH, fl.z, W, H, yaw, pitch);
        if (!baseP || !headP) { fl.lastScreen = null; continue; }

        const R = fl.r * headP.sc * (isFocused ? 1.18 : 1.0);
        fl.lastScreen = { sx: headP.sx, sy: headP.sy, z: headP.z, hitR: Math.max(36, R * 1.25) };

        c.save();
        c.globalAlpha = headP.fog * (isOtherDimmed ? 0.28 : 0.98);

        // Soft moonlit ground spotlight pool beneath each individual specimen!
        const poolR = Math.max(24, R * 1.35);
        const pg = c.createRadialGradient(baseP.sx, baseP.sy, 2, baseP.sx, baseP.sy, poolR);
        pg.addColorStop(0, fl.accent + (isFocused ? '44' : '24')); pg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = pg; c.beginPath(); c.ellipse(baseP.sx, baseP.sy, poolR, poolR * 0.28, 0, 0, Math.PI * 2); c.fill();

        // Natural Botanical Stem & Species-Authentic Foliage Leaves
        c.strokeStyle = fl.species === 4 ? '#4d3330' : '#2a5e44';
        c.lineWidth = Math.max(2.2, 4.8 * headP.sc); c.lineCap = 'round';
        c.beginPath();
        c.moveTo(baseP.sx, baseP.sy);
        c.quadraticCurveTo(baseP.sx - sway * 0.35 * headP.sc, (baseP.sy + headP.sy) * 0.5, headP.sx, headP.sy + R * 0.28);
        c.stroke();

        // Graceful botanical foliage leaves on stem (skip for sakura which has its own branch)
        if (fl.species !== 4) {
          const lmx = (baseP.sx + headP.sx) * 0.5, lmy = (baseP.sy + headP.sy) * 0.56, ls = 19 * headP.sc;
          c.fillStyle = fl.species === 0 ? '#3a6256' : '#285c42';
          c.beginPath();
          c.ellipse(lmx - ls * 0.85, lmy, ls * 1.25, ls * 0.34, -0.58, 0, Math.PI * 2);
          c.ellipse(lmx + ls * 0.85, lmy + ls * 0.35, ls * 1.18, ls * 0.32, 0.58, 0, Math.PI * 2);
          c.fill();
        }

        // Subtle Backlit Studio Rim Glow Behind Focused or Hovered Flower
        const isHover = (this.hoveredFlowerId === fl.id);
        if (isFocused || isHover || fl.glow > 0.05) {
          c.save(); c.globalCompositeOperation = 'lighter';
          const haloR = R * (isFocused ? 2.15 : 1.75);
          const hg = c.createRadialGradient(headP.sx, headP.sy, R * 0.2, headP.sx, headP.sy, haloR);
          hg.addColorStop(0, fl.accent + (isFocused ? '52' : '32')); hg.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = hg; c.beginPath(); c.arc(headP.sx, headP.sy, haloR, 0, Math.PI * 2); c.fill();
          c.restore();
        }

        // RENDER EACH INDIVIDUAL ATTACHED PETAL OF THIS FLOWER IN VECTOR 2K PRECISION!
        const rScale = fl.regrowScale || 1;
        this.sprites.drawFlowerBaseAnatomy(c, fl.species, headP.sx, headP.sy, R, fl.bloom, t, 1);
        for (let k = 0; k < fl.petals.length; k++) {
          const p = fl.petals[k];
          const pos = this.sprites.computeAttachedPetalTransform(fl.species, p, headP.sx, headP.sy, R * rScale, fl.bloom, t);
          p.lastX = pos.x; p.lastY = pos.y; p.lastW = pos.w; p.lastH = pos.h; p.lastRot = pos.rot;
          if (p.state === 'attached') {
            this.sprites.drawSculptedPetal(c, pos.x, pos.y, pos.w, pos.h, pos.rot, p, pos.scaleX, pos.curl, p.dew && R > 42, 0);
          }
        }
        // Stamens & pistil remain authentically visible as petals peel away!
        this.sprites.drawFlowerTopStamens(c, fl.species, headP.sx, headP.sy, R, fl.bloom, 1);

        // Minimalist Apple Glass Botanical Specimen Label (clean, subtle, never overlapping!)
        if (!isOtherDimmed) {
          c.save(); c.textAlign = 'center';
          const lblY = isFocused
            ? Math.min(H - 196, headP.sy + Math.min(R * 1.38, H * 0.29))
            : Math.min(H - 192, headP.sy + R * 1.25 + 14);
          const lblText = isFocused
            ? (fl.phase === 'scattering' ? `✦ 「${fl.name}」独立花瓣正在散落并逐一炸开 ✦` : `✦ 「${fl.name}」高清特写 · 点击花朵让每片花瓣分离散落并炸开 ✦`)
            : fl.name;
          const fs = isFocused ? Math.min(13.5, Math.max(11.5, W * 0.011)) : Math.min(12, Math.max(10.5, W * 0.010));
          c.font = `500 ${fs}px -apple-system, "PingFang SC", sans-serif`;
          const tw = c.measureText(lblText).width + (isFocused ? 28 : 18);
          c.fillStyle = isFocused ? 'rgba(18, 22, 34, 0.82)' : 'rgba(16, 22, 32, 0.66)';
          c.strokeStyle = isHover || isFocused ? 'rgba(255, 255, 255, 0.48)' : 'rgba(255, 255, 255, 0.22)';
          c.lineWidth = 1;
          c.beginPath(); c.roundRect(headP.sx - tw * 0.5, lblY - 12, tw, 24, 12); c.fill(); c.stroke();
          c.fillStyle = '#ffffff';
          c.fillText(lblText, headP.sx, lblY + 4);
          c.restore();
        }
        c.restore();
      }
    }

    // Draw Detached Individual Sculpted Petals Irregularly Scattered Across Screen + Per-Petal Explosion Bursts!
    _drawDetachedPetalsAndExplosions(c, t) {
      // 1. All currently drifting / floating / charging individual sculpted petals (vector-rendered at full 2K sharpness!)
      for (let i = 0; i < this.flowerStates.length; i++) {
        const fl = this.flowerStates[i];
        for (let k = 0; k < fl.petals.length; k++) {
          const p = fl.petals[k];
          if (p.state === 'drifting' || p.state === 'floating' || p.state === 'charging') {
            const flipScaleX = 0.34 + 0.66 * Math.abs(Math.cos(p.flip));
            const pulseSize = p.state === 'charging' ? (1 + p.chargeGlow * 0.22) : 1;
            this.sprites.drawSculptedPetal(c, p.sx, p.sy, p.curW * pulseSize, p.curH * pulseSize, p.curRot, p, flipScaleX, p.curl, p.dew, p.chargeGlow);
          }
        }
      }

      // 2. Luminous shock-rings expanding right where each individual petal explodes!
      if (this.petalShockRings.length) {
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < this.petalShockRings.length; i++) {
          const sr = this.petalShockRings[i];
          c.strokeStyle = sr.col; c.globalAlpha = Math.max(0, sr.life) * 0.85; c.lineWidth = 2.4 * sr.life;
          c.beginPath(); c.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2); c.stroke();
        }
        c.restore();
      }

      // 3. Shimmering micro-petal shards & glowing iridescent botanical stardust from each exploded petal!
      if (this.petalBurstSparks.length) {
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < this.petalBurstSparks.length; i++) {
          const sp = this.petalBurstSparks[i]; if (sp.life <= 0) continue;
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 20 + sp.phase));
          c.globalAlpha = Math.min(1, sp.life) * tw;
          if (sp.isShard) {
            c.save(); c.translate(sp.x, sp.y); c.rotate(sp.rot);
            c.fillStyle = sp.color;
            c.beginPath(); c.ellipse(0, 0, sp.size, sp.size * 0.52, 0, 0, Math.PI * 2); c.fill();
            c.restore();
          } else {
            c.fillStyle = sp.color; c.beginPath(); c.arc(sp.x, sp.y, sp.size * 0.55, 0, Math.PI * 2); c.fill();
            const gr = sp.size * 2.6;
            c.drawImage(this.sprites.glows.gold, sp.x - gr, sp.y - gr, gr * 2, gr * 2);
          }
        }
        c.restore();
      }
    }

    /* ---------------- ZONE 4: GOLDEN 8-POINT NORTH STAR CONSTELLATION (ZERO HEARTS!) ---------------- */
    _drawZone4GalaxyFinale(c, W, H, t, yaw, pitch) {
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < this.galaxyStars.length; i++) {
        const st = this.galaxyStars[i], a = st.baseAng + t * 0.16;
        const p = this._proj(Math.cos(a) * st.dist, st.y, st.zCenter + Math.sin(a) * st.dist * 0.55, W, H, yaw, pitch);
        if (!p) continue;
        const r = Math.max(1.5, st.size * p.sc * 0.65), tw = 0.55 + 0.45 * Math.sin(t * 2.8 + st.phase);
        c.globalAlpha = p.fog * tw * 0.85;
        c.drawImage(this.sprites.glows[st.glowKey], p.sx - r * 2.2, p.sy - r * 2.2, r * 4.4, r * 4.4);
      }
      for (let i = 0; i < this.starConstellation.length; i++) {
        const sc = this.starConstellation[i], pulse = 1 + 0.045 * Math.sin(t * 2.2 + sc.phase) + this.worldBoost * 0.12;
        const cosR = Math.cos(t * 0.12), sinR = Math.sin(t * 0.12);
        const rx = (sc.x * cosR - (sc.y - 24) * sinR) * pulse, ry = (sc.x * sinR + (sc.y - 24) * cosR) * pulse + 24;
        const p = this._proj(rx, ry, sc.z, W, H, yaw, pitch); if (!p) continue;
        const r = sc.size * p.sc * 1.12; c.globalAlpha = p.fog * 0.92;
        c.drawImage(this.sprites.glows[sc.glowKey], p.sx - r * 2.2, p.sy - r * 2.2, r * 4.4, r * 4.4);
      }
      c.restore();

      if (this.sprites && this.sprites.flowerPetals.length) {
        for (let i = 0; i < 22; i++) {
          const a = t * 0.32 + i * 0.28, rad = 195 + (i % 4) * 38;
          const p = this._proj(Math.cos(a) * rad, Math.sin(a * 1.4) * 115 + 20, 5380 + Math.sin(a) * 130, W, H, yaw, pitch);
          if (!p) continue;
          const sz = 22 * p.sc;
          c.save(); c.globalAlpha = p.fog * 0.80; c.translate(p.sx, p.sy); c.rotate(t + i);
          c.drawImage(this.sprites.flowerPetals[i % this.sprites.flowerPetals.length], -sz * 0.5, -sz * 0.5, sz, sz); c.restore();
        }
      }

      const centerP = this._proj(0, 26, 5430, W, H, yaw, pitch);
      if (centerP && centerP.z < 1050) {
        const textVis = Math.max(0, Math.min(1, 1.18 - (centerP.z - 180) / 880));
        c.save(); c.globalAlpha = textVis;
        const titleSize = Math.max(24, Math.min(44, 36 * centerP.sc * 0.56)), subSize = Math.max(13, Math.min(19.5, 16 * centerP.sc * 0.56));
        const bgR = Math.max(175, titleSize * 5.6);
        const bgG = c.createRadialGradient(centerP.sx, centerP.sy + subSize * 0.4, 12, centerP.sx, centerP.sy + subSize * 0.4, bgR);
        bgG.addColorStop(0, 'rgba(6, 8, 22, 0.80)'); bgG.addColorStop(0.65, 'rgba(6, 8, 22, 0.36)'); bgG.addColorStop(1, 'rgba(6, 8, 22, 0)');
        c.fillStyle = bgG; c.beginPath(); c.arc(centerP.sx, centerP.sy + subSize * 0.4, bgR, 0, Math.PI * 2); c.fill();

        const prof = this.profile;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#ffffff'; c.shadowColor = 'rgba(255, 224, 148, 1)'; c.shadowBlur = 24;
        c.font = `700 ${titleSize}px -apple-system, "PingFang SC", "Songti SC", serif`;
        c.fillText(prof ? prof.cosmosTitle : '2026 圣诞快乐', centerP.sx, centerP.sy - subSize * 1.35);
        c.shadowBlur = 14; c.fillStyle = 'rgba(255, 248, 236, 0.98)';
        c.font = `500 ${subSize}px -apple-system, "PingFang SC", sans-serif`;
        c.fillText(prof ? prof.cosmosLine1 : '把极光、花莲与满城烟火分享给你', centerP.sx, centerP.sy + subSize * 0.45);
        c.fillStyle = '#ffe098';
        c.fillText(prof ? prof.cosmosLine2 : '2026 圣诞快乐 · 平安喜乐 ✦', centerP.sx, centerP.sy + subSize * 2.05);
        c.restore();
      }
    }
  }

  global.PortalSystem = PortalSystem;
})(window);
