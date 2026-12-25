/* ============================================================================
 * js/models.js — Hyper-Detailed Procedural 3D Models & Texture Baker
 * Includes:
 *   - 320x320 Per-Pixel 3D Normal-Mapped Sculpted Lunar Sphere (craters, maria,
 *     Tycho rays, Lommel-Seeliger grazing terminator shadows & subtle Earthshine!)
 *   - Ultra-fine botanical spruce fronds, plush 3D snow cushions, glistening icicles,
 *     pinecones, holly berry sprigs, sculpted antique brass bells, blown-glass baubles
 *   - Cozy Nordic timber cottages & snow-draped alpine background spruce silhouettes
 * ============================================================================ */
(function (global) {
  'use strict';

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  // Deterministic value noise for realistic natural lunar maria & surface relief
  function hash2(x, y) {
    let n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  function smoothNoise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  function fbm(x, y, octaves = 5) {
    let v = 0, amp = 0.5, freq = 1;
    for (let i = 0; i < octaves; i++) {
      v += amp * smoothNoise(x * freq, y * freq);
      freq *= 2.04;
      amp *= 0.5;
    }
    return v;
  }

  class SpriteFactory {
    constructor(initialTheme) {
      this.pineSprites = [];
      this.heavySnowPineSprites = [];
      this.snowCushions = [];
      this.icicles = [];
      this.baubles = {};
      this.specials = {};
      this.glows = {};
      this.snowflakes = [];
      this.bokehSnow = null;
      this.moonCanvas = null;
      this.earthCanvas = null;
      this.bgPineSprite = null;
      this.rosePetals = [];
      this.flowerPetals = [];
      this.meadowRoses = [];
      this.flowerSpecies = []; // 6 museum-grade species: Tulip(x2), Violet, Lily, Sakura, Hydrangea, Velvet Rose
      this.lotusLanterns = []; // 3 luminous floating water-lotus lantern sprites
      this.glassOrbs = [];     // 6 harmonious glossy pearl/crystal/gold micro-spheres for tree shatter fragments

      this.buildStaticSprites();
      this.buildHyperDetailedMoon();
      this.buildHyperDetailedEarth();
      this.buildBotanicalFlowerSprites();
      this.buildLotusLanternSprites();
      this.buildGlassOrbSprites();
      if (initialTheme) this.buildThemeSprites(initialTheme);
    }

    /* ----------------------------------------------------------------------
     * HYPER-DETAILED INDIVIDUAL-PETAL 3D BOTANICAL MODELING SYSTEM (2K-READY!)
     * Every single flower is composed of real, independent, finely modeled 3D
     * petals with organic ruffled contours, subsurface gradients, clipped
     * branching vascular veins, silk sheen, cast depth shadows & dewdrops!
     * ---------------------------------------------------------------------- */
    buildBotanicalFlowerSprites() {
      this.flowerPetals = [];
      const petalMeta = [
        { shape: 'tulip',     hi: '#fdf4e7', mid: '#e29486', deep: '#9c433e', throat: '#8aa37c', vein: 'rgba(255,248,238,0.28)' },
        { shape: 'violet',    hi: '#cbb8e6', mid: '#6f4e99', deep: '#2e184c', throat: '#f4df9e', vein: 'rgba(42,16,74,0.34)' },
        { shape: 'lily',      hi: '#ffffff', mid: '#f6f1ea', deep: '#d6d4c4', throat: '#9fb97f', vein: 'rgba(182,196,158,0.34)' },
        { shape: 'rose',      hi: '#fffaf2', mid: '#e8b59c', deep: '#a85e58', throat: '#964742', vein: 'rgba(255,250,242,0.26)' },
        { shape: 'sakura',    hi: '#ffffff', mid: '#f8dde6', deep: '#d89fb2', throat: '#c46c84', vein: 'rgba(255,255,255,0.42)' },
        { shape: 'hydrangea', hi: '#eef6ff', mid: '#92b4db', deep: '#4d6f9e', throat: '#dde6c8', vein: 'rgba(245,250,255,0.34)' }
      ];
      petalMeta.forEach(pm => {
        const c = makeCanvas(96, 96), ctx = c.getContext('2d');
        this.drawSculptedPetal(ctx, 48, 54, 24, 34, 0, pm, 1.0, 0.25, true);
        this.flowerPetals.push(c);
      });
      this.rosePetals = this.flowerPetals;

      // High-res 180x180 thumbnails for portal prism emblems
      this.flowerSpecies = [0, 1, 2, 3, 4, 5].map(idx => {
        const c = makeCanvas(180, 180), ctx = c.getContext('2d');
        const petList = this.buildIndividualPetalSet(idx);
        this.drawFlowerBaseAnatomy(ctx, idx, 90, 96, 62, 0.35, 0, 1);
        petList.forEach(p => {
          const pos = this.computeAttachedPetalTransform(idx, p, 90, 96, 62, 0.35, 0);
          this.drawSculptedPetal(ctx, pos.x, pos.y, pos.w, pos.h, pos.rot, p, pos.scaleX, pos.curl, p.dew);
        });
        this.drawFlowerTopStamens(ctx, idx, 90, 96, 62, 0.35, 1);
        return c;
      });
      this.meadowRoses = this.flowerSpecies;
    }

    /* ----------------------------------------------------------------------
     * INDIVIDUAL PETAL DATA MODEL FOR EACH OF THE 6 REALISTIC FLOWERS
     * Returns an array of real independent petal objects attached to the flower.
     * Each petal carries exact botanical geometry, palette, layer order & sheen!
     * ---------------------------------------------------------------------- */
    buildIndividualPetalSet(speciesIdx) {
      const petals = [];
      if (speciesIdx === 0) {
        // 0: DUTCH PEONY TULIP — 14 Real Sculpted Cupped Petals (3 concentric botanical whorls!)
        const defs = [
          // Back/inner whorl (layers 0..1)
          { a: -0.42, ox: -0.08, oy: 0.34, w: 0.44, h: 1.04, openRot: -0.58, layer: 0, hi: '#fbf2e3', mid: '#c96f66', deep: '#873836', throat: '#7c9670', curl: 0.12 },
          { a:  0.42, ox:  0.08, oy: 0.34, w: 0.44, h: 1.04, openRot:  0.58, layer: 0, hi: '#fbf2e3', mid: '#d1786e', deep: '#8c3d3a', throat: '#7c9670', curl: 0.12 },
          { a:  0.00, ox:  0.00, oy: 0.32, w: 0.46, h: 1.08, openRot:  0.00, layer: 0, hi: '#fff6e8', mid: '#db8479', deep: '#93413d', throat: '#809973', curl: 0.08 },
          // Mid whorl (5 rich velvety petals)
          { a: -0.78, ox: -0.14, oy: 0.36, w: 0.48, h: 1.02, openRot: -0.96, layer: 1, hi: '#fff7ea', mid: '#e29285', deep: '#9e4742', throat: '#839c76', curl: 0.22 },
          { a:  0.78, ox:  0.14, oy: 0.36, w: 0.48, h: 1.02, openRot:  0.96, layer: 1, hi: '#fff7ea', mid: '#e29285', deep: '#9e4742', throat: '#839c76', curl: 0.22 },
          { a: -0.34, ox: -0.06, oy: 0.36, w: 0.50, h: 1.00, openRot: -0.45, layer: 1, hi: '#fffaf0', mid: '#eaa293', deep: '#a84f49', throat: '#86a079', curl: 0.18 },
          { a:  0.34, ox:  0.06, oy: 0.36, w: 0.50, h: 1.00, openRot:  0.45, layer: 1, hi: '#fffaf0', mid: '#eaa293', deep: '#a84f49', throat: '#86a079', curl: 0.18 },
          { a:  0.00, ox:  0.00, oy: 0.38, w: 0.48, h: 0.96, openRot:  0.04, layer: 1, hi: '#fffaf2', mid: '#eeb09f', deep: '#ad564f', throat: '#89a37b', curl: 0.14 },
          // Outer lush cradling petals (6 hero front/side petals with dewdrops!)
          { a: -1.04, ox: -0.18, oy: 0.38, w: 0.52, h: 0.98, openRot: -1.32, layer: 2, hi: '#fffdf7', mid: '#efb5a4', deep: '#b45a54', throat: '#8ca67e', curl: 0.32, dew: true },
          { a:  1.04, ox:  0.18, oy: 0.38, w: 0.52, h: 0.98, openRot:  1.32, layer: 2, hi: '#fffdf7', mid: '#efb5a4', deep: '#b45a54', throat: '#8ca67e', curl: 0.32 },
          { a: -0.60, ox: -0.10, oy: 0.40, w: 0.54, h: 0.96, openRot: -0.82, layer: 2, hi: '#ffffff', mid: '#f3c0b0', deep: '#bc615a', throat: '#8fa981', curl: 0.28 },
          { a:  0.60, ox:  0.10, oy: 0.40, w: 0.54, h: 0.96, openRot:  0.82, layer: 2, hi: '#ffffff', mid: '#f3c0b0', deep: '#bc615a', throat: '#8fa981', curl: 0.28, dew: true },
          { a: -0.22, ox: -0.04, oy: 0.42, w: 0.52, h: 0.92, openRot: -0.30, layer: 2, hi: '#ffffff', mid: '#f6cbbd', deep: '#c26961', throat: '#92ac84', curl: 0.24 },
          { a:  0.22, ox:  0.04, oy: 0.42, w: 0.52, h: 0.92, openRot:  0.30, layer: 2, hi: '#ffffff', mid: '#f7d0c2', deep: '#c56e66', throat: '#92ac84', curl: 0.24, dew: true }
        ];
        defs.forEach((d, i) => petals.push({
          ...d, idx: i, shape: 'tulip', vein: 'rgba(255,248,238,0.24)',
          sparkColor: ['#fff6e8', '#f2b8a8', '#e68c7e', '#ffe4a8'][i % 4],
          detachOrder: (2 - d.layer) * 0.35 + (i % 6) * 0.09
        }));
      } else if (speciesIdx === 1) {
        // 1: FRENCH SWEET VIOLET — 15 Individual Velvety Asymmetric Petals Across 3 Real Violet Blooms!
        const blooms = [
          { bx: -0.52, by: 0.16, sc: 0.58, brot: -0.32, grp: 0 },
          { bx:  0.50, by: 0.10, sc: 0.60, brot:  0.30, grp: 1 },
          { bx:  0.00, by: -0.14, sc: 0.86, brot:  0.03, grp: 2 }
        ];
        const vPetals = [
          { a: -0.45, dist: 0.42, w: 0.36, h: 0.52, hi: '#a98fd0', mid: '#5f3f8b', deep: '#2b1649', layer: 0 },
          { a:  0.45, dist: 0.42, w: 0.36, h: 0.52, hi: '#b69ed9', mid: '#664594', deep: '#2f194e', layer: 0 },
          { a: -1.32, dist: 0.44, w: 0.36, h: 0.48, hi: '#ccbce8', mid: '#7c5ca9', deep: '#3c2160', layer: 1 },
          { a:  1.32, dist: 0.44, w: 0.36, h: 0.48, hi: '#ccbce8', mid: '#7c5ca9', deep: '#3c2160', layer: 1 },
          { a:  Math.PI, dist: 0.44, w: 0.44, h: 0.54, hi: '#e0d3f5', mid: '#8e6ebb', deep: '#462870', layer: 2, dew: true }
        ];
        let idx = 0;
        blooms.forEach(bl => {
          vPetals.forEach((vp, j) => {
            petals.push({
              idx: idx++, shape: 'violet', bx: bl.bx, by: bl.by, bsc: bl.sc, brot: bl.brot,
              a: vp.a, dist: vp.dist, w: vp.w, h: vp.h, layer: bl.grp * 3 + vp.layer,
              hi: vp.hi, mid: vp.mid, deep: vp.deep, throat: '#f5e1a0', vein: 'rgba(38,14,70,0.40)',
              curl: 0.18, dew: vp.dew && bl.grp === 2,
              sparkColor: ['#ece2ff', '#b99ce8', '#8f69cc', '#ffe9a8'][idx % 4],
              detachOrder: (2 - bl.grp) * 0.25 + j * 0.11
            });
          });
        });
      } else if (speciesIdx === 2) {
        // 2: CASABLANCA WHITE LILY — 12 Sculpted Double-Whorl Porcelain Recurved Petals!
        for (let layer = 0; layer < 2; layer++) {
          for (let i = 0; i < 6; i++) {
            const a = ((i * 2 + layer) / 12) * Math.PI * 2 - Math.PI * 0.5;
            petals.push({
              idx: layer * 6 + i, shape: 'lily', a, layer,
              w: layer === 0 ? 0.30 : 0.35, h: layer === 0 ? 1.14 : 1.06,
              hi: '#ffffff', mid: layer === 0 ? '#f6f2eb' : '#fcf9f5', deep: '#d6d4c2', throat: '#9eb87d',
              vein: 'rgba(176,194,152,0.38)', curl: 0.22 + layer * 0.08, dew: (layer === 1 && i % 2 === 0),
              sparkColor: ['#ffffff', '#f4efe2', '#d2e6b8', '#ffe4b8'][i % 4],
              detachOrder: (1 - layer) * 0.35 + (i / 6) * 0.65
            });
          }
        }
      } else if (speciesIdx === 3) {
        // 3: JULIET CHAMPAGNE ENGLISH GARDEN ROSE — 30 Sculpted Concentric Ruffled Spiral Petals!
        const ga = 2.3999632;
        for (let i = 29; i >= 0; i--) {
          const u = i / 29; // 1 = outer alabaster petals -> 0 = warm apricot core
          const a = i * ga;
          const cols = u > 0.62
            ? { hi: '#fffcf6', mid: '#f4e0cf', deep: '#c99382', throat: '#b57b6c' }
            : (u > 0.28 ? { hi: '#fdf0e2', mid: '#e6b29a', deep: '#ad665d', throat: '#985049' }
              : { hi: '#f5d2b8', mid: '#d48573', deep: '#8c433e', throat: '#73312e' });
          petals.push({
            idx: 29 - i, shape: 'rose', a, u, layer: Math.floor((1 - u) * 5),
            w: 0.22 + u * 0.36, h: 0.28 + u * 0.44,
            ...cols, vein: 'rgba(255,250,242,0.22)', curl: 0.16 + u * 0.24, dew: (i === 28 || i === 23),
            sparkColor: ['#fff9ef', '#f2cdb8', '#de9b86', '#ffe4a8'][i % 4],
            detachOrder: (1 - u) * 1.15 // Outer petals peel off first, spiraling beautifully inward!
          });
        }
      } else if (speciesIdx === 4) {
        // 4: SOMEI-YOSHINO SAKURA BRANCH — 20 Delicate Notched Shell-Pink Petals Across 4 Blossoms!
        const clusters = [
          { bx: -0.60, by:  0.26, sc: 0.56, brot: -0.25, grp: 0 },
          { bx:  0.48, by: -0.34, sc: 0.62, brot:  0.34, grp: 1 },
          { bx: -0.18, by: -0.44, sc: 0.52, brot: -0.12, grp: 2 },
          { bx:  0.06, by:  0.08, sc: 0.80, brot:  0.06, grp: 3 }
        ];
        let idx = 0;
        clusters.forEach(cl => {
          for (let j = 0; j < 5; j++) {
            const a = (j / 5) * Math.PI * 2 - Math.PI * 0.5;
            petals.push({
              idx: idx++, shape: 'sakura', bx: cl.bx, by: cl.by, bsc: cl.sc, brot: cl.brot,
              a, layer: cl.grp, w: 0.50, h: 1.00,
              hi: '#ffffff', mid: '#f8dde6', deep: '#d699ad', throat: '#c46c84',
              vein: 'rgba(255,255,255,0.44)', curl: 0.14, dew: (cl.grp === 3 && j % 2 === 0),
              sparkColor: ['#ffffff', '#fce4ec', '#f2b8cb', '#ffeab8'][idx % 4],
              detachOrder: cl.grp * 0.22 + j * 0.11
            });
          }
        });
      } else {
        // 5: ENDLESS SUMMER MIST-BLUE HYDRANGEA — 24 Individual Sculpted 4-Sepal Floret Petals!
        const ga = 2.3999632;
        for (let i = 23; i >= 0; i--) {
          const u = i / 23, a = i * ga + 0.4;
          const isLilac = (i % 4 === 0);
          petals.push({
            idx: 23 - i, shape: 'hydrangea', a, u, layer: Math.floor((1 - u) * 4),
            w: 0.26 + (1 - u) * 0.08, h: 0.30 + (1 - u) * 0.08,
            hi: u < 0.35 ? '#f2f8ff' : (isLilac ? '#e0daf4' : '#cce2f8'),
            mid: isLilac ? '#9a93c8' : '#7ea8d8',
            deep: isLilac ? '#5c5690' : '#43689c',
            throat: '#eaf0d8', vein: 'rgba(248,252,255,0.34)', curl: 0.14, dew: (i % 7 === 0),
            sparkColor: ['#f0f8ff', '#a8ccf2', '#c8c0ef', '#ffeab8'][i % 4],
            detachOrder: (1 - u) * 1.1
          });
        }
      }
      return petals;
    }

    // Compute exact screen-space position, rotation, and scale of ONE attached petal on the flower!
    computeAttachedPetalTransform(speciesIdx, p, cx, cy, R, bloom, t) {
      const breathe = Math.sin(t * 1.3 + p.idx * 0.7) * 0.018;
      if (speciesIdx === 0) {
        const rot = p.a * (0.42 + bloom * 0.78) + breathe;
        return {
          x: cx + p.ox * R * (0.65 + bloom * 0.55),
          y: cy + p.oy * R,
          w: p.w * R, h: p.h * R * (0.94 + bloom * 0.10),
          rot, scaleX: 1, curl: p.curl + bloom * 0.14
        };
      } else if (speciesIdx === 1) {
        const bx = cx + p.bx * R, by = cy + p.by * R, br = R * p.bsc;
        const spread = 0.86 + bloom * 0.28;
        const ang = p.a + p.brot + breathe;
        return {
          x: bx + Math.sin(ang) * p.dist * br * spread * 0.36,
          y: by - Math.cos(ang) * p.dist * br * spread * 0.36,
          w: p.w * br * 1.15, h: p.h * br * 1.35 * (0.92 + bloom * 0.16),
          rot: ang, scaleX: 1, curl: p.curl
        };
      } else if (speciesIdx === 2) {
        const openScale = 0.85 + bloom * 0.30;
        return {
          x: cx, y: cy,
          w: p.w * R, h: p.h * R * openScale,
          rot: p.a + Math.PI * 0.5 + breathe, scaleX: 1, curl: p.curl + bloom * 0.12
        };
      } else if (speciesIdx === 3) {
        const unfurl = 0.84 + bloom * 0.42;
        const dist = Math.pow(p.u, 0.88) * R * 0.56 * unfurl;
        const a = p.a + breathe;
        return {
          x: cx + Math.cos(a) * dist,
          y: cy + Math.sin(a) * dist * 0.88,
          w: p.w * R, h: p.h * R,
          rot: a + Math.PI * 0.5, scaleX: 1, curl: p.curl + bloom * 0.15
        };
      } else if (speciesIdx === 4) {
        const bx = cx + p.bx * R, by = cy + p.by * R, br = R * p.bsc * (0.88 + bloom * 0.22);
        return {
          x: bx, y: by,
          w: p.w * br, h: p.h * br,
          rot: p.a + p.brot + Math.PI * 0.5 + breathe, scaleX: 1, curl: p.curl
        };
      } else {
        const spread = 0.86 + bloom * 0.26;
        const dist = Math.sqrt(p.u) * R * 0.74 * spread;
        const a = p.a + breathe * 0.5;
        return {
          x: cx + Math.cos(a) * dist,
          y: cy + Math.sin(a) * dist * 0.88,
          w: p.w * R * 1.12, h: p.h * R * 1.12,
          rot: p.a * 0.7, scaleX: 1, curl: p.curl
        };
      }
    }

    // Draw background calyx, cherry branch, or leaves behind the individual petals!
    drawFlowerBaseAnatomy(ctx, speciesIdx, cx, cy, R, bloom, t, alpha = 1) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= alpha;
      if (speciesIdx === 0) {
        // Tulip receptacle base cup
        ctx.fillStyle = '#335c47';
        ctx.beginPath(); ctx.ellipse(0, R * 0.42, R * 0.22, R * 0.11, 0, 0, Math.PI * 2); ctx.fill();
      } else if (speciesIdx === 1) {
        ctx.fillStyle = '#254c37';
        ctx.beginPath(); ctx.ellipse(-R * 0.56, R * 0.42, R * 0.42, R * 0.24, -0.5, 0, Math.PI * 2);
        ctx.ellipse(R * 0.58, R * 0.36, R * 0.40, R * 0.22, 0.55, 0, Math.PI * 2); ctx.fill();
      } else if (speciesIdx === 3) {
        ctx.fillStyle = '#2f593e';
        for (let s = 0; s < 5; s++) {
          ctx.save(); ctx.rotate((s / 5) * Math.PI * 2 + 0.25);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(R * 0.22, -R * 0.90, 0, -R * 1.12); ctx.quadraticCurveTo(-R * 0.22, -R * 0.90, 0, 0); ctx.fill();
          ctx.restore();
        }
      } else if (speciesIdx === 4) {
        ctx.strokeStyle = '#4a302d'; ctx.lineWidth = Math.max(2.6, R * 0.075); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-R * 1.08, R * 0.65); ctx.quadraticCurveTo(-R * 0.12, R * 0.18, R * 0.98, -R * 0.25); ctx.stroke();
        ctx.lineWidth = Math.max(1.6, R * 0.045);
        ctx.beginPath(); ctx.moveTo(-R * 0.18, R * 0.26); ctx.quadraticCurveTo(R * 0.12, -R * 0.08, R * 0.38, -R * 0.52); ctx.stroke();
      } else if (speciesIdx === 5) {
        ctx.fillStyle = '#254c3a';
        ctx.beginPath(); ctx.ellipse(-R * 0.68, R * 0.52, R * 0.46, R * 0.26, -0.45, 0, Math.PI * 2);
        ctx.ellipse(R * 0.68, R * 0.48, R * 0.46, R * 0.26, 0.45, 0, Math.PI * 2); ctx.fill();
        const cg = ctx.createRadialGradient(0, 0, R * 0.1, 0, 0, R * 0.90);
        cg.addColorStop(0, 'rgba(30, 48, 84, 0.72)'); cg.addColorStop(1, 'rgba(30, 48, 84, 0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, R * 0.90, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Draw realistic stamens, anthers & golden pistil (visibly exposed as petals peel off!)
    drawFlowerTopStamens(ctx, speciesIdx, cx, cy, R, bloom, alpha = 1) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= alpha;
      if (speciesIdx === 0) {
        for (let s = -2; s <= 2; s++) {
          const ax = s * R * 0.11, ay = -R * (0.12 + (2 - Math.abs(s)) * 0.08);
          ctx.strokeStyle = '#d6ca9c'; ctx.lineWidth = Math.max(1.2, R * 0.025);
          ctx.beginPath(); ctx.moveTo(0, R * 0.30); ctx.quadraticCurveTo(ax * 0.6, R * 0.08, ax, ay); ctx.stroke();
          ctx.fillStyle = '#4a3328'; ctx.beginPath(); ctx.ellipse(ax, ay, R * 0.042, R * 0.088, s * 0.14, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#c5d698'; ctx.beginPath(); ctx.arc(0, R * 0.04, R * 0.075, 0, Math.PI * 2); ctx.fill();
      } else if (speciesIdx === 1) {
        [[-0.52, 0.16, 0.58], [0.50, 0.10, 0.60], [0, -0.14, 0.86]].forEach(([ox, oy, sc]) => {
          const r = R * sc;
          const tg = ctx.createRadialGradient(ox * R, oy * R, 1, ox * R, oy * R, r * 0.22);
          tg.addColorStop(0, '#fff7d6'); tg.addColorStop(0.55, '#e6c57a'); tg.addColorStop(1, 'rgba(120,88,168,0)');
          ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(ox * R, oy * R, r * 0.22, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#c88c28'; ctx.beginPath(); ctx.arc(ox * R, oy * R, r * 0.068, 0, Math.PI * 2); ctx.fill();
        });
      } else if (speciesIdx === 2) {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + 0.32, sl = R * (0.46 + bloom * 0.14);
          const ax = Math.cos(a) * sl, ay = Math.sin(a) * sl;
          ctx.strokeStyle = '#d6e5ba'; ctx.lineWidth = Math.max(1.1, R * 0.022); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ax * 0.55, ay * 0.55 - R * 0.06, ax, ay); ctx.stroke();
          ctx.fillStyle = '#a85224'; ctx.beginPath(); ctx.ellipse(ax, ay, R * 0.088, R * 0.038, a + 0.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#dc813b'; ctx.beginPath(); ctx.ellipse(ax - R * 0.015, ay - R * 0.01, R * 0.052, R * 0.02, a + 0.4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#b4cc8e'; ctx.beginPath(); ctx.arc(0, 0, R * 0.072, 0, Math.PI * 2); ctx.fill();
      } else if (speciesIdx === 4) {
        [[-0.60, 0.26, 0.56], [0.48, -0.34, 0.62], [-0.18, -0.44, 0.52], [0.06, 0.08, 0.80]].forEach(([ox, oy, sc]) => {
          const bx = ox * R, by = oy * R, br = R * sc;
          for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2, len = br * (0.28 + (i % 2) * 0.11);
            const sx = bx + Math.cos(a) * len, sy = by + Math.sin(a) * len;
            ctx.strokeStyle = 'rgba(224,152,174,0.82)'; ctx.lineWidth = Math.max(0.6, br * 0.014);
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(sx, sy); ctx.stroke();
            ctx.fillStyle = '#ebd08a'; ctx.beginPath(); ctx.arc(sx, sy, Math.max(1.0, br * 0.036), 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#b45872'; ctx.beginPath(); ctx.arc(bx, by, br * 0.075, 0, Math.PI * 2); ctx.fill();
        });
      } else if (speciesIdx === 3) {
        ctx.fillStyle = '#d48573'; ctx.beginPath(); ctx.arc(0, 0, R * 0.09, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    /* ----------------------------------------------------------------------
     * HYPER-DETAILED SINGLE 3D SCULPTED PETAL RENDERER (Vector 2K Precision!)
     * Used BOTH when the petal is attached on the flower AND as it detaches,
     * drifts/tumbles irregularly across the screen, and charges to explode!
     * ---------------------------------------------------------------------- */
    drawSculptedPetal(ctx, x, y, w, h, rot, p, scaleX = 1.0, curl = 0.2, hasDew = false, chargeGlow = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(scaleX, 1);

      // Luminous pre-explosion golden-silk charge aura right before this petal bursts!
      if (chargeGlow > 0.02) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const gr = Math.max(w, h) * (1.1 + chargeGlow * 0.8);
        const cg = ctx.createRadialGradient(0, -h * 0.4, 2, 0, -h * 0.4, gr);
        cg.addColorStop(0, `rgba(255, 250, 224, ${(chargeGlow * 0.82).toFixed(2)})`);
        cg.addColorStop(0.5, `rgba(255, 220, 156, ${(chargeGlow * 0.36).toFixed(2)})`);
        cg.addColorStop(1, 'rgba(255, 200, 120, 0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, -h * 0.4, gr, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      if (p.shape === 'hydrangea') {
        // Hydrangea individual 4-sepal sculpted floret unit (fast layered depth shadow, zero slow shadowBlur!)
        const fr = Math.max(w, h) * 0.88;
        ctx.save(); ctx.translate(fr * 0.08, fr * 0.10); ctx.fillStyle = 'rgba(10, 14, 28, 0.26)';
        ctx.beginPath(); ctx.arc(0, 0, fr * 0.96, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        for (let q = 0; q < 4; q++) {
          ctx.rotate(Math.PI * 0.5);
          const g = ctx.createRadialGradient(0, -fr * 0.5, 1, 0, -fr * 0.55, fr * 0.92);
          g.addColorStop(0, p.hi); g.addColorStop(0.62, p.mid); g.addColorStop(1, p.deep);
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.ellipse(0, -fr * 0.58, fr * 0.50, fr * 0.58, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(250, 253, 255, 0.46)'; ctx.lineWidth = Math.max(0.6, fr * 0.04); ctx.stroke();
        }
        ctx.fillStyle = p.throat; ctx.beginPath(); ctx.arc(0, 0, fr * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return;
      }

      // Build species-authentic sculpted organic petal contour (origin = petal stem attachment!)
      const tracePetalPath = () => {
        ctx.beginPath();
        if (p.shape === 'tulip') {
          ctx.moveTo(0, h * 0.08);
          ctx.bezierCurveTo(-w * 0.92, -h * 0.10, -w * 1.02, -h * 0.70, -w * 0.28, -h * 0.98);
          ctx.quadraticCurveTo(0, -h * 1.06, w * 0.28, -h * 0.98);
          ctx.bezierCurveTo(w * 1.02, -h * 0.70, w * 0.92, -h * 0.10, 0, h * 0.08);
        } else if (p.shape === 'lily') {
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-w * 1.12, -h * 0.26, -w * 0.96, -h * 0.74, 0, -h);
          ctx.bezierCurveTo(w * 0.96, -h * 0.74, w * 1.12, -h * 0.26, 0, 0);
        } else if (p.shape === 'sakura') {
          ctx.moveTo(0, -h * 0.04);
          ctx.bezierCurveTo(-w, -h * 0.30, -w * 1.04, -h * 0.80, -w * 0.26, -h);
          ctx.lineTo(0, -h * 0.84); // Crisp authentic Yoshino cherry notch!
          ctx.lineTo(w * 0.26, -h);
          ctx.bezierCurveTo(w * 1.04, -h * 0.80, w, -h * 0.30, 0, -h * 0.04);
        } else if (p.shape === 'violet') {
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-w * 0.95, -h * 0.14, -w * 1.08, -h * 0.82, -w * 0.22, -h * 0.98);
          ctx.quadraticCurveTo(0, -h * 1.04, w * 0.22, -h * 0.98);
          ctx.bezierCurveTo(w * 1.08, -h * 0.82, w * 0.95, -h * 0.14, 0, 0);
        } else {
          // Ruffled English garden champagne rose petal
          ctx.moveTo(0, h * 0.22);
          ctx.bezierCurveTo(-w, h * 0.04, -w * 1.14, -h * 0.72, -w * 0.34, -h * 0.94);
          ctx.quadraticCurveTo(0, -h * (0.82 + curl * 0.2), w * 0.34, -h * 0.94);
          ctx.bezierCurveTo(w * 1.14, -h * 0.72, w, h * 0.04, 0, h * 0.22);
        }
        ctx.closePath();
      };

      // Fast, museum-crisp offset depth shadow beneath each individual petal (6x faster than Gaussian shadowBlur at 2K!)
      ctx.save();
      ctx.translate(w * 0.06, h * 0.045);
      tracePetalPath();
      ctx.fillStyle = 'rgba(14, 8, 22, 0.25)';
      ctx.fill();
      ctx.restore();

      tracePetalPath();

      // Multi-stop realistic botanical subsurface gradient (translucent backlit tip -> silky body -> throat!)
      const g = ctx.createLinearGradient(0, -h, 0, h * 0.12);
      if (p.shape === 'lily' || p.shape === 'sakura') {
        g.addColorStop(0, p.hi);
        g.addColorStop(0.45, p.mid);
        g.addColorStop(0.84, p.deep);
        g.addColorStop(1, p.throat);
      } else {
        g.addColorStop(0, chargeGlow > 0.2 ? '#ffffff' : p.hi);
        g.addColorStop(0.34, p.mid);
        g.addColorStop(0.82, p.deep);
        g.addColorStop(1, p.throat);
      }
      ctx.fillStyle = g;
      ctx.fill();

      // Clipped fine branching botanical vascular veining + subtle silk sheen strictly INSIDE the petal!
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = p.vein;
      ctx.lineWidth = Math.max(0.6, Math.min(w, h) * 0.022);
      for (let v = -3; v <= 3; v++) {
        const u = v / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(u * w * 0.45, -h * 0.44, u * w * 0.64, -h * 0.90);
        ctx.stroke();
      }
      // Delicate central midrib ridge highlight + curved silky backlit specular highlight!
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = Math.max(0.7, Math.min(w, h) * 0.024);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h * 0.86); ctx.stroke();
      const hl = ctx.createRadialGradient(-w * 0.32, -h * 0.68, 1, -w * 0.25, -h * 0.62, w * 0.85);
      hl.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
      hl.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = hl; ctx.fillRect(-w * 1.2, -h * 1.1, w * 2.4, h * 1.4);
      ctx.restore();

      // Paper-thin luminous backlit edge outline
      ctx.strokeStyle = chargeGlow > 0.1 ? `rgba(255, 248, 212, ${(0.55 + chargeGlow * 0.45).toFixed(2)})` : 'rgba(255, 252, 248, 0.46)';
      ctx.lineWidth = Math.max(0.7, Math.min(w, h) * 0.026);
      ctx.stroke();

      // Optional sparkling crystal dewdrop resting on the silk petal!
      if (hasDew && h > 28) {
        const dx = w * 0.26, dy = -h * 0.56, dr = Math.max(1.8, h * 0.036);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath(); ctx.arc(dx, dy, dr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(180, 220, 255, 0.35)';
        ctx.beginPath(); ctx.arc(dx + dr * 0.3, dy + dr * 0.4, dr * 0.55, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    /* ----------------------------------------------------------------------
     * LUMINOUS FLOATING WATER LOTUS LANTERNS (发光花莲 · Layer 02 Arctic Sea!)
     * ---------------------------------------------------------------------- */
    buildLotusLanternSprites() {
      const palettes = [
        ['#fff8e2', '#ffb8cf', '#e85b8e', '#fff0a6'], // Warm pearlescent pink-gold lotus
        ['#ffffff', '#ffe4a8', '#f09c3e', '#fff6cc'], // Golden candlelight lotus
        ['#ffffff', '#c8f0ff', '#62b8e8', '#fff4c4']  // Jade-moonlight lotus
      ];
      palettes.forEach(([hi, mid, edge, core]) => {
        const c = makeCanvas(128, 96), ctx = c.getContext('2d'), cx = 64, cy = 58;

        // Warm radiant reflection aura on surrounding water
        const aura = ctx.createRadialGradient(cx, cy - 6, 4, cx, cy - 2, 56);
        aura.addColorStop(0, 'rgba(255, 238, 178, 0.72)');
        aura.addColorStop(0.45, edge + '48');
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aura; ctx.beginPath(); ctx.ellipse(cx, cy - 2, 56, 38, 0, 0, Math.PI * 2); ctx.fill();

        // Emerald floating lily pad base
        const padG = ctx.createRadialGradient(cx, cy + 4, 4, cx, cy + 6, 42);
        padG.addColorStop(0, '#2a825c'); padG.addColorStop(1, '#0c3326');
        ctx.fillStyle = padG;
        ctx.beginPath(); ctx.ellipse(cx, cy + 6, 42, 13, 0, 0.15, Math.PI * 2 - 0.15); ctx.lineTo(cx, cy + 6); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(130, 230, 180, 0.35)'; ctx.lineWidth = 1; ctx.stroke();

        // Outer ring of wide cupped lotus petals (7 petals curving outward)
        for (let i = -3; i <= 3; i++) {
          const ang = i * 0.42;
          ctx.save(); ctx.translate(cx + i * 7, cy + 2); ctx.rotate(ang);
          const pg = ctx.createLinearGradient(0, -28, 0, 6);
          pg.addColorStop(0, hi); pg.addColorStop(0.55, mid); pg.addColorStop(1, edge);
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.moveTo(0, 6); ctx.bezierCurveTo(-11, -2, -10, -20, 0, -28); ctx.bezierCurveTo(10, -20, 11, -2, 0, 6); ctx.fill();
          ctx.strokeStyle = 'rgba(255, 250, 240, 0.65)'; ctx.lineWidth = 0.9; ctx.stroke();
          ctx.restore();
        }
        // Inner upright glowing lotus petals cradling the candle flame!
        for (let i = -2; i <= 2; i++) {
          const ang = i * 0.28;
          ctx.save(); ctx.translate(cx + i * 4.5, cy + 1); ctx.rotate(ang);
          const pg = ctx.createLinearGradient(0, -34, 0, 4);
          pg.addColorStop(0, '#ffffff'); pg.addColorStop(0.45, hi); pg.addColorStop(1, mid);
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(-8.5, -4, -8, -24, 0, -33); ctx.bezierCurveTo(8, -24, 8.5, -4, 0, 4); ctx.fill();
          ctx.restore();
        }
        // Incandescent warm lantern core light inside the lotus heart!
        const cg = ctx.createRadialGradient(cx, cy - 10, 1, cx, cy - 10, 18);
        cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.45, core); cg.addColorStop(1, 'rgba(255, 220, 120, 0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy - 10, 18, 0, Math.PI * 2); ctx.fill();
        this.lotusLanterns.push(c);
      });
    }

    /* ----------------------------------------------------------------------
     * HARMONIOUS LUMINOUS MICRO-SPHERES (新小圆球碎片 for Tree Shatter!)
     * ---------------------------------------------------------------------- */
    buildGlassOrbSprites() {
      const cols = [
        ['#ffffff', '#ffe9a8', '#c68420'], // Champagne gold orb
        ['#ffffff', '#d8f4ff', '#4b9cd8'], // Frost crystal orb
        ['#ffffff', '#ffdbe8', '#d65c88'], // Pearl blush orb
        ['#ffffff', '#c6ffe8', '#229a70'], // Aurora mint orb
        ['#ffffff', '#e6d8ff', '#7b52c9'], // Starlight lavender orb
        ['#ffffff', '#fff5e4', '#b89f78']  // Warm ivory pearl orb
      ];
      cols.forEach(([hi, mid, deep]) => {
        const c = makeCanvas(56, 56), ctx = c.getContext('2d'), cx = 28, cy = 28, r = 18;
        // Soft jewel halo
        const hg = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, 27);
        hg.addColorStop(0, mid + '88'); hg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(cx, cy, 27, 0, Math.PI * 2); ctx.fill();
        // Smooth 3D blown-crystal sphere shading
        const g = ctx.createRadialGradient(cx - 6, cy - 7, 2, cx, cy, r);
        g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, deep);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath(); ctx.ellipse(cx - 6, cy - 7, 5, 3, -0.6, 0, Math.PI * 2); ctx.fill();
        this.glassOrbs.push(c);
      });
    }

    /* ----------------------------------------------------------------------
     * MINIMALIST APPLE-STYLE LUMINOUS CRESCENT MOON (Pure, Clean, Serene!)
     * Crisp ivory-silver waxing crescent carved transparently with subtle
     * pearlescent rim sheen & zero dark blotches.
     * ---------------------------------------------------------------------- */
    buildHyperDetailedMoon() {
      const S = 240;
      const c = makeCanvas(S, S);
      const ctx = c.getContext('2d');
      const cx = S * 0.5, cy = S * 0.5, R = 82;

      // Pure luminous pearlescent ivory-silver disc
      const mg = ctx.createRadialGradient(cx + R * 0.32, cy - R * 0.22, 6, cx, cy, R);
      mg.addColorStop(0, '#ffffff');
      mg.addColorStop(0.52, '#fff9eb');
      mg.addColorStop(0.86, '#efe2c6');
      mg.addColorStop(1, '#d9c8a5');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Carve clean transparent crescent silhouette (subtle, serene, razor-sharp!)
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(cx - R * 0.44, cy - R * 0.16, R * 0.88, 0, Math.PI * 2);
      ctx.fill();

      // Whisper-soft translucent silver-blue earthshine veil (only 5% — barely there!)
      ctx.globalCompositeOperation = 'destination-over';
      const eg = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
      eg.addColorStop(0, 'rgba(190, 214, 255, 0.045)');
      eg.addColorStop(0.92, 'rgba(190, 214, 255, 0.065)');
      eg.addColorStop(1, 'rgba(190, 214, 255, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      this.moonCanvas = c;
    }

    /* ----------------------------------------------------------------------
     * HYPER-DETAILED 3D EARTH SPHERE (For Lunar Highlands Earthrise Portal!)
     * ---------------------------------------------------------------------- */
    buildHyperDetailedEarth() {
      const S = 220;
      const c = makeCanvas(S, S);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(S, S);
      const data = img.data;
      const R = 92, cx = S * 0.5, cy = S * 0.5;
      const lx = -0.68, ly = -0.26, lz = 0.68;

      for (let py = 0; py < S; py++) {
        const ny = (py - cy) / R;
        for (let px = 0; px < S; px++) {
          const nx = (px - cx) / R;
          const r2 = nx * nx + ny * ny;
          if (r2 >= 1) continue;
          const nz = Math.sqrt(1 - r2);
          const edge = Math.min(1, (1 - Math.sqrt(r2)) * R * 0.9);

          const landNoise = fbm(nx * 2.8 + 4.4, ny * 2.8 + 1.9, 5);
          const cloudNoise = fbm(nx * 4.5 + 9.2, ny * 3.4 - 1.5, 4);
          const isIce = Math.abs(ny) > 0.78 + (landNoise - 0.5) * 0.18;
          const isLand = !isIce && landNoise > 0.53;

          let r, g, b;
          if (isIce) { r = 235; g = 246; b = 255; }
          else if (isLand) {
            const arid = Math.max(0, Math.min(1, (landNoise - 0.58) * 4));
            r = 46 + arid * 126;
            g = 112 + arid * 54;
            b = 62 + arid * 38;
          } else {
            const shallow = Math.max(0, (landNoise - 0.44) * 5);
            r = 14 + shallow * 24;
            g = 62 + shallow * 76;
            b = 148 + shallow * 65;
          }

          // Swirling luminous white atmospheric clouds
          const cloud = Math.max(0, (cloudNoise - 0.52) * 2.5);
          r = r * (1 - cloud) + 248 * cloud;
          g = g * (1 - cloud) + 252 * cloud;
          b = b * (1 - cloud) + 255 * cloud;

          const sun = Math.max(0, nx * lx + ny * ly + nz * lz);
          const lit = Math.pow(sun, 0.72) * 1.12;
          // Rayleigh scattering blue atmospheric rim glow
          const fresnel = Math.pow(1 - nz, 2.6) * (0.22 + 0.85 * sun);

          const idx = (py * S + px) * 4;
          data[idx]     = Math.min(255, r * lit + fresnel * 92 + 6);
          data[idx + 1] = Math.min(255, g * lit + fresnel * 175 + 14);
          data[idx + 2] = Math.min(255, b * lit + fresnel * 255 + 32);
          data[idx + 3] = Math.round(edge * (0.28 + 0.72 * Math.min(1, sun * 3.2 + fresnel)) * 255);
        }
      }
      ctx.putImageData(img, 0, 0);
      this.earthCanvas = c;
    }

    buildStaticSprites() {
      // 8 Museum-Grade Blown-Glass Baubles (with gold filigree & glossy window speculars)
      const palette = {
        ruby:     ['#ff909e', '#d9223c', '#690917', '#ff5972'],
        gold:     ['#fff8d6', '#e8b44c', '#7a4d0e', '#ffdd88'],
        emerald:  ['#92f5c9', '#168557', '#063320', '#54d49e'],
        pearl:    ['#ffffff', '#ebe3d8', '#8c8070', '#fff9ee'],
        sapphire: ['#a2d8ff', '#2264bf', '#0a214f', '#6cb3ff'],
        rosegold: ['#ffefe9', '#e09188', '#753838', '#ffc4bc'],
        ice:      ['#ffffff', '#8ed9fa', '#266a94', '#d6f5ff'],
        plum:     ['#f4ace3', '#91307a', '#3b0c31', '#d972c4']
      };
      for (const [key, cols] of Object.entries(palette)) {
        this.baubles[key] = this.createBaubleSprite(cols);
      }

      // Specialty Handcrafted Ornaments (Upgraded Detail + Faceted Crystal Teardrop!)
      this.specials.snowflake = this.createSnowflakeOrnament();
      this.specials.bell = this.createDetailedBellOrnament();
      this.specials.bow = this.createBowOrnament();
      this.specials.candy = this.createCandyCaneOrnament();
      this.specials.lantern = this.createLanternOrnament();
      this.specials.pinecone = this.createPineconeOrnament();
      this.specials.holly = this.createHollyOrnament();
      this.specials.crystal = this.createCrystalDropOrnament();

      // Plush 3D Snow Cushions (sit on branches and detach/fall when clicked!)
      for (let i = 0; i < 4; i++) {
        this.snowCushions.push(this.createSnowCushionSprite(i));
      }

      // Glistening Translucent Crystal Icicles
      for (let i = 0; i < 3; i++) {
        this.icicles.push(this.createIcicleSprite(i));
      }

      // Optical Lens Glow Sprites
      const glowColors = {
        gold:   ['rgba(255,253,238,1)', 'rgba(255,218,124,0.68)', 'rgba(255,168,60,0.14)', 'rgba(255,140,40,0)'],
        warm:   ['rgba(255,245,220,1)', 'rgba(255,180,96,0.62)',  'rgba(255,120,52,0.12)', 'rgba(255,100,40,0)'],
        ice:    ['rgba(255,255,255,1)', 'rgba(155,230,255,0.66)', 'rgba(84,170,255,0.15)', 'rgba(60,140,255,0)'],
        rose:   ['rgba(255,248,250,1)', 'rgba(255,166,194,0.62)', 'rgba(224,96,154,0.14)', 'rgba(190,60,130,0)'],
        mint:   ['rgba(244,255,250,1)', 'rgba(116,245,204,0.62)', 'rgba(42,200,168,0.14)', 'rgba(20,160,140,0)'],
        violet: ['rgba(250,244,255,1)', 'rgba(192,152,255,0.62)', 'rgba(130,86,238,0.14)', 'rgba(90,50,200,0)']
      };
      for (const [k, stops] of Object.entries(glowColors)) {
        this.glows[k] = this.createGlowSprite(stops);
      }

      // Falling Crystalline Snowflakes
      for (let i = 0; i < 3; i++) {
        this.snowflakes.push(this.createFallingSnowflake(i));
      }

      // Foreground Bokeh Snow
      const bc = makeCanvas(64, 64);
      const bctx = bc.getContext('2d');
      const bg = bctx.createRadialGradient(32, 32, 4, 32, 32, 30);
      bg.addColorStop(0, 'rgba(255, 253, 245, 0.78)');
      bg.addColorStop(0.55, 'rgba(232, 244, 255, 0.36)');
      bg.addColorStop(0.85, 'rgba(210, 232, 255, 0.12)');
      bg.addColorStop(1, 'rgba(210, 232, 255, 0)');
      bctx.fillStyle = bg;
      bctx.fillRect(0, 0, 64, 64);
      this.bokehSnow = bc;

      // Companion Snow-Laden Alpine Pine Silhouette Sprite (for scenic winter forest edges)
      this.bgPineSprite = this.createSnowyBgPine();
    }

    buildThemeSprites(theme) {
      this.pineSprites = [];
      this.heavySnowPineSprites = [];
      const shades = [
        [theme.pineDeep, theme.pineMid, 0.22],
        [theme.pineMid, theme.pineLight, 0.55],
        [theme.pineMid, theme.pineLight, 0.92]
      ];
      for (let v = 0; v < 6; v++) {
        const [darkC, lightC, frostAmt] = shades[v % 3];
        this.pineSprites.push(this.createPineFrondSprite(darkC, lightC, theme.pineFrost, frostAmt, v, false));
        this.heavySnowPineSprites.push(this.createPineFrondSprite(darkC, lightC, '#f4faff', 1.0, v + 20, true));
      }
    }

    createPineFrondSprite(darkCol, lightCol, frostCol, frostAmt, seed, heavyFlocked) {
      const c = makeCanvas(104, 104);
      const ctx = c.getContext('2d');
      const cx = 52, cy = 52;

      const coreG = ctx.createRadialGradient(cx, cy + 5, 3, cx, cy + 5, 38);
      coreG.addColorStop(0, darkCol);
      coreG.addColorStop(0.68, darkCol + 'cc');
      coreG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreG;
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 38, 0, Math.PI * 2);
      ctx.fill();

      let s = 1337 + seed * 113;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

      // Fine radiating botanical spruce needles (54 delicate strokes!)
      const needleCount = 54;
      for (let i = 0; i < needleCount; i++) {
        const a = (i / needleCount) * Math.PI * 2 + (rnd() - 0.5) * 0.20;
        const len = 20 + rnd() * 27;
        const droop = Math.sin(a) > 0 ? 5.5 : -1.5;
        const x1 = cx + Math.cos(a) * (3 + rnd() * 6);
        const y1 = cy + Math.sin(a) * (3 + rnd() * 5);
        const x2 = cx + Math.cos(a) * len;
        const y2 = cy + Math.sin(a) * (len * 0.82) + droop;

        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, darkCol);
        g.addColorStop(heavyFlocked ? 0.45 : 0.68, lightCol);
        if (heavyFlocked || (Math.sin(a) < 0.25 && rnd() < frostAmt)) {
          g.addColorStop(1, frostCol);
        } else {
          g.addColorStop(1, lightCol);
        }
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.45 + rnd() * 1.35;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Plush snow frosting draped over upper spruce bough
      if (heavyFlocked || frostAmt > 0.35) {
        const alpha = heavyFlocked ? 0.92 : 0.46 * frostAmt;
        const fg = ctx.createRadialGradient(cx, cy - 11, 3, cx, cy - 8, heavyFlocked ? 32 : 24);
        fg.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(2)})`);
        fg.addColorStop(0.58, `rgba(220, 238, 254, ${(alpha * 0.65).toFixed(2)})`);
        fg.addColorStop(1, 'rgba(200, 224, 248, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 9, heavyFlocked ? 30 : 22, heavyFlocked ? 15 : 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      return c;
    }

    createSnowCushionSprite(variant) {
      const c = makeCanvas(84, 52);
      const ctx = c.getContext('2d');
      const cx = 42, cy = 28;
      // Soft sculpted plush snow pillow resting atop a pine branch
      const g = ctx.createLinearGradient(cx, 8, cx, 44);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.55, '#ebf4ff');
      g.addColorStop(0.86, '#b8d1ea');
      g.addColorStop(1, 'rgba(128, 158, 194, 0.35)');
      ctx.fillStyle = g;
      ctx.beginPath();
      const w = 31 + (variant % 2) * 5;
      const h = 13 + (variant % 3) * 2;
      ctx.moveTo(cx - w, cy + 4);
      ctx.bezierCurveTo(cx - w * 0.85, cy - h * 1.1, cx - w * 0.2, cy - h * 1.45, cx + 2, cy - h * 0.95);
      ctx.bezierCurveTo(cx + w * 0.45, cy - h * 1.35, cx + w * 0.92, cy - h * 0.6, cx + w, cy + 4);
      ctx.quadraticCurveTo(cx + w * 0.35, cy + 12, cx, cy + 8);
      ctx.quadraticCurveTo(cx - w * 0.42, cy + 13, cx - w, cy + 4);
      ctx.closePath();
      ctx.fill();

      // Tiny sparkling snow glint highlights on crest
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(cx - 10 + variant * 4, cy - 5, 2.2, 0, Math.PI * 2);
      ctx.arc(cx + 8 - variant * 2, cy - 3, 1.6, 0, Math.PI * 2);
      ctx.fill();
      return c;
    }

    createIcicleSprite(variant) {
      const c = makeCanvas(44, 68);
      const ctx = c.getContext('2d');
      const drops = variant === 0
        ? [[14, 24], [22, 46], [30, 28]]
        : (variant === 1 ? [[16, 38], [27, 26]] : [[12, 20], [21, 52], [31, 34]]);
      drops.forEach(([x, len]) => {
        const g = ctx.createLinearGradient(x - 4, 6, x + 4, 6 + len);
        g.addColorStop(0, 'rgba(245, 252, 255, 0.92)');
        g.addColorStop(0.45, 'rgba(182, 228, 255, 0.72)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0.15)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - 4.5, 6);
        ctx.lineTo(x + 4.5, 6);
        ctx.lineTo(x + 0.6, 6 + len);
        ctx.lineTo(x - 0.6, 6 + len);
        ctx.closePath();
        ctx.fill();
        // Crisp specular highlight line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 1.4, 8);
        ctx.lineTo(x - 0.3, 6 + len * 0.72);
        ctx.stroke();
      });
      return c;
    }

    createBaubleSprite([hi, mid, dark, bounce]) {
      const c = makeCanvas(84, 94);
      const ctx = c.getContext('2d');
      const cx = 42, cy = 51, r = 28;

      ctx.strokeStyle = '#f4d082';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, 14, 5, 0, Math.PI * 2);
      ctx.stroke();

      const capG = ctx.createLinearGradient(cx - 9, 17, cx + 9, 25);
      capG.addColorStop(0, '#9e7023');
      capG.addColorStop(0.35, '#fff3c4');
      capG.addColorStop(0.65, '#dca646');
      capG.addColorStop(1, '#754d12');
      ctx.fillStyle = capG;
      ctx.beginPath();
      ctx.roundRect(cx - 8.5, 17, 17, 8.5, 3);
      ctx.fill();

      const g = ctx.createRadialGradient(cx - 10, cy - 11, 3, cx, cy, r);
      g.addColorStop(0, hi);
      g.addColorStop(0.38, mid);
      g.addColorStop(0.84, dark);
      g.addColorStop(1, bounce);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      // Ornate gold filigree band & embossed diamond dots
      ctx.strokeStyle = 'rgba(255, 236, 178, 0.36)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, r * 1.05, r * 0.32, -0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 240, 190, 0.42)';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.arc(cx + i * 10, cy + 6 - i * 1.4, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm candlelight lower bounce
      const bg = ctx.createRadialGradient(cx + 6, cy + 17, 2, cx + 4, cy + 17, 17);
      bg.addColorStop(0, 'rgba(255, 242, 202, 0.42)');
      bg.addColorStop(1, 'rgba(255, 242, 202, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 17, 17, 0, Math.PI * 2);
      ctx.fill();

      // Curved glass studio specular highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.beginPath();
      ctx.ellipse(cx - 10, cy - 11, 8, 4.4, -0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(cx - 16, cy - 1, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return c;
    }

    createDetailedBellOrnament() {
      const c = makeCanvas(92, 98);
      const ctx = c.getContext('2d');
      const cx = 46;

      // Top gold hanging ring
      ctx.strokeStyle = '#f5d280';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, 12, 5.5, 0, Math.PI * 2);
      ctx.stroke();

      // Sculpted antique brass bell body with rich metallic specular highlights
      const g = ctx.createLinearGradient(cx - 26, 20, cx + 28, 70);
      g.addColorStop(0, '#784c0e');
      g.addColorStop(0.24, '#ffe9a6');
      g.addColorStop(0.42, '#fff9de');
      g.addColorStop(0.64, '#df9f36');
      g.addColorStop(0.88, '#966114');
      g.addColorStop(1, '#5e3908');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, 20);
      ctx.bezierCurveTo(cx + 21, 22, cx + 22, 52, cx + 30, 66);
      ctx.quadraticCurveTo(cx, 75, cx - 30, 66);
      ctx.bezierCurveTo(cx - 22, 52, cx - 21, 22, cx, 20);
      ctx.fill();

      // Embossed decorative brass collar ribs
      ctx.strokeStyle = 'rgba(255, 248, 212, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 21, 56);
      ctx.quadraticCurveTo(cx, 62, cx + 21, 56);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(110, 68, 12, 0.55)';
      ctx.beginPath();
      ctx.moveTo(cx - 23, 59);
      ctx.quadraticCurveTo(cx, 65, cx + 23, 59);
      ctx.stroke();

      // Dark bell mouth & gleaming brass clapper ball
      ctx.fillStyle = '#4a2b05';
      ctx.beginPath();
      ctx.ellipse(cx, 67, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      const cg = ctx.createRadialGradient(cx - 2, 70, 1, cx, 72, 7.5);
      cg.addColorStop(0, '#fff7cc');
      cg.addColorStop(0.6, '#e0a53c');
      cg.addColorStop(1, '#784e10');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, 72, 6.8, 0, Math.PI * 2);
      ctx.fill();

      // Tiny evergreen holly leaves & crimson satin bow on bell crown
      ctx.fillStyle = '#196942';
      ctx.beginPath();
      ctx.ellipse(cx - 12, 22, 9, 4, -0.45, 0, Math.PI * 2);
      ctx.ellipse(cx + 12, 22, 9, 4, 0.45, 0, Math.PI * 2);
      ctx.fill();

      const bowG = ctx.createLinearGradient(cx - 16, 12, cx + 16, 26);
      bowG.addColorStop(0, '#f04258');
      bowG.addColorStop(0.5, '#c41e35');
      bowG.addColorStop(1, '#821020');
      ctx.fillStyle = bowG;
      ctx.beginPath();
      ctx.ellipse(cx - 9, 19, 9, 5.2, -0.32, 0, Math.PI * 2);
      ctx.ellipse(cx + 9, 19, 9, 5.2, 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffdf92';
      ctx.beginPath();
      ctx.arc(cx, 19, 3.8, 0, Math.PI * 2);
      ctx.fill();
      return c;
    }

    createPineconeOrnament() {
      const c = makeCanvas(64, 76);
      const ctx = c.getContext('2d');
      const cx = 32;
      for (let row = 0; row < 5; row++) {
        const y = 20 + row * 10;
        const count = row === 0 || row === 4 ? 2 : 3;
        const spread = row === 2 ? 15 : 11;
        for (let j = 0; j < count; j++) {
          const x = cx + (j - (count - 1) / 2) * spread;
          const g = ctx.createLinearGradient(x, y - 6, x, y + 8);
          g.addColorStop(0, '#59331a');
          g.addColorStop(0.75, '#8c5530');
          g.addColorStop(1, '#e8f3ff'); // Frosted snow-tipped pinecone scales!
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(x, y, 7.5, 6.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return c;
    }

    createHollyOrnament() {
      const c = makeCanvas(68, 68);
      const ctx = c.getContext('2d');
      const cx = 34, cy = 34;
      // 3 glossy evergreen leaves
      [-0.65, 0.65, 2.5].forEach(ang => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.fillStyle = '#18633e';
        ctx.beginPath();
        ctx.ellipse(12, 0, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3ca86e';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(2, 0); ctx.lineTo(22, 0);
        ctx.stroke();
        ctx.restore();
      });
      // Trio of crimson winter berries with white specular glints
      [[cx, cy - 3], [cx - 6, cy + 5], [cx + 6, cy + 5]].forEach(([bx, by]) => {
        ctx.fillStyle = '#d91e36';
        ctx.beginPath();
        ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath();
        ctx.arc(bx - 1.6, by - 1.6, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
      return c;
    }

    createCrystalDropOrnament() {
      const c = makeCanvas(64, 96);
      const ctx = c.getContext('2d');
      const cx = 32;
      ctx.strokeStyle = '#f2d084'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, 12, 4.5, 0, Math.PI * 2); ctx.stroke();
      const g = ctx.createLinearGradient(cx - 18, 22, cx + 18, 84);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.32, '#c8f0ff');
      g.addColorStop(0.68, '#7cc6f5');
      g.addColorStop(1, '#eef9ff');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, 18); ctx.lineTo(cx + 16, 48); ctx.lineTo(cx, 84); ctx.lineTo(cx - 16, 48);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, 18); ctx.lineTo(cx, 84); ctx.moveTo(cx - 16, 48); ctx.lineTo(cx + 16, 48); ctx.stroke();
      return c;
    }

    createSnowflakeOrnament() {
      const c = makeCanvas(80, 80);
      const ctx = c.getContext('2d');
      ctx.translate(40, 40);
      ctx.shadowColor = 'rgba(180, 235, 255, 0.85)';
      ctx.shadowBlur = 8;
      ctx.strokeStyle = '#eef9ff';
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -28); ctx.stroke();
        ctx.lineWidth = 1.6;
        for (const d of [11, 20]) {
          ctx.beginPath();
          ctx.moveTo(0, -d); ctx.lineTo(-7, -d - 5);
          ctx.moveTo(0, -d); ctx.lineTo(7, -d - 5);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
      return c;
    }

    createBowOrnament() {
      const c = makeCanvas(84, 80);
      const ctx = c.getContext('2d');
      const cx = 42, cy = 34;
      const g = ctx.createLinearGradient(12, 16, 72, 56);
      g.addColorStop(0, '#eb465b');
      g.addColorStop(0.5, '#b81d33');
      g.addColorStop(1, '#750d1c');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - 3, cy + 4); ctx.lineTo(cx - 18, cy + 34); ctx.lineTo(cx - 8, cy + 30); ctx.lineTo(cx - 2, cy + 36); ctx.lineTo(cx + 2, cy + 8);
      ctx.moveTo(cx + 3, cy + 4); ctx.lineTo(cx + 18, cy + 34); ctx.lineTo(cx + 8, cy + 30); ctx.lineTo(cx + 2, cy + 36); ctx.lineTo(cx - 2, cy + 8);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.bezierCurveTo(cx - 26, cy - 22, cx - 34, cy + 16, cx, cy + 5);
      ctx.bezierCurveTo(cx + 34, cy + 16, cx + 26, cy - 22, cx, cy);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 152, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#e8485e';
      ctx.beginPath(); ctx.arc(cx, cy + 2, 6.5, 0, Math.PI * 2); ctx.fill();
      return c;
    }

    createCandyCaneOrnament() {
      const c = makeCanvas(72, 88);
      const ctx = c.getContext('2d');
      ctx.lineCap = 'round';
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#fff9f2';
      ctx.beginPath();
      ctx.moveTo(42, 74); ctx.lineTo(42, 30); ctx.arc(31, 30, 11, 0, Math.PI, true); ctx.stroke();
      ctx.strokeStyle = '#d6283e';
      ctx.setLineDash([7, 8]);
      ctx.beginPath();
      ctx.moveTo(42, 74); ctx.lineTo(42, 30); ctx.arc(31, 30, 11, 0, Math.PI, true); ctx.stroke();
      ctx.setLineDash([]);
      return c;
    }

    createLanternOrnament() {
      const c = makeCanvas(80, 92);
      const ctx = c.getContext('2d');
      const cx = 40, cy = 48;
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 32);
      glow.addColorStop(0, 'rgba(255, 250, 224, 1)');
      glow.addColorStop(0.45, 'rgba(255, 204, 102, 0.72)');
      glow.addColorStop(1, 'rgba(255, 160, 50, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f3cb74';
      ctx.lineWidth = 2.4;
      ctx.fillStyle = 'rgba(255, 240, 188, 0.86)';
      ctx.beginPath();
      ctx.moveTo(cx, 20); ctx.lineTo(cx + 15, 36); ctx.lineTo(cx + 12, 64);
      ctx.lineTo(cx, 74); ctx.lineTo(cx - 12, 64); ctx.lineTo(cx - 15, 36); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
      return c;
    }

    createGlowSprite(stops) {
      const c = makeCanvas(64, 64);
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
      g.addColorStop(0, stops[0]);
      g.addColorStop(0.24, stops[1]);
      g.addColorStop(0.62, stops[2]);
      g.addColorStop(1, stops[3]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      return c;
    }

    createFallingSnowflake(variant) {
      const c = makeCanvas(40, 40);
      const ctx = c.getContext('2d');
      ctx.translate(20, 20);
      ctx.strokeStyle = 'rgba(240, 249, 255, 0.92)';
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -14); ctx.stroke();
        if (variant !== 2) {
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(0, -7); ctx.lineTo(-4, -10);
          ctx.moveTo(0, -7); ctx.lineTo(4, -10);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
      return c;
    }

    createSnowyBgPine() {
      const c = makeCanvas(90, 140);
      const ctx = c.getContext('2d');
      const cx = 45;
      for (let tier = 0; tier < 5; tier++) {
        const y = 26 + tier * 21;
        const w = 13 + tier * 8.5;
        ctx.fillStyle = '#0c1f2e';
        ctx.beginPath();
        ctx.moveTo(cx, y - 22);
        ctx.lineTo(cx + w, y + 6);
        ctx.lineTo(cx - w, y + 6);
        ctx.closePath();
        ctx.fill();
        // Snow cap draping on bough tier
        ctx.fillStyle = 'rgba(210, 232, 252, 0.36)';
        ctx.beginPath();
        ctx.moveTo(cx, y - 22);
        ctx.lineTo(cx + w * 0.72, y - 4);
        ctx.quadraticCurveTo(cx, y + 2, cx - w * 0.72, y - 4);
        ctx.closePath();
        ctx.fill();
      }
      return c;
    }
  }

  global.SpriteFactory = SpriteFactory;
  global.NoiseLib = { fbm, smoothNoise };
})(window);
