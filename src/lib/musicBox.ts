/**
 * Gentle music-box rendition of "Happy Birthday" synthesized natively via Web Audio API.
 * No external MP3 dependencies required.
 */

interface NoteStep {
  freq: number;
  beats: number;
}

// Key of F Major (warm, music-box register)
const MELODY: NoteStep[] = [
  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 392.0, beats: 1 }, // G4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 440.0, beats: 2 }, // A4

  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 392.0, beats: 1 }, // G4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 466.16, beats: 2 }, // Bb4

  { freq: 349.23, beats: 0.75 }, // F4
  { freq: 349.23, beats: 0.25 }, // F4
  { freq: 698.46, beats: 1 }, // F5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 440.0, beats: 1 }, // A4
  { freq: 392.0, beats: 1.75 }, // G4

  { freq: 622.25, beats: 0.75 }, // Eb5
  { freq: 622.25, beats: 0.25 }, // Eb5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 466.16, beats: 1 }, // Bb4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 466.16, beats: 2.5 }, // Bb4
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private playing = false;
  private index = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playChime(freq: number, durationSec: number): void {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(1.2, durationSec * 2.1));

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.linearRampToValueAtTime(0.025, now + 0.012);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.7, durationSec));

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(1.4, durationSec * 2.2));
    harmonic.stop(now + Math.max(0.9, durationSec * 1.1));
  }

  public start(): void {
    if (this.playing) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playing = true;
    const beatMs = 560;

    const scheduleNext = () => {
      if (!this.playing) return;
      const step = MELODY[this.index];
      const durSec = (step.beats * beatMs) / 1000;
      this.playChime(step.freq, durSec);
      this.index = (this.index + 1) % MELODY.length;

      const extraPause = this.index === 0 ? 1100 : 0;
      this.timer = window.setTimeout(scheduleNext, step.beats * beatMs + extraPause);
    };

    scheduleNext();
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const musicBox = new MusicBoxPlayer();
