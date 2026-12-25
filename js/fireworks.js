/* ============================================================================
 * js/fireworks.js (V7 — 2K 60fps Film-Grade Photorealistic Pyrotechnics!)
 * Upgrades:
 *   - 1.65x LARGER, ULTRA-CLEAR, INSTANTLY RECOGNIZABLE Formations:
 *       • 萌趣小狗 (Puppy: floppy amber ears, round eyes + pupils, cute nose,
 *         smiling 'w' mouth + tiny pink tongue, red festive collar + gold bell!)
 *       • 可爱小猫 (Kitten: sharp pointed ears w/ pink inner ears, tabby forehead
 *         stripes, bright emerald almond eyes, pink nose, 'w' smile, 6 sweeping
 *         whiskers & curled tail!)
 *       • 国宝熊猫 (Panda: white round head, dense sapphire-black round ears &
 *         tilted eye patches w/ glowing eyes, rosy blush cheeks & emerald bamboo!)
 *       • 高清中文祝福字形 (Larger, wider-spaced razor-sharp character strokes!)
 *   - Photorealistic Pyrotechnic Physics:
 *       • Illuminated drifting pyrotechnic smoke clouds after big bursts
 *       • Black-body star cooling (white-hot core -> vibrant salt color -> ember!)
 *       • Secondary mid-air silver crackle crossette micro-pops
 *       • Two-pass rendering: drawBackground() + unobstructed drawForeground()
 * ============================================================================ */
