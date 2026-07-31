// Web Audio API Synthesizer for Meditation Tracks

class MeditationAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private mainGain: GainNode | null = null;
  private oscs: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;

  private init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playPreset(preset: 'binaural_calm' | 'deep_sleep' | 'physical_release' | 'mindful_focus') {
    this.stop();
    this.init();

    if (!this.ctx) return;

    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.mainGain.gain.exponentialRampToValueAtTime(0.25, this.ctx.currentTime + 2.5);
    this.mainGain.connect(this.ctx.destination);

    let freqs: number[] = [136.1, 272.2, 408.3]; // Ohm frequency baseline

    if (preset === 'deep_sleep') {
      freqs = [108.0, 216.0, 324.0]; // Deep delta resonance
    } else if (preset === 'physical_release') {
      freqs = [174.0, 285.0, 528.0]; // Solfeggio frequency
    } else if (preset === 'mindful_focus') {
      freqs = [220.0, 440.0, 660.0];
    }

    // Create harmonized oscillators
    this.oscs = freqs.map((freq, index) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = index === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);

      // Subtle detune for binaural beat feel
      osc.detune.setValueAtTime((index - 1) * 3, this.ctx!.currentTime);

      gain.gain.setValueAtTime(0.3 / (index + 1), this.ctx!.currentTime);

      osc.connect(gain);
      gain.connect(this.mainGain!);
      osc.start();

      return osc;
    });

    // LFO for gentle breathing swell
    this.lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ~8 sec breathing cycle
    lfoGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    this.lfo.connect(lfoGain);
    lfoGain.connect(this.mainGain.gain);
    this.lfo.start();

    this.isPlaying = true;
  }

  public stop() {
    if (this.mainGain && this.ctx) {
      try {
        this.mainGain.gain.setValueAtTime(this.mainGain.gain.value, this.ctx.currentTime);
        this.mainGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
      } catch (e) {
        // Ignore
      }
    }

    setTimeout(() => {
      this.oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (e) {}
      });
      this.oscs = [];

      if (this.lfo) {
        try {
          this.lfo.stop();
          this.lfo.disconnect();
        } catch (e) {}
        this.lfo = null;
      }

      this.isPlaying = false;
    }, 850);
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const meditationEngine = new MeditationAudioEngine();
