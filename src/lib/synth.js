// A small piano-like synthesizer built on the Web Audio API (no sound files needed).
// The AudioContext is only created when someone actually plays a note, so the site
// stays silent until then, and browsers (especially iOS) allow audio after a tap.

let ctx = null;
let master = null;

function getContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// Play one note. Must be called from inside a click/keypress handler.
export function playNote(freq, { duration = 1.6 } = {}) {
  const ac = getContext();
  if (!ac) return false;
  const now = ac.currentTime;
  const voice = ac.createGain();
  voice.connect(master);
  // Piano-like envelope: very fast attack, then a long natural decay.
  voice.gain.setValueAtTime(0.0001, now);
  voice.gain.exponentialRampToValueAtTime(0.6, now + 0.008);
  voice.gain.exponentialRampToValueAtTime(0.18, now + 0.25);
  voice.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // A few harmonics give the tone some body; higher ones are quieter.
  [
    [1, 1, "triangle"],
    [2, 0.35, "sine"],
    [3, 0.12, "sine"],
    [4, 0.05, "sine"],
  ].forEach(([mult, level, type]) => {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq * mult;
    g.gain.value = level;
    osc.connect(g);
    g.connect(voice);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  });
  return true;
}

// For tests: forget the shared context.
export function _resetSynth() {
  ctx = null;
  master = null;
}