(function (global) {
  'use strict';

  const PALETTES = [
    ['#fffef0', '#ffd875', '#ff983c', '#cf3e1c'], // Kamuro Gold Brocade Willow
    ['#ffffff', '#a4ecff', '#42a4ff', '#2656d6'], // Copper Sapphire
    ['#fff6fa', '#ffaec8', '#eb5c8a', '#ffbe70'], // Strontium Coral-Gold
    ['#f4fff9', '#82f5c8', '#2ac494', '#ffe482'], // Barium Aurora Emerald
    ['#faf4ff', '#d4b0ff', '#9260ee', '#ffc8e2']  // Amethyst Starlight
  ];

  class FireworksEngine {
    constructor(sprites, audio) {
      this.sprites = sprites;
      this.audio = audio;
      this.bgRockets = [];
      this.bgSparks = [];
      this.bgFlashes = [];
      this.smokePuffs = []; // Realistic softly illuminated pyrotechnic smoke veils!

      // Unobstructed foreground pass (rendered AFTER tree so formations are NEVER occluded!)
      this.spiralShells = [];
      this.subShellGroups = [];
      this.formations = [];
      this.fgSparks = [];
      this.fgFlashes = [];

      this.clickCycle = 0;
      this.sideToggle = 0;
      this.autoShow = true;
      this.autoTimer = 1.5;
    }

    clearAll() {
      this.bgRockets = []; this.bgSparks = []; this.bgFlashes = []; this.smokePuffs = [];
      this.spiralShells = []; this.subShellGroups = []; this.formations = []; this.fgSparks = []; this.fgFlashes = [];
    }

    /* ----------------------------------------------------------------------
     * PUBLIC TRIGGERS
     * ---------------------------------------------------------------------- */
    launchCrownScatter(W, H) {
      const isMobile = Math.min(W, H) < 600;
      const sx = W * (0.49 + (Math.random() - 0.5) * 0.03);
      const sy = H * 0.78;
      const ty = H * (isMobile ? 0.25 : 0.26);
      this.spiralShells.push({
        baseX: sx, x: sx, y: sy, startY: sy, targetY: ty,
        elapsed: 0, duration: 1.88, spinRate: 11.2,
        spinAmp: Math.min(W * 0.032, 46),
        trail: [],
        pal: PALETTES[Math.floor(Math.random() * PALETTES.length)]
      });
      if (this.audio) this.audio.playChime(7);
    }

    launchStarrySky(W, H, cxNorm = 0.5, cyNorm = 0.24, foreground = true) {
      const cx = cxNorm * W, cy = cyNorm * H;
      const isMobile = Math.min(W, H) < 600;
      const count = isMobile ? 115 : 210;
      const targetSparks = foreground ? this.fgSparks : this.bgSparks;
      const targetFlashes = foreground ? this.fgFlashes : this.bgFlashes;
      const sc = W / 1280;
      if (this.audio) this.audio.playFireworkPop();
      targetFlashes.push({ x: cx, y: cy, r: Math.min(W, H) * 0.48, color: '#ffefc0', life: 0.95 });
      this.smokePuffs.push({ x: cx, y: cy, r: 58 * sc, grow: 52 * sc, life: 1.0, col: 'rgba(210,224,245,0.10)' });

      const starCols = ['#ffffff', '#fff3c4', '#cceeff', '#ffe0ec', '#baffea'];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const distPow = Math.pow(Math.random(), 0.50);
        const spdX = Math.cos(ang) * (80 + distPow * W * 0.36);
        const spdY = Math.sin(ang) * (55 + distPow * H * 0.23);
        targetSparks.push({
          x: cx, y: cy, vx: spdX, vy: spdY,
          history: [{ x: cx, y: cy }], maxHist: 5,
          color: starCols[i % starCols.length], ember: '#ffb868',
          life: 1.75 + Math.random() * 0.95, decay: 0.34 + Math.random() * 0.14,
          drag: 0.072, gravity: 15 * sc, size: (1.7 + Math.random() * 1.4) * Math.max(1, sc * 0.85),
          strobe: true, crackle: i % 14 === 0, phase: Math.random() * Math.PI * 2
        });
      }
    }

    // LARGE, UNMISTAKABLE, UNOBSTRUCTED Animal Formations (Puppy / Kitten / Panda!)
    launchFormation(kind, W, H, customSide = null) {
      const isPortrait = H > W * 1.05;
      let cx, cy;
      if (isPortrait) {
        cx = W * 0.50; cy = H * 0.185;
      } else {
        const side = customSide !== null ? customSide : (this.sideToggle++ % 2 === 0 ? -1 : 1);
        cx = W * (side < 0 ? 0.245 : 0.755); // Wide unobstructed left/right skies cleanly below moon & HUD!
        cy = H * 0.38;
      }
      let nodes = [], label = '';
      if (kind === 'puppy') { nodes = this._buildPuppyNodes(cx, cy, W, H); label = '萌趣小狗烟花'; }
      else if (kind === 'kitten') { nodes = this._buildKittenNodes(cx, cy, W, H); label = '可爱小猫烟花'; }
      else if (kind === 'panda') { nodes = this._buildPandaNodes(cx, cy, W, H); label = '国宝熊猫烟花'; }
      else return this.launchCustomText('圣诞快乐', W, H);

      this._enqueueSalvo(nodes, kind, label, cx, cy, W, H);
      return label;
    }

    // Large, Razor-Sharp Calligraphic Chinese Words Flanking the Tree Spire (ZERO Overlap!)
    launchCustomText(text, W, H, palette = null, placement = 'auto') {
      const cols = palette || ['#ffe58a', '#ffad72', '#fff4cc'];
      const isPortrait = H > W * 1.05;
      let nodes = [], cx = W * 0.50, cy = H * 0.28;

      if (isPortrait) {
        cy = H * 0.19;
        nodes = this._sampleChineseTextNodes(text, cx, cy, W * 0.88, H, cols);
      } else if (placement === 'left') {
        cx = W * 0.245; cy = H * 0.35;
        nodes = this._sampleChineseTextNodes(text, cx, cy, W * 0.34, H, cols);
      } else if (placement === 'right') {
        cx = W * 0.755; cy = H * 0.35;
        nodes = this._sampleChineseTextNodes(text, cx, cy, W * 0.34, H, cols);
      } else if (text.length >= 4) {
        // Split 4+ char phrases cleanly across LEFT & RIGHT open skies flanking the Christmas tree spire!
        const mid = Math.ceil(text.length / 2);
        const leftPart = text.slice(0, mid);
        const rightPart = text.slice(mid);
        const nL = this._sampleChineseTextNodes(leftPart, W * 0.245, H * 0.355, W * 0.32, H, cols);
        const nR = this._sampleChineseTextNodes(rightPart, W * 0.755, H * 0.355, W * 0.32, H, cols);
        nodes = nL.concat(nR);
        cx = W * 0.50; cy = H * 0.355;
      } else {
        // 2-3 char recipient name: huge & crystal-clear in the wide open right (or alternating) sky!
        const side = this.sideToggle++ % 2 === 0 ? 1 : -1;
        cx = W * (side > 0 ? 0.755 : 0.245); cy = H * 0.35;
        nodes = this._sampleChineseTextNodes(text, cx, cy, W * 0.34, H, cols);
      }
      const label = `「${text}」字形烟花`;
      this._enqueueSalvo(nodes, 'text_' + text, label, cx, cy, W, H);
      return label;
    }

    _enqueueSalvo(nodes, kind, label, cx, cy, W, H) {
      // Gently accelerate fade-out of lingering previous formation sparks on the same sky zone so new animals/words bloom in a spotless sky!
      const isLeft = cx < W * 0.48, isRight = cx > W * 0.52;
      for (let i = 0; i < this.fgSparks.length; i++) {
        const sp = this.fgSparks[i];
        if (!sp.crisp) continue;
        const sameZone = (!isLeft && !isRight) || (isLeft && sp.x < W * 0.52) || (isRight && sp.x > W * 0.48);
        if (sameZone) sp.decay = Math.max(sp.decay, 1.85);
      }
      const isMobile = Math.min(W, H) < 600;
      const salvoDuration = 0.78;
      const rockets = nodes.map((nd, idx) => {
        const u = idx / Math.max(1, nodes.length - 1);
        const launchX = Math.max(W * 0.08, Math.min(W * 0.92, cx + ((idx % 5) - 2) * W * 0.06));
        const launchY = H * (isMobile ? 0.74 : 0.72);
        return {
          delay: u * salvoDuration,
          flightDur: 0.54 + (idx % 4) * 0.03,
          sx: launchX, sy: launchY, tx: nd.x, ty: nd.y,
          cx: (launchX + nd.x) * 0.5 + (Math.random() - 0.5) * 38,
          cy: Math.min(launchY, nd.y) - 26,
          color: nd.color, radius: nd.r || 1.0,
          x: launchX, y: launchY, state: 'queued', t: 0, trail: []
        };
      });
      this.formations.push({ kind, label, cx, cy, elapsed: 0, burstTime: salvoDuration + 0.88, burstDone: false, rockets });
      if (this.audio) [0, 120, 240, 360, 480].forEach((ms, i) => setTimeout(() => this.audio.playChime((i * 2) % 10), ms));
    }

    launchRealisticPeony(nx, ny, W, H, style = 'willow') {
      const tx = nx * W, ty = ny * H;
      const sx = tx + (Math.random() - 0.5) * 85, sy = H * 0.75;
      const pal = style === 'willow' ? PALETTES[0] : PALETTES[Math.floor(Math.random() * PALETTES.length)];
      this.bgRockets.push({ x: sx, y: sy, sx, sy, tx, ty, t: 0, dur: 0.58 + Math.random() * 0.24, pal, style, trail: [] });
    }

    launchSmartSkyTap(nx, ny, W, H) {
      const idx = this.clickCycle++;
      if (idx % 5 === 0) { this.launchCrownScatter(W, H); return '爆头散花烟花升空 · 铺满全屏后同时绽放！'; }
      if (idx % 5 === 1) { this.launchFormation('kitten', W, H); return '连续发射 · 超大可爱小猫烟花即将同时爆开！'; }
      if (idx % 5 === 2) { this.launchStarrySky(W, H, nx, Math.min(0.30, ny), true); return '满天星雨盛放 · 繁星闪耀萨兰夜空！'; }
      if (idx % 5 === 3) { this.launchFormation('puppy', W, H); return '连续发射 · 超大萌趣小狗烟花即将同时爆开！'; }
      this.launchFormation('panda', W, H); return '连续发射 · 超大国宝熊猫烟花即将同时爆开！';
    }

    launchGrandShow(W, H, recipientName = '圣诞快乐') {
      this.launchCrownScatter(W, H);
      setTimeout(() => this.launchRealisticPeony(0.16, 0.20, W, H, 'willow'), 250);
      setTimeout(() => this.launchRealisticPeony(0.84, 0.20, W, H, 'ring'), 450);
      setTimeout(() => this.launchFormation('puppy', W, H, -1), 900);
      setTimeout(() => this.launchFormation('kitten', W, H, 1), 1350);
      setTimeout(() => this.launchStarrySky(W, H, 0.50, 0.22, true), 2350);
      setTimeout(() => this.launchCustomText(recipientName, W, H), 2900);
    }

    /* ----------------------------------------------------------------------
     * LARGE, DENSE, INSTANTLY RECOGNIZABLE ANATOMICAL SILHOUETTES (130-170 PTS!)
     * ---------------------------------------------------------------------- */
    _buildPuppyNodes(cx, cy, W, H) {
      // 1.6x LARGER & SUPER CLEAR PUPPY: golden round head + big floppy ears + bright eyes + coral nose + tongue + red collar & gold bell!
      const sc = Math.min(W, H) * (W < 600 ? 0.22 : 0.30);
      const pts = [];
      const addArc = (ox, oy, rx, ry, a0, a1, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const a = a0 + (i / Math.max(1, n - 1)) * (a1 - a0);
          pts.push({ x: cx + (ox + Math.cos(a) * rx) * sc, y: cy + (oy + Math.sin(a) * ry) * sc, color, r });
        }
      };
      const addLine = (x1, y1, x2, y2, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const u = i / Math.max(1, n - 1);
          pts.push({ x: cx + (x1 + (x2 - x1) * u) * sc, y: cy + (y1 + (y2 - y1) * u) * sc, color, r });
        }
      };
      const gold = '#ffd866', cream = '#fff1c8', earCol = '#ff8533', noseCol = '#ff4d6d', tongue = '#ff6b9d', eyeCol = '#5ae4ff', collar = '#ff3858';

      // Top & rounded puppy head contour (cleanly open where floppy ears hang!)
      addArc(0, -0.06, 0.44, 0.40, -Math.PI * 0.85, -Math.PI * 0.15, 16, gold, 1.05);
      addArc(0, -0.02, 0.44, 0.38, Math.PI * 0.12, Math.PI * 0.88, 22, gold, 1.05);
      // Big unmistakable FLOPPY drooping puppy ears cleanly flanking cheeks!
      addArc(-0.58, 0.04, 0.19, 0.36, -Math.PI * 0.65, Math.PI * 1.15, 22, earCol, 1.05);
      addArc( 0.58, 0.04, 0.19, 0.36, -Math.PI * 0.15, Math.PI * 1.65, 22, earCol, 1.05);
      // Cute dark eyebrows + bright large expressive round eyes with specular pupils!
      addArc(-0.18, -0.22, 0.08, 0.04, Math.PI * 1.1, Math.PI * 1.9, 4, cream, 0.9);
      addArc( 0.18, -0.22, 0.08, 0.04, Math.PI * 1.1, Math.PI * 1.9, 4, cream, 0.9);
      addArc(-0.18, -0.10, 0.065, 0.065, 0, Math.PI * 1.8, 7, eyeCol, 1.05);
      addArc( 0.18, -0.10, 0.065, 0.065, 0, Math.PI * 1.8, 7, eyeCol, 1.05);
      pts.push({ x: cx - 0.16 * sc, y: cy - 0.12 * sc, color: '#ffffff', r: 1.2 }, { x: cx + 0.16 * sc, y: cy - 0.12 * sc, color: '#ffffff', r: 1.2 });
      // Inverted-triangle cute shiny puppy nose + 'w' happy smile + cute pink tongue peeking out!!
      addLine(-0.07, 0.02, 0.07, 0.02, 4, noseCol, 1.1);
      addLine(-0.05, 0.05, 0.05, 0.05, 3, noseCol, 1.1);
      pts.push({ x: cx, y: cy + 0.08 * sc, color: noseCol, r: 1.15 });
      addArc(-0.09, 0.13, 0.095, 0.085, 0.12, Math.PI - 0.12, 7, cream, 1.0);
      addArc( 0.09, 0.13, 0.095, 0.085, 0.12, Math.PI - 0.12, 7, cream, 1.0);
      addArc(0, 0.21, 0.065, 0.085, 0.05, Math.PI - 0.05, 7, tongue, 1.05); // Iconic happy puppy tongue!
      // Festive crimson collar + glowing gold collar bell + cute front paws!
      addLine(-0.32, 0.39, 0.32, 0.39, 11, collar, 1.1);
      addArc(0, 0.46, 0.055, 0.055, 0, Math.PI * 1.8, 6, '#ffe878', 1.15);
      addArc(-0.24, 0.56, 0.13, 0.12, 0.05, Math.PI - 0.05, 8, cream, 0.95);
      addArc( 0.24, 0.56, 0.13, 0.12, 0.05, Math.PI - 0.05, 8, cream, 0.95);
      return pts;
    }

    _buildKittenNodes(cx, cy, W, H) {
      // 1.6x LARGER & UNMISTAKABLE CUTE KITTEN: sharp pointed cat ears + pink inner triangles + forehead stripes + bright green eyes + 6 long whiskers + curled tail!
      const sc = Math.min(W, H) * (W < 600 ? 0.22 : 0.30);
      const pts = [];
      const addArc = (ox, oy, rx, ry, a0, a1, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const a = a0 + (i / Math.max(1, n - 1)) * (a1 - a0);
          pts.push({ x: cx + (ox + Math.cos(a) * rx) * sc, y: cy + (oy + Math.sin(a) * ry) * sc, color, r });
        }
      };
      const addLine = (x1, y1, x2, y2, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const u = i / Math.max(1, n - 1);
          pts.push({ x: cx + (x1 + (x2 - x1) * u) * sc, y: cy + (y1 + (y2 - y1) * u) * sc, color, r });
        }
      };
      const coat = '#ffefd0', innerEar = '#ff6ea4', eyeCol = '#4ef5a6', whisker = '#8ee4ff', stripe = '#ffa83d';

      // Smooth round kitty cheeks & chin
      addArc(0, 0.04, 0.47, 0.38, -0.28, Math.PI + 0.28, 30, coat, 1.05);
      // Forehead bridge + 3 iconic tabby kitty stripes (`川`)!
      addLine(-0.14, -0.32, 0.14, -0.32, 6, coat, 1.05);
      addLine(-0.07, -0.29, -0.07, -0.18, 4, stripe, 0.95);
      addLine( 0.00, -0.30,  0.00, -0.16, 4, stripe, 0.95);
      addLine( 0.07, -0.29,  0.07, -0.18, 4, stripe, 0.95);
      // TALL SHARP POINTED CAT EARS + Rose-Pink Inner Ear Triangles!
      addLine(-0.44, -0.10, -0.42, -0.62, 10, coat, 1.1);
      addLine(-0.42, -0.62, -0.13, -0.32, 10, coat, 1.1);
      addLine(-0.36, -0.48, -0.36, -0.24, 5, innerEar, 1.0);
      addLine(-0.36, -0.48, -0.21, -0.30, 5, innerEar, 1.0);
      addLine( 0.44, -0.10,  0.42, -0.62, 10, coat, 1.1);
      addLine( 0.42, -0.62,  0.13, -0.32, 10, coat, 1.1);
      addLine( 0.36, -0.48,  0.36, -0.24, 5, innerEar, 1.0);
      addLine( 0.36, -0.48,  0.21, -0.30, 5, innerEar, 1.0);
      // Large sparkling emerald cat eyes + bright slit highlights!
      addArc(-0.19, -0.02, 0.08, 0.07, 0, Math.PI * 1.85, 9, eyeCol, 1.1);
      addArc( 0.19, -0.02, 0.08, 0.07, 0, Math.PI * 1.85, 9, eyeCol, 1.1);
      pts.push({ x: cx - 0.19 * sc, y: cy - 0.03 * sc, color: '#ffffff', r: 1.2 }, { x: cx + 0.19 * sc, y: cy - 0.03 * sc, color: '#ffffff', r: 1.2 });
      // Tiny pink kitty nose & crisp 'w' cat smile!
      addLine(-0.04, 0.08, 0.04, 0.08, 3, innerEar, 1.1);
      pts.push({ x: cx, y: cy + 0.11 * sc, color: innerEar, r: 1.1 });
      addArc(-0.08, 0.16, 0.085, 0.075, 0.12, Math.PI - 0.12, 6, '#ffe8c2', 1.0);
      addArc( 0.08, 0.16, 0.085, 0.075, 0.12, Math.PI - 0.12, 6, '#ffe8c2', 1.0);
      // 6 LONG UNMISTAKABLE SWEEPING CAT WHISKERS (3 left + 3 right)!
      addLine(-0.36, 0.00, -0.78, -0.10, 7, whisker, 0.95);
      addLine(-0.38, 0.10, -0.80,  0.10, 7, whisker, 0.95);
      addLine(-0.36, 0.20, -0.76,  0.28, 7, whisker, 0.95);
      addLine( 0.36, 0.00,  0.78, -0.10, 7, whisker, 0.95);
      addLine( 0.38, 0.10,  0.80,  0.10, 7, whisker, 0.95);
      addLine( 0.36, 0.20,  0.76,  0.28, 7, whisker, 0.95);
      // Playful curled kitty tail on bottom-right!
      addArc(0.56, 0.44, 0.24, 0.22, -0.8, 1.9, 12, stripe, 1.0);
      return pts;
    }

    _buildPandaNodes(cx, cy, W, H) {
      // 1.6x LARGER & UNMISTAKABLE GIANT PANDA: white face + dense sapphire-blue ears & tilted eye patches + rosy cheeks + emerald bamboo!
      const sc = Math.min(W, H) * (W < 600 ? 0.22 : 0.30);
      const pts = [];
      const addArc = (ox, oy, rx, ry, a0, a1, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const a = a0 + (i / Math.max(1, n - 1)) * (a1 - a0);
          pts.push({ x: cx + (ox + Math.cos(a) * rx) * sc, y: cy + (oy + Math.sin(a) * ry) * sc, color, r });
        }
      };
      const addLine = (x1, y1, x2, y2, n, color, r = 1.0) => {
        for (let i = 0; i < n; i++) {
          const u = i / Math.max(1, n - 1);
          pts.push({ x: cx + (x1 + (x2 - x1) * u) * sc, y: cy + (y1 + (y2 - y1) * u) * sc, color, r });
        }
      };
      const white = '#ffffff', patch = '#4aa8ff', blush = '#ff72ad', bamboo = '#42f295';
      // Crisp plump white round panda face
      addArc(0, 0.04, 0.52, 0.43, 0, Math.PI * 1.96, 38, white, 1.12);
      // Iconic dense sapphire-blue round panda ears (double-ring solid fill!)
      addArc(-0.42, -0.36, 0.19, 0.19, 0, Math.PI * 1.9, 15, patch, 1.12);
      addArc(-0.42, -0.36, 0.10, 0.10, 0, Math.PI * 1.7, 7, '#78c8ff', 1.0);
      addArc( 0.42, -0.36, 0.19, 0.19, 0, Math.PI * 1.9, 15, patch, 1.12);
      addArc( 0.42, -0.36, 0.10, 0.10, 0, Math.PI * 1.7, 7, '#78c8ff', 1.0);
      // Iconic tilted panda eye patches + bright golden-white sparkling eyes!
      addArc(-0.20, -0.02, 0.13, 0.16, 0, Math.PI * 1.9, 14, patch, 1.12);
      addArc( 0.20, -0.02, 0.13, 0.16, 0, Math.PI * 1.9, 14, patch, 1.12);
      addArc(-0.18, -0.04, 0.045, 0.045, 0, Math.PI * 1.6, 5, '#ffe87c', 1.2);
      addArc( 0.18, -0.04, 0.045, 0.045, 0, Math.PI * 1.6, 5, '#ffe87c', 1.2);
      // Rosy blush cheeks, panda triangle nose & happy smile!
      addArc(-0.34, 0.15, 0.06, 0.04, 0, Math.PI * 1.7, 5, blush, 1.0);
      addArc( 0.34, 0.15, 0.06, 0.04, 0, Math.PI * 1.7, 5, blush, 1.0);
      addLine(-0.06, 0.09, 0.06, 0.09, 4, patch, 1.1);
      pts.push({ x: cx, y: cy + 0.13 * sc, color: patch, r: 1.1 });
      addArc(-0.07, 0.19, 0.08, 0.07, 0.15, Math.PI - 0.15, 6, '#ffe9a8', 1.0);
      addArc( 0.07, 0.19, 0.08, 0.07, 0.15, Math.PI - 0.15, 6, '#ffe9a8', 1.0);
      // Crisp bright emerald bamboo stalk & 3 bamboo leaves beside panda!
      addLine(0.58, 0.38, 0.72, -0.28, 10, bamboo, 1.05);
      addLine(0.68, -0.08, 0.86, -0.22, 5, '#b8ffd6', 1.0);
      addLine(0.64,  0.08, 0.84,  0.00, 5, '#b8ffd6', 1.0);
      addLine(0.66, -0.18, 0.50, -0.26, 4, '#b8ffd6', 1.0);
      return pts;
    }

    _sampleChineseTextNodes(text, cx, cy, maxSpanW, H, colors) {
      const off = document.createElement('canvas');
      const fontSize = text.length <= 2 ? 132 : (text.length <= 3 ? 118 : 102);
      const spacing = fontSize * 1.28;
      off.width = Math.max(380, Math.ceil(text.length * spacing + 60));
      off.height = 176;
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, off.width, off.height);
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center'; octx.textBaseline = 'middle';
      // Crisp regular/medium weight strokes so complex characters (缪/周/雅/圣/诞) stay RAZOR-LEGIBLE with clean negative space!
      octx.font = `500 ${fontSize}px "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif`;
      const startX = off.width * 0.5 - ((text.length - 1) * spacing) * 0.5;
      for (let i = 0; i < text.length; i++) {
        octx.fillText(text[i], startX + i * spacing, off.height * 0.52);
      }

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.min(maxSpanW, H) < 340 ? 7 : 6;
      const raw = [];
      for (let y = 6; y < off.height - 6; y += step) {
        for (let x = 6; x < off.width - 6; x += step) {
          if (img[(y * off.width + x) * 4 + 3] > 155) raw.push({ x, y });
        }
      }
      const maxPts = text.length <= 2 ? 210 : 270;
      const stride = Math.max(1, Math.floor(raw.length / maxPts));
      const scaleW = Math.min(maxSpanW / off.width, (H * 0.23) / off.height);
      const nodes = [];
      for (let i = 0; i < raw.length; i += stride) {
        const p = raw[i];
        nodes.push({
          x: cx + (p.x - off.width * 0.5) * scaleW,
          y: cy + (p.y - off.height * 0.5) * scaleW,
          color: colors[nodes.length % colors.length],
          r: 0.72
        });
      }
      return nodes;
    }

    /* ----------------------------------------------------------------------
     * PHOTOREALISTIC PYROTECHNIC DETONATION BUILDERS
     * ---------------------------------------------------------------------- */
    _detonateBurst(targetSparks, targetFlashes, x, y, pal, count, minSpd, maxSpd, style = 'peony', W = 1280) {
      const sc = Math.max(0.85, W / 1280);
      if (this.audio) this.audio.playFireworkPop();
      targetFlashes.push({ x, y, r: (100 + count * 1.4) * sc, color: pal[1], life: 1.0 });
      this.smokePuffs.push({ x, y, r: 36 * sc, grow: 48 * sc, life: 0.85, col: 'rgba(195,205,228,0.09)' });

      const isWillow = style === 'willow';
      const isRing = style === 'ring';
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (isRing ? 0 : (Math.random() - 0.5) * 0.14);
        const radial = isRing ? (i % 2 === 0 ? 0.96 : 0.54) : Math.pow(Math.random(), 0.44);
        const spd = (minSpd + radial * (maxSpd - minSpd)) * sc;
        targetSparks.push({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          history: [{ x, y }], maxHist: isWillow ? 15 : 8,
          color: pal[i % pal.length], ember: pal[3] || '#d95426',
          life: isWillow ? 1.38 : 1.05,
          decay: isWillow ? (0.32 + Math.random() * 0.18) : (0.52 + Math.random() * 0.28),
          drag: isWillow ? 0.12 : 0.17,
          gravity: (isWillow ? 96 : 56) * sc,
          size: (isWillow ? 2.1 : 1.9) * Math.max(1, sc * 0.85) + Math.random() * 1.2,
          strobe: (i % 3 === 0),
          crackle: (!isWillow && i % 11 === 0),
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    _detonateHeadPopScatter(shell, W, H) {
      const cx = shell.x, cy = shell.y;
      const isMobile = Math.min(W, H) < 600;
      const subCount = isMobile ? 12 : 18;

      this._detonateBurst(this.fgSparks, this.fgFlashes, cx, cy, shell.pal, isMobile ? 32 : 48, 34, 125, 'peony', W);

      const subs = [];
      for (let i = 0; i < subCount; i++) {
        const ring = i < 6 ? 0 : 1;
        const idxInRing = ring === 0 ? i : (i - 6);
        const countInRing = ring === 0 ? 6 : (subCount - 6);
        const a = (idxInRing / countInRing) * Math.PI * 2 + ring * 0.35 + (Math.random() - 0.5) * 0.16;
        const rx = W * (ring === 0 ? 0.22 : 0.43), ry = H * (ring === 0 ? 0.16 : 0.29);
        const tx = Math.max(W * 0.08, Math.min(W * 0.92, cx + Math.cos(a) * rx));
        const ty = Math.max(H * 0.10, Math.min(H * 0.60, cy + Math.sin(a) * ry));
        subs.push({ sx: cx, sy: cy, tx, ty, x: cx, y: cy, pal: PALETTES[i % PALETTES.length], trail: [] });
      }
      this.subShellGroups.push({ elapsed: 0, spreadDur: 0.92, subs });
    }

    /* ----------------------------------------------------------------------
     * SIMULATION UPDATE
     * ---------------------------------------------------------------------- */
    update(dt, W, H, allowAutoCadence = false) {
      const sc = Math.max(0.85, W / 1280);
      if (allowAutoCadence && this.autoShow) {
        this.autoTimer -= dt;
        if (this.autoTimer <= 0) {
          this.autoTimer = 2.0 + Math.random() * 1.8;
          const side = Math.random() < 0.5 ? (0.09 + Math.random() * 0.22) : (0.69 + Math.random() * 0.22);
          const y = 0.12 + Math.random() * 0.18;
          const roll = Math.random();
          if (roll < 0.25) this.launchStarrySky(W, H, side, y, false);
          else this.launchRealisticPeony(side, y, W, H, roll < 0.62 ? 'willow' : 'ring');
        }
      }

      for (let i = this.spiralShells.length - 1; i >= 0; i--) {
        const s = this.spiralShells[i];
        s.elapsed += dt;
        const u = Math.min(1, s.elapsed / s.duration);
        const easeY = 1 - Math.pow(1 - u, 1.85), spin = s.elapsed * s.spinRate, amp = s.spinAmp * (1 - u * 0.55);
        s.x = s.baseX + Math.sin(spin) * amp; s.y = s.startY + (s.targetY - s.startY) * easeY;
        s.trail.push({ x: s.x, y: s.y }); if (s.trail.length > 28) s.trail.shift();
        if (Math.random() < dt * 42) {
          this.fgSparks.push({
            x: s.x, y: s.y, vx: (Math.cos(spin) * 28 + (Math.random() - 0.5) * 24) * sc, vy: (24 + Math.random() * 28) * sc,
            history: [{ x: s.x, y: s.y }], maxHist: 5, color: '#ffe59c', ember: '#d96828',
            life: 0.72, decay: 1.4, drag: 0.4, gravity: 52 * sc, size: 1.8 * Math.max(1, sc * 0.8), strobe: false, phase: 0
          });
        }
        if (u >= 1) { this._detonateHeadPopScatter(s, W, H); this.spiralShells.splice(i, 1); }
      }

      for (let i = this.subShellGroups.length - 1; i >= 0; i--) {
        const grp = this.subShellGroups[i]; grp.elapsed += dt;
        const u = Math.min(1, grp.elapsed / grp.spreadDur), ease = 1 - Math.pow(1 - u, 2.3);
        for (let j = 0; j < grp.subs.length; j++) {
          const sb = grp.subs[j];
          sb.x = sb.sx + (sb.tx - sb.sx) * ease; sb.y = sb.sy + (sb.ty - sb.sy) * ease - Math.sin(u * Math.PI) * 34 * sc;
          sb.trail.push({ x: sb.x, y: sb.y }); if (sb.trail.length > 15) sb.trail.shift();
        }
        if (u >= 1) {
          const isMobile = Math.min(W, H) < 600;
          grp.subs.forEach((sb, idx) => {
            this._detonateBurst(this.fgSparks, this.fgFlashes, sb.x, sb.y, sb.pal, isMobile ? 28 : 42, 42, 152, idx % 2 === 0 ? 'willow' : 'ring', W);
          });
          this.subShellGroups.splice(i, 1);
        }
      }

      for (let i = this.formations.length - 1; i >= 0; i--) {
        const fm = this.formations[i]; fm.elapsed += dt;
        for (let j = 0; j < fm.rockets.length; j++) {
          const rk = fm.rockets[j];
          if (rk.state === 'queued' && fm.elapsed >= rk.delay) { rk.state = 'flying'; rk.t = 0; }
          if (rk.state === 'flying') {
            rk.t += dt / rk.flightDur;
            const u = Math.min(1, rk.t), inv = 1 - u;
            rk.x = inv * inv * rk.sx + 2 * inv * u * rk.cx + u * u * rk.tx;
            rk.y = inv * inv * rk.sy + 2 * inv * u * rk.cy + u * u * rk.ty;
            rk.trail.push({ x: rk.x, y: rk.y }); if (rk.trail.length > 8) rk.trail.shift();
            if (u >= 1) { rk.state = 'locked'; rk.x = rk.tx; rk.y = rk.ty; }
          }
        }
        if (!fm.burstDone && fm.elapsed >= fm.burstTime) {
          fm.burstDone = true;
          if (this.audio) { this.audio.playFireworkPop(); setTimeout(() => this.audio.playSparkleArpeggio(), 90); }
          this.fgFlashes.push({ x: fm.cx, y: fm.cy, r: Math.min(W, H) * 0.44, color: '#ffe5a2', life: 0.90 });
          this.smokePuffs.push({ x: fm.cx, y: fm.cy, r: 75 * sc, grow: 55 * sc, life: 0.78, col: 'rgba(195,208,235,0.08)' });
          fm.rockets.forEach((rk) => {
            rk.state = 'burst';
            const microCnt = fm.rockets.length > 120 ? 5 : 6;
            for (let k = 0; k < microCnt; k++) {
              const a = (k / microCnt) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
              // Tight low-dispersion burst so Puppy / Kitten / Panda / Chinese Words stay 100% RAZOR-LEGIBLE while sparkling!
              const spd = (4 + Math.random() * 14) * sc;
              this.fgSparks.push({
                x: rk.tx, y: rk.ty, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
                history: [{ x: rk.tx, y: rk.ty }], maxHist: 4,
                color: rk.color, ember: '#d97834',
                life: 1.85 + Math.random() * 0.45, decay: 0.42 + Math.random() * 0.14,
                drag: 0.06, gravity: 6 * sc, size: (1.75 + Math.random() * 0.65) * rk.radius * Math.max(1, sc * 0.85),
                crisp: true, strobe: k % 2 === 0, phase: Math.random() * Math.PI * 2
              });
            }
          });
          this.formations.splice(i, 1);
        }
      }

      for (let i = this.bgRockets.length - 1; i >= 0; i--) {
        const r = this.bgRockets[i]; r.t += dt / r.dur;
        const u = Math.min(1, r.t), ease = 1 - Math.pow(1 - u, 1.7);
        r.x = r.sx + (r.tx - r.sx) * ease; r.y = r.sy + (r.ty - r.sy) * ease;
        r.trail.push({ x: r.x, y: r.y }); if (r.trail.length > 13) r.trail.shift();
        if (u >= 1) {
          const isMobile = Math.min(W, H) < 600;
          this._detonateBurst(this.bgSparks, this.bgFlashes, r.x, r.y, r.pal, isMobile ? 56 : 94, 38, r.style === 'willow' ? 195 : 172, r.style, W);
          this._detonateBurst(this.bgSparks, this.bgFlashes, r.x, r.y, PALETTES[(PALETTES.indexOf(r.pal) + 2) % PALETTES.length], 26, 20, 76, 'ring', W);
          this.bgRockets.splice(i, 1);
        }
      }

      this._stepSparks(this.bgSparks, dt, sc);
      this._stepSparks(this.fgSparks, dt, sc);
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sm = this.smokePuffs[i]; sm.r += sm.grow * dt; sm.y -= 10 * dt; sm.life -= dt * 0.34;
        if (sm.life <= 0) this.smokePuffs.splice(i, 1);
      }
      for (let i = this.bgFlashes.length - 1; i >= 0; i--) { this.bgFlashes[i].life -= dt * 2.4; if (this.bgFlashes[i].life <= 0) this.bgFlashes.splice(i, 1); }
      for (let i = this.fgFlashes.length - 1; i >= 0; i--) { this.fgFlashes[i].life -= dt * 2.4; if (this.fgFlashes[i].life <= 0) this.fgFlashes.splice(i, 1); }
    }

    _stepSparks(arr, dt, sc) {
      for (let i = arr.length - 1; i >= 0; i--) {
        const sp = arr[i];
        sp.x += sp.vx * dt; sp.y += sp.vy * dt;
        sp.vx *= Math.pow(sp.drag, dt);
        sp.vy = sp.vy * Math.pow(sp.drag, dt) + sp.gravity * dt;
        sp.history.push({ x: sp.x, y: sp.y }); if (sp.history.length > sp.maxHist) sp.history.shift();
        sp.life -= sp.decay * dt;
        // Authentic secondary mid-air crackle split (crossette micro-pop!)
        if (sp.crackle && sp.life < 0.32 && sp.life > 0.24) {
          sp.crackle = false;
          for (let c = 0; c < 4; c++) {
            const a = (c / 4) * Math.PI * 2 + Math.random();
            arr.push({
              x: sp.x, y: sp.y, vx: Math.cos(a) * 42 * sc, vy: Math.sin(a) * 42 * sc,
              history: [{ x: sp.x, y: sp.y }], maxHist: 3, color: '#ffffff', ember: '#ffcb74',
              life: 0.42, decay: 1.25, drag: 0.14, gravity: 35 * sc, size: 1.4 * Math.max(1, sc * 0.8),
              crisp: true, strobe: true, phase: c
            });
          }
        }
        if (sp.life <= 0) arr.splice(i, 1);
      }
    }

    /* ----------------------------------------------------------------------
     * TWO-PASS RENDERING (Background Sky + Unobstructed Foreground!)
     * ---------------------------------------------------------------------- */
    drawBackground(c, t) {
      // Soft illuminated pyrotechnic smoke veils (normal alpha blend!)
      if (this.smokePuffs.length) {
        c.save();
        for (let i = 0; i < this.smokePuffs.length; i++) {
          const sm = this.smokePuffs[i];
          const g = c.createRadialGradient(sm.x, sm.y, sm.r * 0.1, sm.x, sm.y, sm.r);
          g.addColorStop(0, sm.col); g.addColorStop(1, 'rgba(0,0,0,0)');
          c.globalAlpha = Math.max(0, sm.life); c.fillStyle = g;
          c.beginPath(); c.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }
      c.save(); c.globalCompositeOperation = 'lighter';
      this._drawFlashes(c, this.bgFlashes);
      for (let i = 0; i < this.bgRockets.length; i++) {
        const r = this.bgRockets[i];
        for (let j = 1; j < r.trail.length; j++) {
          const p0 = r.trail[j - 1], p1 = r.trail[j], u = j / r.trail.length;
          c.strokeStyle = `rgba(255, 232, 178, ${(u * 0.88).toFixed(2)})`; c.lineWidth = 1.2 + u * 2.4;
          c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke();
        }
        c.globalAlpha = 1; c.drawImage(this.sprites.glows.gold, r.x - 14, r.y - 14, 28, 28);
      }
      this._drawSparks(c, this.bgSparks, t);
      c.restore();
    }

    drawForeground(c, t) {
      c.save(); c.globalCompositeOperation = 'lighter';
      this._drawFlashes(c, this.fgFlashes);
      for (let i = 0; i < this.spiralShells.length; i++) {
        const s = this.spiralShells[i];
        for (let j = 1; j < s.trail.length; j++) {
          const p0 = s.trail[j - 1], p1 = s.trail[j], u = j / s.trail.length;
          c.strokeStyle = `rgba(255, 232, 162, ${(u * 0.92).toFixed(2)})`; c.lineWidth = 1.4 + u * 3.2; c.lineCap = 'round';
          c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke();
        }
        c.globalAlpha = 1; c.drawImage(this.sprites.glows.gold, s.x - 20, s.y - 20, 40, 40);
      }
      for (let i = 0; i < this.subShellGroups.length; i++) {
        const grp = this.subShellGroups[i];
        for (let j = 0; j < grp.subs.length; j++) {
          const sb = grp.subs[j];
          for (let k = 1; k < sb.trail.length; k++) {
            const p0 = sb.trail[k - 1], p1 = sb.trail[k], u = k / sb.trail.length;
            c.strokeStyle = sb.pal[1]; c.globalAlpha = u * 0.85; c.lineWidth = 1.0 + u * 2.4;
            c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke();
          }
          c.globalAlpha = 1; c.drawImage(this.sprites.glows.gold, sb.x - 12, sb.y - 12, 24, 24);
        }
      }
      for (let i = 0; i < this.formations.length; i++) {
        const fm = this.formations[i];
        for (let j = 0; j < fm.rockets.length; j++) {
          const rk = fm.rockets[j];
          if (rk.state === 'flying') {
            for (let k = 1; k < rk.trail.length; k++) {
              const p0 = rk.trail[k - 1], p1 = rk.trail[k], u = k / rk.trail.length;
              c.strokeStyle = rk.color; c.globalAlpha = u * 0.72; c.lineWidth = 0.9 + u * 1.8;
              c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke();
            }
            c.globalAlpha = 0.96; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(rk.x, rk.y, 2.4, 0, Math.PI * 2); c.fill();
          } else if (rk.state === 'locked') {
            const pulse = 0.86 + 0.14 * Math.sin(t * 22 + j);
            const rr = 2.9 * rk.radius;
            c.globalAlpha = pulse * 0.36;
            c.fillStyle = rk.color; c.beginPath(); c.arc(rk.x, rk.y, rr * 2.2, 0, Math.PI * 2); c.fill();
            c.globalAlpha = pulse;
            c.fillStyle = rk.color; c.beginPath(); c.arc(rk.x, rk.y, rr * 1.05, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#ffffff'; c.beginPath(); c.arc(rk.x, rk.y, rr * 0.38, 0, Math.PI * 2); c.fill();
          }
        }
      }
      this._drawSparks(c, this.fgSparks, t);
      c.restore();
    }

    _drawFlashes(c, arr) {
      for (let i = 0; i < arr.length; i++) {
        const fl = arr[i], a = Math.max(0, fl.life) * 0.30;
        const g = c.createRadialGradient(fl.x, fl.y, 4, fl.x, fl.y, fl.r);
        g.addColorStop(0, `rgba(255, 248, 224, ${a.toFixed(3)})`);
        g.addColorStop(0.45, fl.color + '28'); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g; c.beginPath(); c.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2); c.fill();
      }
    }

    _drawSparks(c, arr, t) {
      for (let i = 0; i < arr.length; i++) {
        const sp = arr[i]; if (sp.life <= 0) continue;
        const alphaBase = Math.min(1, sp.life);
        const twinkle = sp.strobe ? (0.45 + 0.55 * Math.abs(Math.sin(t * 24 + sp.phase))) : 1.0;
        const a = alphaBase * twinkle;
        // Authentic black-body cooling: vibrant pyrotechnic salt hue -> glowing coal ember near end!
        const drawCol = (sp.life < 0.28 && sp.ember) ? sp.ember : sp.color;
        if (sp.history.length > 1) {
          c.strokeStyle = drawCol; c.lineCap = 'round';
          for (let h = 1; h < sp.history.length; h++) {
            const u = h / sp.history.length;
            c.globalAlpha = a * u * (sp.crisp ? 0.72 : 0.88);
            c.lineWidth = Math.max(0.7, sp.size * u * (sp.crisp ? 0.85 : 1.04));
            c.beginPath(); c.moveTo(sp.history[h - 1].x, sp.history[h - 1].y); c.lineTo(sp.history[h].x, sp.history[h].y); c.stroke();
          }
        }
        if (sp.crisp) {
          // Vivid true-color formation star (preserves amber ears, emerald eyes, sapphire panda patches & rosy blush!)
          c.globalAlpha = a * 0.34; c.fillStyle = drawCol;
          c.beginPath(); c.arc(sp.x, sp.y, sp.size * 1.55, 0, Math.PI * 2); c.fill();
          c.globalAlpha = a; c.fillStyle = drawCol;
          c.beginPath(); c.arc(sp.x, sp.y, sp.size * 0.74, 0, Math.PI * 2); c.fill();
          if (sp.life > 0.45) {
            c.globalAlpha = a * 0.82; c.fillStyle = '#ffffff';
            c.beginPath(); c.arc(sp.x, sp.y, sp.size * 0.28, 0, Math.PI * 2); c.fill();
          }
        } else {
          // Realistic aerial shell star: colored corona + blazing hot core!
          c.globalAlpha = a * 0.32; c.fillStyle = drawCol;
          c.beginPath(); c.arc(sp.x, sp.y, sp.size * 1.65, 0, Math.PI * 2); c.fill();
          c.globalAlpha = a; c.fillStyle = sp.life > 0.88 ? '#ffffff' : drawCol;
          c.beginPath(); c.arc(sp.x, sp.y, sp.size * 0.62, 0, Math.PI * 2); c.fill();
          if (sp.life > 0.55 && i % 3 === 0) {
            const gr = sp.size * 2.4; c.globalAlpha = a * 0.28;
            c.drawImage(this.sprites.glows.gold, sp.x - gr, sp.y - gr, gr * 2, gr * 2);
          }
        }
      }
    }
  }

  global.FireworksEngine = FireworksEngine;
})(window);
