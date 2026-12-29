/**
 * Royalty-free, zero-dependency Web Audio synthesizer for:
 *  1) A soft, warm Indian tanpura-inspired drone (background ambiance)
 *  2) A short auspicious shehnai-inspired celebratory note (scratch reveal)
 *
 * Also seamlessly supports optional MP3 URLs passed via wedding.ts.
 * Automatically unlocks on the user's first tap (envelope open) and pauses
 * when the page is hidden.
 */

class WeddingAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneNodes: AudioNode[] = [];
  private bgAudioEl: HTMLAudioElement | null = null;
  private shehnaiAudioEl: HTMLAudioElement | null = null;
  private muted = false;
  private unlocked = false;
  private isDronePlaying = false;
  private bgMusicUrl = '';
  private shehnaiNoteUrl = '';

  configure(bgMusicUrl?: string, shehnaiNoteUrl?: string) {
    this.bgMusicUrl = bgMusicUrl || '';
    this.shehnaiNoteUrl = shehnaiNoteUrl || '';
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockAndStart() {
    this.unlocked = true;
    const ctx = this.ensureContext();

    if (this.bgMusicUrl) {
      if (!this.bgAudioEl) {
        this.bgAudioEl = new Audio(this.bgMusicUrl);
        this.bgAudioEl.loop = true;
        this.bgAudioEl.volume = 0.35;
      }
      if (!this.muted) {
        this.bgAudioEl.play().catch(() => {});
      }
    } else if (ctx && !this.isDronePlaying) {
      this.startWarmDrone(ctx);
    }

    if (this.shehnaiNoteUrl && !this.shehnaiAudioEl) {
      this.shehnaiAudioEl = new Audio(this.shehnaiNoteUrl);
      this.shehnaiAudioEl.volume = 0.5;
      this.shehnaiAudioEl.load();
    }
  }

  private startWarmDrone(ctx: AudioContext) {
    if (!this.masterGain || this.isDronePlaying) return;
    this.isDronePlaying = true;

    // Gentle Sa–Pa–Sa tanpura-like harmonic bed in C# (warm Indian concert pitch)
    const freqs = [138.59, 207.65, 277.18]; // C#3, G#3, C#4
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.Q.value = 0.8;

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    droneGain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 2.4);

    filter.connect(droneGain);
    droneGain.connect(this.masterGain);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;

      const oscGain = ctx.createGain();
      oscGain.gain.value = idx === 0 ? 0.55 : idx === 1 ? 0.3 : 0.18;

      // Subtle slow breathing vibrato
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.18 + idx * 0.07;
      lfoGain.gain.value = 0.6;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      lfo.start();

      this.droneNodes.push(osc, lfo, oscGain, lfoGain);
    });

    this.droneNodes.push(filter, droneGain);
  }

  /**
   * Short auspicious shehnai-inspired phrase in Raga Yaman/Bhairav feel
   * played when the scratch card reveals the wedding date.
   */
  playShehnaiNote() {
    if (this.muted) return;
    if (this.shehnaiAudioEl) {
      this.shehnaiAudioEl.currentTime = 0;
      this.shehnaiAudioEl.play().catch(() => {});
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Graceful ascending phrase: Pa -> Dha -> Ni -> Sa (higher octave)
    const notes = [
      { freq: 415.3, start: 0.0, dur: 0.42 },   // G#4
      { freq: 466.16, start: 0.34, dur: 0.38 }, // A#4
      { freq: 523.25, start: 0.66, dur: 0.45 }, // C5
      { freq: 554.37, start: 1.04, dur: 1.25 }, // C#5
    ];

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1150;
    bandpass.Q.value = 1.6;

    const warmLowpass = ctx.createBiquadFilter();
    warmLowpass.type = 'lowpass';
    warmLowpass.frequency.value = 2400;

    bandpass.connect(warmLowpass);
    warmLowpass.connect(this.masterGain);

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.992, now + start);
      osc.frequency.exponentialRampToValueAtTime(freq, now + start + 0.08);
      osc2.frequency.setValueAtTime(freq, now + start);

      // Gentle gamak / vibrato on sustained note
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.4;
      lfoGain.gain.value = dur > 0.8 ? 4.2 : 1.8;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfoGain.connect(osc2.frequency);

      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0.0001, now + start);
      noteGain.gain.exponentialRampToValueAtTime(0.32, now + start + 0.12);
      noteGain.gain.exponentialRampToValueAtTime(0.24, now + start + dur * 0.65);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

      osc.connect(noteGain);
      osc2.connect(noteGain);
      noteGain.connect(bandpass);

      osc.start(now + start);
      osc2.start(now + start);
      lfo.start(now + start);
      osc.stop(now + start + dur + 0.05);
      osc2.stop(now + start + dur + 0.05);
      lfo.stop(now + start + dur + 0.05);
    });
  }

  /** Soft tactile crack sound for the wax seal opening */
  playSealCrack() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.12);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  setMuted(mute: boolean) {
    this.muted = mute;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(mute ? 0 : 0.28, this.ctx.currentTime + 0.25);
    }
    if (this.bgAudioEl) {
      if (mute) {
        this.bgAudioEl.pause();
      } else if (this.unlocked) {
        this.bgAudioEl.play().catch(() => {});
      }
    }
  }

  isMuted() {
    return this.muted;
  }

  handleVisibilityChange(hidden: boolean) {
    if (hidden) {
      this.bgAudioEl?.pause();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else if (this.unlocked && !this.muted) {
      this.bgAudioEl?.play().catch(() => {});
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }
  }
}

export const weddingAudio = new WeddingAudioManager();
