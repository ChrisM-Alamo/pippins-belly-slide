// Cozy Procedural Web Audio Engine for Pippin's Belly Slide
// Zero external dependencies — works offline directly from index.html!

class CozyAudio {
  constructor() {
    this.ctx = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.musicTimer = null;
    this.stepIndex = 0;
    this.auroraMode = false;

    // Gentle cheerful pentatonic winter melody (MIDI notes, null = rest)
    this.melody = [
      72, null, 76, 79, 84, null, 79, null,
      81, null, 79, 76, 74, null, null, null,
      72, null, 74, 76, 79, null, 84, 86,
      88, null, 84, 79, 76, null, null, null,
      81, null, 84, 88, 86, null, 84, null,
      79, null, 81, 79, 76, null, 74, null,
      72, 74, 76, 79, 81, null, 79, 76,
      74, null, 76, null, 72, null, null, null
    ];

    this.bass = [
      48, null, null, null, 55, null, null, null,
      53, null, null, null, 50, null, null, null,
      48, null, null, null, 55, null, null, null,
      57, null, null, null, 52, null, null, null,
      53, null, null, null, 55, null, null, null,
      52, null, null, null, 57, null, null, null,
      50, null, null, null, 55, null, null, null,
      55, null, null, null, 48, null, null, null
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  playTone({ freq, endFreq = null, duration = 0.15, type = "sine", gain = 0.14, delay = 0 }) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.014);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise({ duration = 0.12, gain = 0.08, highpass = 1200 }) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = highpass;

    const amp = ctx.createGain();
    const now = ctx.currentTime;
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);
    src.start(now);
  }

  playJump(isDouble = false) {
    if (isDouble) {
      this.playTone({ freq: 520, endFreq: 860, duration: 0.14, type: "triangle", gain: 0.14 });
      this.playTone({ freq: 700, endFreq: 1080, duration: 0.11, type: "sine", gain: 0.09, delay: 0.04 });
    } else {
      this.playTone({ freq: 330, endFreq: 660, duration: 0.16, type: "sine", gain: 0.16 });
    }
  }

  playSlide() {
    this.playNoise({ duration: 0.14, gain: 0.07, highpass: 1800 });
    this.playTone({ freq: 440, endFreq: 260, duration: 0.1, type: "sine", gain: 0.07 });
  }

  playFish(combo = 1, isGolden = false) {
    const scaleOffsets = [0, 2, 4, 7, 9, 12, 14, 16];
    const idx = Math.min(scaleOffsets.length - 1, Math.max(0, combo - 1));
    const baseMidi = (isGolden ? 79 : 72) + scaleOffsets[idx];
    const f1 = this.midiToFreq(baseMidi);
    const f2 = this.midiToFreq(baseMidi + 4);
    this.playTone({ freq: f1, duration: 0.12, type: "triangle", gain: 0.14 });
    this.playTone({ freq: f2, duration: 0.16, type: "sine", gain: 0.12, delay: 0.05 });
    if (isGolden) {
      this.playTone({ freq: this.midiToFreq(baseMidi + 12), duration: 0.24, type: "sine", gain: 0.13, delay: 0.1 });
    }
  }

  playSealBounce() {
    this.playTone({ freq: 240, endFreq: 740, duration: 0.22, type: "sine", gain: 0.18 });
    this.playTone({ freq: 520, endFreq: 980, duration: 0.18, type: "triangle", gain: 0.12, delay: 0.07 });
  }

  playSnowSmash() {
    this.playNoise({ duration: 0.18, gain: 0.11, highpass: 900 });
    this.playTone({ freq: 390, endFreq: 590, duration: 0.12, type: "triangle", gain: 0.11 });
  }

  playHeal() {
    [72, 76, 79, 84].forEach((m, i) => {
      this.playTone({ freq: this.midiToFreq(m), duration: 0.2, type: "sine", gain: 0.12, delay: i * 0.055 });
    });
  }

  playAuroraStart() {
    [72, 76, 79, 84, 88, 91].forEach((m, i) => {
      this.playTone({ freq: this.midiToFreq(m), duration: 0.28, type: "triangle", gain: 0.13, delay: i * 0.05 });
    });
  }

  playBonk() {
    this.playTone({ freq: 210, endFreq: 90, duration: 0.22, type: "sawtooth", gain: 0.11 });
    this.playNoise({ duration: 0.12, gain: 0.08, highpass: 400 });
  }

  playUnlock() {
    [69, 73, 76, 81].forEach((m, i) => {
      this.playTone({ freq: this.midiToFreq(m), duration: 0.18, type: "triangle", gain: 0.13, delay: i * 0.06 });
    });
  }

  playSpecialFish() {
    [76, 80, 83, 88, 92, 95].forEach((m, i) => {
      this.playTone({ freq: this.midiToFreq(m), duration: 0.24, type: "triangle", gain: 0.14, delay: i * 0.045 });
    });
    this.playTone({ freq: this.midiToFreq(100), duration: 0.34, type: "sine", gain: 0.12, delay: 0.27 });
  }

  playLevelWin() {
    const notes = [
      { m: 72, d: 0.14, t: 0 },
      { m: 76, d: 0.14, t: 0.1 },
      { m: 79, d: 0.14, t: 0.2 },
      { m: 84, d: 0.22, t: 0.3 },
      { m: 81, d: 0.14, t: 0.48 },
      { m: 84, d: 0.42, t: 0.6 }
    ];
    notes.forEach((n) => {
      this.playTone({ freq: this.midiToFreq(n.m), duration: n.d, type: "triangle", gain: 0.15, delay: n.t });
      this.playTone({ freq: this.midiToFreq(n.m - 12), duration: n.d, type: "sine", gain: 0.09, delay: n.t });
    });
  }

  playPowerup() {
    [74, 78, 81, 86, 90].forEach((m, i) => {
      this.playTone({ freq: this.midiToFreq(m), duration: 0.18, type: "sine", gain: 0.14, delay: i * 0.045 });
    });
  }

  playShieldPop() {
    this.playTone({ freq: 620, endFreq: 280, duration: 0.18, type: "triangle", gain: 0.16 });
    this.playNoise({ duration: 0.1, gain: 0.09, highpass: 1400 });
  }

  playSnowballThrow() {
    this.playNoise({ duration: 0.11, gain: 0.06, highpass: 1600 });
    this.playTone({ freq: 520, endFreq: 310, duration: 0.12, type: "sine", gain: 0.06 });
  }

  playPolarBear() {
    this.playTone({ freq: 140, endFreq: 95, duration: 0.22, type: "triangle", gain: 0.12 });
    this.playTone({ freq: 110, endFreq: 80, duration: 0.18, type: "sine", gain: 0.1, delay: 0.06 });
  }

  playMusicNote(midi, duration, gain, type) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== "running" || !this.musicEnabled) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(this.midiToFreq(midi), now);

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  startMusic() {
    this.ensureContext();
    if (this.musicTimer) return;

    const tick = () => {
      if (this.musicEnabled && this.ctx && this.ctx.state === "running") {
        const i = this.stepIndex % this.melody.length;
        const m = this.melody[i];
        const b = this.bass[i];
        if (m !== null) {
          this.playMusicNote(m + (this.auroraMode ? 12 : 0), 0.28, this.auroraMode ? 0.045 : 0.052, "triangle");
        }
        if (b !== null) {
          this.playMusicNote(b, 0.42, 0.045, "sine");
        }
        this.stepIndex++;
      }
      const tempoMs = this.auroraMode ? 150 : 185;
      this.musicTimer = window.setTimeout(tick, tempoMs);
    };

    tick();
  }

  stopMusic() {
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  setAuroraMode(active) {
    this.auroraMode = active;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.ensureContext();
      this.startMusic();
    }
    return this.musicEnabled;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }
}

window.cozyAudio = new CozyAudio();
