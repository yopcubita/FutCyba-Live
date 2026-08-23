// Audio synthesis and stadium ambiance sound engine for FutCuba Live

class AudioNarrationService {
  private synth: SpeechSynthesis | null = null;
  private audioCtx: AudioContext | null = null;
  private crowdGain: GainNode | null = null;
  private isAmbiancePlaying = false;
  private isSpeaking = false;
  private listeners: ((speaking: boolean, text: string) => void)[] = [];
  private currentText = '';

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public subscribe(fn: (speaking: boolean, text: string) => void) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notify(speaking: boolean, text: string) {
    this.isSpeaking = speaking;
    this.currentText = text;
    this.listeners.forEach(l => l(speaking, text));
  }

  // Synthesize realistic stadium crowd chant / cheers using Web Audio API
  public startStadiumAmbiance(volume = 0.12) {
    if (this.isAmbiancePlaying) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      this.audioCtx = new AudioContextClass();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      // Generate brown noise for warm crowd murmur
      const bufferSize = this.audioCtx.sampleRate * 2;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; // boost
      }

      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      // Bandpass filter for crowd chanting resonance
      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 450;
      filter.Q.value = 1.5;

      const gain = this.audioCtx.createGain();
      gain.gain.value = volume;
      this.crowdGain = gain;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      noise.start(0);
      this.isAmbiancePlaying = true;
    } catch (e) {
      console.warn('Web Audio ambiance could not initialize:', e);
    }
  }

  public stopStadiumAmbiance() {
    if (this.audioCtx && this.isAmbiancePlaying) {
      try {
        this.audioCtx.close();
      } catch (e) {
        // ignore
      }
      this.audioCtx = null;
      this.isAmbiancePlaying = false;
    }
  }

  // Play realistic sports whistle sound
  public playWhistleSound() {
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2200, ctx.currentTime + 0.15);
      osc.frequency.setValueAtTime(2800, ctx.currentTime + 0.2);
      osc.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.45);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      // Audio might be restricted until user gesture
    }
  }

  // Narrate text in Spanish with sports broadcast style
  public speak(text: string, onEnd?: () => void) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    this.stop(); // Stop current speech if any

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 1.08; // Slightly brisk sports narrator pace
    utterance.pitch = 1.02;

    // Pick best Spanish voice
    const voices = this.synth.getVoices();
    const spanishVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Paulina') || v.name.includes('Jorge') || v.name.includes('Monica')));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    utterance.onstart = () => {
      this.startStadiumAmbiance(0.08);
      this.notify(true, text);
    };

    utterance.onend = () => {
      this.notify(false, '');
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.notify(false, '');
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.stopStadiumAmbiance();
    this.notify(false, '');
  }

  public getStatus() {
    return {
      isSpeaking: this.isSpeaking,
      currentText: this.currentText
    };
  }
}

export const audioNarrator = new AudioNarrationService();
