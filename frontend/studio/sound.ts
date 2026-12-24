let audioCtx: AudioContext | null = null;

function audio() {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") void audioCtx.resume();
  return audioCtx;
}

/** The click of a brick seating. Only ever played in answer to a press. */
export function thock(muted: boolean, pitch = 1, level = 1) {
  if (muted) return;
  const ac = audio();
  const t = ac.currentTime;
  const body = ac.createOscillator();
  const bodyAmp = ac.createGain();
  body.type = "sine";
  body.frequency.setValueAtTime(168 * pitch, t);
  body.frequency.exponentialRampToValueAtTime(62 * pitch, t + 0.1);
  bodyAmp.gain.setValueAtTime(0.28 * level, t);
  bodyAmp.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  body.connect(bodyAmp);
  bodyAmp.connect(ac.destination);
  body.start(t);
  body.stop(t + 0.12);

  const len = Math.floor(ac.sampleRate * 0.045);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
  const noise = ac.createBufferSource();
  noise.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 380;
  const noiseAmp = ac.createGain();
  noiseAmp.gain.setValueAtTime(0.42 * level, t);
  noiseAmp.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  noise.connect(filter);
  filter.connect(noiseAmp);
  noiseAmp.connect(ac.destination);
  noise.start(t);
}
