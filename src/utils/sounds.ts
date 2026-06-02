let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioCtx;
}

function tone(freq: number, duration: number, vol = 0.12, type: OscillatorType = 'sine', delay = 0) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch {
    // silently fail if audio not supported
  }
}

export function playClick() {
  tone(900, 0.07, 0.08, 'sine');
}

export function playSelect() {
  tone(660, 0.1, 0.1, 'sine');
}

export function playCorrect() {
  tone(523, 0.12, 0.13, 'sine', 0);
  tone(659, 0.12, 0.13, 'sine', 0.1);
  tone(784, 0.2, 0.15, 'sine', 0.2);
}

export function playWrong() {
  tone(320, 0.08, 0.12, 'sawtooth', 0);
  tone(250, 0.12, 0.1, 'sawtooth', 0.09);
}

export function playStartQuiz() {
  tone(440, 0.1, 0.1, 'sine', 0);
  tone(550, 0.1, 0.1, 'sine', 0.1);
  tone(660, 0.15, 0.12, 'sine', 0.2);
}

export function playFinish() {
  tone(523, 0.1, 0.12, 'sine', 0);
  tone(659, 0.1, 0.12, 'sine', 0.12);
  tone(784, 0.1, 0.12, 'sine', 0.24);
  tone(1047, 0.3, 0.15, 'sine', 0.36);
}

export function playTimeout() {
  tone(400, 0.1, 0.12, 'sawtooth', 0);
  tone(350, 0.1, 0.1, 'sawtooth', 0.12);
  tone(280, 0.2, 0.1, 'sawtooth', 0.24);
}
