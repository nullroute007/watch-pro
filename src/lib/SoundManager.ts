class SoundManager {
  private ctx?: AudioContext;
  private out?: GainNode;
  private noiseBuf?: AudioBuffer;
  private loop?: number;
  muted = false;
  ticking = true;

  get time() {
    return this.ctx?.currentTime ?? performance.now() / 1000;
  }

  // User click ke andar call karein
  async init() {
    if (this.ctx) return this.ctx.resume();
    const ctx = (this.ctx = new AudioContext());
    this.out = ctx.createGain();
    this.out.connect(ctx.destination);
    this.out.gain.value = this.muted ? 0 : 1;
    this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.tone(60, 0, 0.05, 0, true); // ambient drone

    // 28,800 VPH = 8 beats/sec
    let next = 0;
    this.loop = window.setInterval(() => {
      next = Math.max(next, Math.ceil(ctx.currentTime * 8) / 8);
      while (next < ctx.currentTime + 0.3) {
        if (this.ticking) this.noise(4200, 0.012, 0.15, next - ctx.currentTime);
        next += 0.125;
      }
    }, 100);
  }

  private env(vol: number, dur: number, delay: number) {
    const g = this.ctx!.createGain();
    const t = this.ctx!.currentTime + delay;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.out!);
    return { g, t };
  }

  private tone(freq: number, dur: number, vol: number, delay = 0, hold = false) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    o.frequency.value = freq;
    if (hold) {
      const g = this.ctx.createGain();
      g.gain.value = vol;
      o.connect(g).connect(this.out!);
      o.start();
      return;
    }
    const { g, t } = this.env(vol, dur, delay);
    o.connect(g);
    o.start(t);
    o.stop(t + dur);
  }

  private noise(freq: number, dur: number, vol: number, delay = 0, q = 4, sweepTo?: number) {
    if (!this.ctx) return;
    const s = this.ctx.createBufferSource();
    const f = this.ctx.createBiquadFilter();
    const { g, t } = this.env(vol, dur, delay);
    s.buffer = this.noiseBuf!;
    f.type = "bandpass";
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    s.connect(f).connect(g);
    s.start(t);
    s.stop(t + dur);
  }

  tap() { this.tone(3100, 0.05, 0.08); }
  pusher() { this.noise(1800, 0.05, 0.5); this.tone(180, 0.09, 0.25, 0.015); }
  ratchet() { this.noise(2600, 0.018, 0.18, 0, 8); }
  gear() { [0, 1, 2, 3, 4].forEach(i => this.noise(1400 + i * 200, 0.03, 0.2, i * 0.045)); }
  whoosh() { this.noise(300, 0.7, 0.25, 0, 1, 3500); }
  chime() { [1568, 2093, 2637].forEach((f, i) => this.tone(f, 1.4, 0.06, i * 0.08)); }
  friction() { this.noise(700, 0.12, 0.07, 0, 0.7); }
  flap() { this.noise(2000, 0.025, 0.25); this.noise(900, 0.035, 0.2, 0.03); }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.ctx) this.out!.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05);
  }

  dispose() {
    clearInterval(this.loop);
    this.ctx?.close();
    this.ctx = undefined;
  }
}

export const sound = new SoundManager();