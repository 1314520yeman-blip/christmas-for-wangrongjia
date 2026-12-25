/* ============================================================================
 * js/audio.js — Studio Christmas BGM Player + Realistic Holiday Foley Engine
 * Supports real CC-BY studio MP3 tracks (with graceful music-box fallback),
 * custom local audio import, and rich procedural bells / snow / shake / portal SFX.
 * ============================================================================ */
(function (global) {
  'use strict';

  const STUDIO_TRACKS = [
    {
      name: '冬日星愿交响',
      sub: 'Wish Background · 钢琴/弦乐/钢片琴',
      src: 'music/wish-background.mp3',
      bpm: 96
    },
    {
      name: '祝你圣诞快乐',
      sub: 'We Wish You · 钢片琴/双簧管/铃铛',
      src: 'music/we-wish-you.mp3',
      bpm: 132
    },
    {
      name: '铃儿响叮当·舒缓',
      sub: 'Jingle Bells Calm · 温暖冬夜版',
      src: 'music/jingle-bells-calm.mp3',
      bpm: 102
    },
    {
      name: '平安夜·钢琴独奏',
      sub: 'Silent Night · 静谧独奏版',
      src: 'music/silent-night.mp3',
      bpm: 84
    }
  ];

  // Built-in Swiss Music Box fallback melodies (if MP3 files are missing offline)
  const SYNTH_FALLBACK_TRACKS = [
    {
      bpm: 128,
      notes: [
        [76,60,1],[76,0,1],[76,64,2],[76,60,1],[76,0,1],[76,64,2],
        [76,60,1],[79,64,1],[72,60,1.5],[74,62,0.5],[76,64,4],
        [77,65,1],[77,0,1],[77,65,1.5],[77,0,0.5],[77,65,1],[76,64,1],[76,60,1],[76,0,1],
        [79,55,1],[79,62,1],[77,59,1],[74,55,1],[72,60,4]
      ]
    },
    {
      bpm: 134,
      notes: [
        [74,0,1],[79,55,1],[79,59,0.5],[81,62,0.5],[79,59,0.5],[78,62,0.5],
        [76,60,1],[76,64,1],[76,60,1],[81,57,1],[81,60,0.5],[83,64,0.5],[81,60,0.5],[79,64,0.5],
        [78,62,1],[74,54,1],[74,57,1],[83,59,1],[83,62,0.5],[84,67,0.5],[83,62,0.5],[81,67,0.5],
        [79,60,1],[76,64,1],[74,59,0.5],[74,57,0.5],[76,60,1],[81,62,1],[78,54,1],[79,55,3]
      ]
    },
    {
      bpm: 100,
      notes: [
        [76,60,1],[76,0,1],[76,64,2],[76,60,1],[79,64,1],[72,60,1.5],[74,62,0.5],[76,64,4],
        [77,65,1],[77,65,1],[76,64,1],[76,60,1],[79,55,1],[77,59,1],[74,55,1],[72,60,3]
      ]
    },
    {
      bpm: 84,
      notes: [
        [79,60,1.5],[81,64,0.5],[79,67,1],[76,60,3],[79,60,1.5],[81,64,0.5],[79,67,1],[76,60,3],
        [86,62,2],[86,67,1],[83,59,3],[84,60,2],[84,64,1],[79,60,3],
        [81,65,2],[81,69,1],[84,65,1.5],[83,69,0.5],[81,65,1],[79,60,1.5],[81,64,0.5],[79,67,1],[76,60,3]
      ]
    }
  ];

  class HolidayAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.reverb = null;
      this.noiseBuffer = null;
      this.tracks = STUDIO_TRACKS;
      this.trackIndex = 0;
      this.isPlaying = false;
      this.usingRealAudio = false;
      this.audioEl = null;
      this.customUrl = null;
      this.customName = '';
      this.synthTimer = null;
      this.synthStep = 0;
      this.nextNoteTime = 0;
      this.beatPhase = 0;
      this.onBeatCallback = null;
      this.pentatonic = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
      this.bellPitches = [79, 81, 84, 86, 88, 91, 93];
      this.midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
    }

    initContext() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        this.ctx = new AC();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 4;

        this.master = this.ctx.createGain();
        this.master.gain.value = 0.62;

        // Lush snowy cathedral reverb impulse
        this.reverb = this.ctx.createConvolver();
        this.reverb.buffer = this._createReverbImpulse(2.4, 2.7);
        const revGain = this.ctx.createGain();
        revGain.gain.value = 0.34;

        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 7400;

        this.master.connect(lp);
        lp.connect(comp);
        this.master.connect(this.reverb);
        this.reverb.connect(revGain);
        revGain.connect(comp);
        comp.connect(this.ctx.destination);

        // Pre-build 2s stereo pink-ish noise buffer for realistic snow & swoosh foley
        const sr = this.ctx.sampleRate;
        const nBuf = this.ctx.createBuffer(2, sr * 2, sr);
        for (let ch = 0; ch < 2; ch++) {
          const d = nBuf.getChannelData(ch);
          let b0 = 0, b1 = 0, b2 = 0;
          for (let i = 0; i < d.length; i++) {
            const w = Math.random() * 2 - 1;
            b0 = 0.997 * b0 + w * 0.029;
            b1 = 0.985 * b1 + w * 0.032;
            b2 = 0.950 * b2 + w * 0.048;
            d[i] = (b0 + b1 + b2 + w * 0.18) * 1.4;
          }
        }
        this.noiseBuffer = nBuf;

        // iOS silent buffer unlock
        const sBuf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = sBuf;
        src.connect(this.ctx.destination);
        src.start(0);
        return true;
      } catch (e) {
        return false;
      }
    }

    _createReverbImpulse(duration, decay) {
      const rate = this.ctx.sampleRate;
      const len = Math.floor(rate * duration);
      const buf = this.ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (0.65 + 0.35 * Math.sin(i * 0.008));
        }
      }
      return buf;
    }

    _ensureAudioEl() {
      if (this.audioEl) return this.audioEl;
      const el = document.createElement('audio');
      el.loop = true;
      el.preload = 'auto';
      el.playsInline = true;
      el.setAttribute('webkit-playsinline', 'true');
      el.volume = 0.68;
      el.addEventListener('error', () => {
        if (this.isPlaying && this.usingRealAudio) {
          this.usingRealAudio = false;
          this._startSynthFallback(this.trackIndex);
        }
      });
      this.audioEl = el;
      return el;
    }

    startTrack(index = this.trackIndex) {
      this.initContext();
      this.stopSynth();
      this.trackIndex = index % this.tracks.length;
      this.isPlaying = true;

      const el = this._ensureAudioEl();
      const trackSrc = (index === -1 && this.customUrl) ? this.customUrl : this.tracks[this.trackIndex].src;
      if (el.getAttribute('data-src') !== trackSrc) {
        el.src = trackSrc;
        el.setAttribute('data-src', trackSrc);
      }

      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          this.usingRealAudio = true;
        }).catch(() => {
          // Graceful fallback to Swiss Music Box synth if MP3 unavailable or blocked
          this.usingRealAudio = false;
          this._startSynthFallback(this.trackIndex);
        });
      } else {
        this.usingRealAudio = true;
      }
    }

    loadCustomFile(file) {
      if (!file) return;
      if (this.customUrl) URL.revokeObjectURL(this.customUrl);
      this.customUrl = URL.createObjectURL(file);
      this.customName = file.name.replace(/\.[^.]+$/, '').slice(0, 14) || '自定义音乐';
      this.startTrack(-1);
    }

    getCurrentTrackName() {
      if (this.customUrl && this.audioEl && this.audioEl.getAttribute('data-src') === this.customUrl) {
        return this.customName;
      }
      return this.tracks[this.trackIndex].name;
    }

    stop() {
      this.isPlaying = false;
      this.stopSynth();
      if (this.audioEl) {
        try { this.audioEl.pause(); } catch (_) {}
      }
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.startTrack(this.trackIndex);
      }
      return this.isPlaying;
    }

    stopSynth() {
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    }

    _startSynthFallback(idx) {
      if (!this.initContext()) return;
      this.synthStep = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.08;
      this.stopSynth();
      this.synthTimer = setInterval(() => {
        if (!this.isPlaying || this.usingRealAudio) return;
        const tr = SYNTH_FALLBACK_TRACKS[idx % SYNTH_FALLBACK_TRACKS.length];
        const spb = 60 / tr.bpm;
        while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
          const [mel, bass, beats] = tr.notes[this.synthStep];
          if (mel) {
            this.playMusicBoxNote(mel, this.nextNoteTime, 0.22, Math.min(2.6, beats * spb * 2.4));
            if (this.onBeatCallback) this.onBeatCallback(1.0);
          }
          if (bass) this.playMusicBoxNote(bass, this.nextNoteTime, 0.11, Math.min(2.4, beats * spb * 2.6));
          this.nextNoteTime += beats * spb;
          this.synthStep = (this.synthStep + 1) % tr.notes.length;
        }
      }, 50);
    }

    // Beat pulse estimator synced to BPM when playing real MP3s (works on file:// too!)
    sampleBeat(dt) {
      if (!this.isPlaying) return 0;
      const bpm = (this.tracks[this.trackIndex] && this.tracks[this.trackIndex].bpm) || 100;
      this.beatPhase += dt * (bpm / 60) * Math.PI * 2;
      const pulse = Math.pow(0.5 + 0.5 * Math.sin(this.beatPhase), 4);
      return pulse;
    }

    /* ---------------- FOLEY & MUSICAL SOUND EFFECTS ---------------- */
    playMusicBoxNote(midiNote, time, volume = 0.24, duration = 2.0) {
      if (!this.ctx || !midiNote) return;
      const freq = this.midi(midiNote);
      const t = Math.max(this.ctx.currentTime, time);

      const osc1 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t);
      g1.gain.setValueAtTime(0.0001, t);
      g1.gain.linearRampToValueAtTime(volume, t + 0.004);
      g1.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc1.connect(g1); g1.connect(this.master);
      osc1.start(t); osc1.stop(t + duration + 0.05);

      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t);
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.linearRampToValueAtTime(volume * 0.24, t + 0.003);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + duration * 0.55);
      osc2.connect(g2); g2.connect(this.master);
      osc2.start(t); osc2.stop(t + duration * 0.6);
    }

    // Authentic Metallic Brass Christmas Bell + Sleigh-Bell Jingle Shimmer!
    playChristmasBell(pitchIdx = -1, intensity = 1.0) {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      const baseMidi = pitchIdx >= 0
        ? this.bellPitches[pitchIdx % this.bellPitches.length]
        : this.bellPitches[Math.floor(Math.random() * this.bellPitches.length)];
      const f0 = this.midi(baseMidi);
      const vol = 0.20 * intensity;

      // Real brass bell inharmonic partial series (hum, prime, tierce, quint, nominal)
      const partials = [
        { mult: 1.000, amp: 1.00, dur: 2.3 },
        { mult: 2.000, amp: 0.55, dur: 1.7 },
        { mult: 2.756, amp: 0.34, dur: 1.2 },
        { mult: 4.070, amp: 0.22, dur: 0.72 },
        { mult: 5.404, amp: 0.14, dur: 0.42 }
      ];
      partials.forEach(p => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f0 * p.mult, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol * p.amp, now + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
        osc.connect(g); g.connect(this.master);
        osc.start(now); osc.stop(now + p.dur + 0.04);
      });

      // Double clapper secondary strike (authentic "ding-aling" sway!)
      const t2 = now + 0.13;
      const oscClap = this.ctx.createOscillator();
      const gClap = this.ctx.createGain();
      oscClap.type = 'sine';
      oscClap.frequency.setValueAtTime(f0 * 2.0, t2);
      gClap.gain.setValueAtTime(0.0001, t2);
      gClap.gain.linearRampToValueAtTime(vol * 0.42, t2 + 0.003);
      gClap.gain.exponentialRampToValueAtTime(0.0001, t2 + 1.1);
      oscClap.connect(gClap); gClap.connect(this.master);
      oscClap.start(t2); oscClap.stop(t2 + 1.15);

      // Tiny metallic sleigh-bell jingle burst
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource();
        n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 6800;
        bp.Q.value = 6;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.001, now);
        ng.gain.linearRampToValueAtTime(0.11 * intensity, now + 0.015);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        n.connect(bp); bp.connect(ng); ng.connect(this.master);
        n.start(now, Math.random() * 0.8, 0.28);
      }
    }

    // Crisp Powdery Snow Shake & Falling Snow Rustle
    playSnowShake(intensity = 0.85) {
      if (!this.initContext() || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      // Soft branch swoosh + powdery snow puff
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, now);
      bp.frequency.exponentialRampToValueAtTime(4200, now + 0.14);
      bp.frequency.exponentialRampToValueAtTime(900, now + 0.42);
      bp.Q.value = 1.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.24 * intensity, now + 0.045);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
      n.connect(bp); bp.connect(ng); ng.connect(this.master);
      n.start(now, Math.random() * 1.1, 0.5);

      // Delicate falling snow-crystal ice tinkles
      [96, 100, 103].forEach((m, i) => {
        if (Math.random() < 0.72) {
          this.playMusicBoxNote(m, now + 0.04 + i * 0.055, 0.045 * intensity, 0.75);
        }
      });
    }

    // Shatter / Reassemble Crystal Constellation Whoosh
    playShatterScatter(isScattering = true) {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource();
        n.buffer = this.noiseBuffer;
        const f = this.ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.setValueAtTime(isScattering ? 420 : 2800, now);
        f.frequency.exponentialRampToValueAtTime(isScattering ? 3200 : 380, now + 0.65);
        f.Q.value = 2.2;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.26, now + 0.14);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
        n.connect(f); f.connect(g); g.connect(this.master);
        n.start(now, 0.2, 0.78);
      }
      const notes = isScattering ? [72, 76, 79, 84, 88, 91, 96] : [96, 91, 88, 84, 79, 76, 72];
      notes.forEach((m, i) => {
        this.playMusicBoxNote(m, now + i * 0.055, 0.14, 1.9);
      });
    }

    // Ethereal 3D Portal Warp Swoosh
    playPortalWarp(entering = true) {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      const chord = entering ? [60, 67, 72, 76, 83] : [83, 76, 72, 67, 60];
      chord.forEach((m, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        const f = this.midi(m);
        osc.frequency.setValueAtTime(entering ? f * 0.94 : f * 1.04, now + i * 0.04);
        osc.frequency.exponentialRampToValueAtTime(f, now + 0.45 + i * 0.04);
        g.gain.setValueAtTime(0.0001, now + i * 0.04);
        g.gain.linearRampToValueAtTime(0.09, now + 0.18 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
        osc.connect(g); g.connect(this.master);
        osc.start(now + i * 0.04); osc.stop(now + 1.65);
      });
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource();
        n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(entering ? 300 : 2400, now);
        bp.frequency.exponentialRampToValueAtTime(entering ? 2600 : 320, now + 0.55);
        bp.Q.value = 1.8;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.001, now);
        ng.gain.linearRampToValueAtTime(0.22, now + 0.16);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
        n.connect(bp); bp.connect(ng); ng.connect(this.master);
        n.start(now, 0.3, 0.7);
      }
    }

    playChime(idx = -1) {
      if (!this.initContext()) return;
      const note = idx >= 0
        ? this.pentatonic[idx % this.pentatonic.length]
        : this.pentatonic[Math.floor(Math.random() * this.pentatonic.length)];
      const now = this.ctx.currentTime;
      this.playMusicBoxNote(note, now, 0.25, 2.0);
      this.playMusicBoxNote(note + 12, now + 0.04, 0.09, 1.3);
    }

    playSparkleArpeggio() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [72, 76, 79, 83, 86, 91].forEach((n, i) => {
        this.playMusicBoxNote(n, now + i * 0.06, 0.18, 2.2);
      });
    }

    playIgniteFanfare() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [60, 64, 67, 72, 74, 76, 79, 84, 88, 91].forEach((n, i) => {
        this.playMusicBoxNote(n, now + i * 0.08, 0.16 + i * 0.01, 2.6);
      });
    }

    playSwirlChimes() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      this.playSnowShake(1.0);
      for (let i = 0; i < 6; i++) {
        this.playMusicBoxNote(this.pentatonic[(i * 2) % this.pentatonic.length], now + i * 0.06, 0.14, 1.7);
      }
    }

    playTrainWhistle() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [622.25, 783.99, 932.33].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 0.985, now + 0.48);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(idx === 2 ? 0.04 : 0.085, now + 0.05);
        g.gain.setValueAtTime(idx === 2 ? 0.035 : 0.075, now + 0.28);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);
        osc.connect(g); g.connect(this.master);
        osc.start(now); osc.stop(now + 0.56);
      });
    }

    playFireworkPop() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.22);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(g); g.connect(this.master);
      osc.start(now); osc.stop(now + 0.28);
      [88, 91, 95, 98].forEach((n, i) => {
        this.playMusicBoxNote(n, now + 0.04 + i * 0.045, 0.08, 1.2);
      });
    }

    // Authentic Mechanical Brass Music-Box Wind-Up Ratchet Clicks!
    playWindUpRatchet() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const t = now + i * 0.068;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1450 + i * 75, t);
        osc.frequency.exponentialRampToValueAtTime(420, t + 0.025);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
        osc.connect(g); g.connect(this.master);
        osc.start(t); osc.stop(t + 0.04);
      }
      // Rewarding warm music-box flourish right after winding
      [79, 83, 86, 91].forEach((n, i) => this.playMusicBoxNote(n, now + 0.44 + i * 0.055, 0.16, 1.8));
    }

    // Warm Distant Maritime Lighthouse Horn Chime
    playLighthouseHorn() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [146.83, 220.0, 293.66].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = i === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 520;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(i === 0 ? 0.07 : 0.045, now + 0.25);
        g.gain.setValueAtTime(i === 0 ? 0.065 : 0.04, now + 0.85);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
        osc.connect(lp); lp.connect(g); g.connect(this.master);
        osc.start(now); osc.stop(now + 2.0);
      });
    }

    // Shimmering Eiffel Tower Champagne Diamond Glissando / Nebula Supernova Bloom
    playCelestialBloom() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      const notes = [72, 76, 79, 84, 86, 88, 91, 96, 100];
      notes.forEach((n, i) => {
        this.playMusicBoxNote(n, now + i * 0.045, 0.14, 2.2);
      });
    }

    // Romantic Harp Bloom on Rose Close-Up (Click 1)
    playRoseBloom() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [64, 68, 71, 76, 79, 83, 88].forEach((n, i) => {
        this.playMusicBoxNote(n, now + i * 0.055, 0.15, 2.5);
      });
    }

    // Grand Full-Screen Rose Petal Explosion Swell (Click 2 / Double-Click!)
    playRosePetalExplosion() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      // Silky blooming wind swoosh of hundreds of fluttering petals
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource();
        n.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(520, now);
        bp.frequency.exponentialRampToValueAtTime(2800, now + 0.35);
        bp.frequency.exponentialRampToValueAtTime(700, now + 1.45);
        bp.Q.value = 1.1;
        const ng = this.ctx.createGain();
        ng.gain.setValueAtTime(0.001, now);
        ng.gain.linearRampToValueAtTime(0.24, now + 0.12);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
        n.connect(bp); bp.connect(ng); ng.connect(this.master);
        n.start(now, 0.15, 1.6);
      }
      // Lush romantic major-9th ascending harp & celesta shower
      const cascade = [60, 64, 67, 71, 74, 76, 79, 83, 86, 88, 91, 95, 98];
      cascade.forEach((n, i) => {
        this.playMusicBoxNote(n, now + i * 0.048, 0.16, 2.8);
      });
    }

    // Santa's Spoken "Merry Christmas!" + Joyful Sleigh Bells!
    speakMerryChristmas() {
      this.playChristmasBell(4, 0.95);
      setTimeout(() => this.playChristmasBell(6, 0.8), 160);
      setTimeout(() => this.playSparkleArpeggio(), 260);
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance('Merry Christmas!');
          utter.lang = 'en-US';
          utter.rate = 0.88;
          utter.pitch = 0.85;
          utter.volume = 0.9;
          const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          const warmVoice = voices.find(v => /en[-_](US|GB)/i.test(v.lang) && /Daniel|Samantha|Google US English|Microsoft Guy|David|Aria/i.test(v.name))
            || voices.find(v => /en/i.test(v.lang));
          if (warmVoice) utter.voice = warmVoice;
          window.speechSynthesis.speak(utter);
        }
      } catch (_) {}
    }

    // Soft spinning gift-drop chime & snowy landing thump
    playGiftDrop() {
      if (!this.initContext()) return;
      const now = this.ctx.currentTime;
      [88, 84, 79].forEach((n, i) => this.playMusicBoxNote(n, now + i * 0.06, 0.13, 1.3));
    }
  }

  global.HolidayAudioEngine = HolidayAudioEngine;
})(window);
