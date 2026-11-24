import { describe, expect, it } from "vitest";
import { C_MAJOR_SCALE, OCTAVE, frequency, isBlack, noteForKey, noteName } from "./notes.js";

describe("frequency", () => {
  it("tunes A4 to 440 Hz", () => {
    expect(frequency(69)).toBe(440);
  });

  it("doubles every octave", () => {
    expect(frequency(81)).toBeCloseTo(880, 6);
    expect(frequency(57)).toBeCloseTo(220, 6);
  });

  it("puts middle C at about 261.63 Hz", () => {
    expect(frequency(60)).toBeCloseTo(261.63, 2);
  });
});

describe("note names", () => {
  it("names middle C and its neighbours", () => {
    expect(noteName(60)).toBe("C4");
    expect(noteName(61)).toBe("C♯4");
    expect(noteName(72)).toBe("C5");
  });

  it("knows which keys are black", () => {
    expect([60, 61, 62, 63, 64, 65, 66].map(isBlack)).toEqual([false, true, false, true, false, false, true]);
  });
});

describe("the playable octave", () => {
  it("runs from C4 to C5 with 8 white and 5 black keys", () => {
    expect(OCTAVE[0].name).toBe("C4");
    expect(OCTAVE.at(-1).name).toBe("C5");
    expect(OCTAVE.filter((n) => !n.black)).toHaveLength(8);
    expect(OCTAVE.filter((n) => n.black)).toHaveLength(5);
  });

  it("gives every key a unique typing shortcut", () => {
    const keys = OCTAVE.map((n) => n.key);
    expect(keys.every(Boolean)).toBe(true);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("maps typed letters to notes, ignoring case and unknown keys", () => {
    expect(noteForKey("a").name).toBe("C4");
    expect(noteForKey("H").name).toBe("A4");
    expect(noteForKey("w").name).toBe("C♯4");
    expect(noteForKey("z")).toBeNull();
  });

  it("plays a C major scale on white keys only", () => {
    expect(C_MAJOR_SCALE.map(noteName)).toEqual(["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"]);
    expect(C_MAJOR_SCALE.some(isBlack)).toBe(false);
  });
});
