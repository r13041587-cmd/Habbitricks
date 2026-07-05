class SoundEffects {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Subtle, professional futuristic click sound (soft pitch drop)
   */
  playClick() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      // Fast sweep down
      osc.frequency.setValueAtTime(1000, now);
      osc.frequency.exponentialRampToValueAtTime(350, now + 0.06);
      
      // Fast volume decay envelope
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {
      console.warn("Web Audio Context blocked or not supported on this browser context.", e);
    }
  }

  /**
   * Celebrating arpeggio for level ups, task completions, and claims
   */
  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      const playNote = (freq: number, startOffset: number, duration: number, vol = 0.04) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);
        
        gain.gain.setValueAtTime(vol, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration);
      };

      // Play ascending sci-fi chime arpeggio
      playNote(523.25, 0, 0.15, 0.05);      // C5
      playNote(659.25, 0.06, 0.18, 0.05);    // E5
      playNote(783.99, 0.12, 0.22, 0.05);    // G5
      playNote(1046.50, 0.18, 0.30, 0.06);   // C6
    } catch (e) {
      console.warn("Web Audio Context error", e);
    }
  }

  /**
   * Action completed successfully (e.g. routine checked or tab switched)
   */
  playAction() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.08);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      console.warn("Web Audio Context error", e);
    }
  }
}

export const sound = new SoundEffects();
