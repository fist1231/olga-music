// Music math for the mini keyboard.
// MIDI note numbers: middle C (C4) is 60, A4 is 69 and sounds at 440 Hz.

const NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];

export function frequency(midi) {
  // Each semitone multiplies the frequency by the twelfth root of 2.
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function noteName(midi) {
  const octave = Math.floor(midi / 12) - 1;
  return `${NAMES[midi % 12]}${octave}`;
}

export function isBlack(midi) {
  return NAMES[midi % 12].includes("♯");
}

// Computer-keyboard letters for "musical typing", laid out like a piano:
// the home row plays white keys, the row above plays the black keys between them.
const SHORTCUTS = { 60: "a", 61: "w", 62: "s", 63: "e", 64: "d", 65: "f", 66: "t", 67: "g", 68: "y", 69: "h", 70: "u", 71: "j", 72: "k" };

// One octave, C4 to C5.
export const OCTAVE = Array.from({ length: 13 }, (_, i) => {
  const midi = 60 + i;
  return { midi, name: noteName(midi), black: isBlack(midi), key: SHORTCUTS[midi], freq: frequency(midi) };
});

export const C_MAJOR_SCALE = [60, 62, 64, 65, 67, 69, 71, 72];

export function noteForKey(key) {
  const k = String(key).toLowerCase();
  return OCTAVE.find((n) => n.key === k) || null;
}
