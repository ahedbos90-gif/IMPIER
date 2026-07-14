// Global Web Audio API Holographic Sound & Ambience Manager
class ImperialAudioManager {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;
  private ambientOsc: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;
  private currentModule: string = 'entrance';
  private volumes = {
    ambient: 0.8,
    notifications: 0.8,
    telemetry: 0.8
  };

  constructor() {
    // Lazy initialize on first user interaction and load stored volumes
    if (typeof window !== 'undefined') {
      try {
        const amb = localStorage.getItem('imperial_vol_ambient');
        const notif = localStorage.getItem('imperial_vol_notifications');
        const tel = localStorage.getItem('imperial_vol_telemetry');
        if (amb) this.volumes.ambient = parseFloat(amb);
        if (notif) this.volumes.notifications = parseFloat(notif);
        if (tel) this.volumes.telemetry = parseFloat(tel);
      } catch {
        // Safe fallback
      }
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setEnabled(status: boolean) {
    this.enabled = status;
    if (!status && this.ambientGain && this.ctx) {
      this.ambientGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    } else if (status && this.ambientGain && this.ctx) {
      this.ambientGain.gain.setValueAtTime(0.015 * this.volumes.ambient, this.ctx.currentTime);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setVolume(zone: 'ambient' | 'notifications' | 'telemetry', value: number) {
    this.volumes[zone] = value;
    try {
      localStorage.setItem(`imperial_vol_${zone}`, value.toString());
    } catch {}
    
    if (zone === 'ambient' && this.ambientGain && this.ctx) {
      const baseGain = this.enabled ? 0.012 : 0.0001;
      this.ambientGain.gain.setValueAtTime(baseGain * value, this.ctx.currentTime);
    }
  }

  public getVolume(zone: 'ambient' | 'notifications' | 'telemetry'): number {
    return this.volumes[zone];
  }

  public updateAmbience(module: string) {
    this.currentModule = module;
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      // If ambient oscillator exists, adjust frequency based on module
      if (!this.ambientOsc) {
        this.ambientOsc = this.ctx.createOscillator();
        this.ambientGain = this.ctx.createGain();

        this.ambientOsc.type = 'sine';
        this.ambientOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // Low A1 drone

        this.ambientGain.gain.setValueAtTime(0.012 * this.volumes.ambient, this.ctx.currentTime);

        this.ambientOsc.connect(this.ambientGain);
        this.ambientGain.connect(this.ctx.destination);
        this.ambientOsc.start();
      }

      let targetFreq = 55;
      if (module === 'throne' || module === 'entrance') {
        targetFreq = 48; // Deeper royal hum
      } else if (module === 'control' || module === 'models') {
        targetFreq = 73; // Rhythmic data processing tick frequency
      } else if (module === 'arsenal' || module === 'security') {
        targetFreq = 65; // Tactical security hum
      } else {
        targetFreq = 55;
      }

      this.ambientOsc.frequency.linearRampToValueAtTime(targetFreq, this.ctx.currentTime + 1.0);
    } catch {
      // Ignore
    }
  }

  public playNavBeep() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime); // A4
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.03 * this.volumes.notifications, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Ignore audio policy errors
    }
  }

  public playNotificationChime() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.04 * this.volumes.notifications, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } catch {
      // Ignore
    }
  }

  public playActionPulse() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(60, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.05 * this.volumes.telemetry, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch {
      // Ignore
    }
  }
}

export const audioManager = new ImperialAudioManager();
