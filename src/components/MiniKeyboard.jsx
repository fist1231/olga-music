import { useEffect, useRef, useState } from "react";
import { C_MAJOR_SCALE, OCTAVE, noteForKey } from "../lib/notes.js";
import { playNote } from "../lib/synth.js";
import "./MiniKeyboard.css";

const spoken = (name) => name.replace("♯", " sharp ");  // "C♯4" -> "C sharp 4" for screen readers

// One playable octave. Silent until someone presses a key.
// `play` is injectable so tests can check which frequency would sound.
export default function MiniKeyboard({ play = playNote }) {
  const [down, setDown] = useState(() => new Set());
  const [muted, setMuted] = useState(false);
  const [playingScale, setPlayingScale] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function flash(midi) {
    setDown((s) => new Set(s).add(midi));
    timers.current.push(
      setTimeout(() => {
        setDown((s) => {
          const n = new Set(s);
          n.delete(midi);
          return n;
        });
      }, 220),
    );
  }

  function strike(note) {
    flash(note.midi);
    if (!muted) play(note.freq);
  }

  // Letter shortcuts only work while focus is inside this widget (never page-wide).
  function onKeyDown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const note = noteForKey(e.key);
    if (!note) return;
    e.preventDefault();
    strike(note);
  }

  function playScale() {
    if (playingScale) return;
    setPlayingScale(true);
    C_MAJOR_SCALE.forEach((midi, i) => {
      const note = OCTAVE.find((n) => n.midi === midi);
      if (i === 0) strike(note); // first note inside the click, so browsers allow the sound
      else timers.current.push(setTimeout(() => strike(note), i * 260));
    });
    timers.current.push(setTimeout(() => setPlayingScale(false), C_MAJOR_SCALE.length * 260 + 200));
  }

  const whites = OCTAVE.filter((n) => !n.black);

  return (
    <div className="mk">
      <div
        className="mk-board"
        role="group"
        aria-label="Piano keyboard, one octave from C4 to C5. Press a key, or type the letter shown on it."
        onKeyDown={onKeyDown}
        tabIndex={-1}
      >
        <div className="mk-whites">
          {whites.map((n) => (
            <button
              key={n.midi}
              type="button"
              className={`mk-key mk-white ${down.has(n.midi) ? "is-down" : ""}`}
              aria-keyshortcuts={n.key.toUpperCase()}
              data-note={n.name}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse" || e.button === 0) strike(n);
              }}
              onClick={(e) => {
                // Keyboard activation (Enter/Space) arrives as a click with no pointer.
                if (e.detail === 0) strike(n);
              }}
            >
              <span className="mk-label">{n.name}</span>
              <span className="mk-shortcut" aria-hidden="true">
                {n.key.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
        {OCTAVE.filter((n) => n.black).map((n) => {
          // Position each black key on the line between its two white neighbours.
          const leftWhites = whites.filter((w) => w.midi < n.midi).length;
          return (
            <button
              key={n.midi}
              type="button"
              className={`mk-key mk-black ${down.has(n.midi) ? "is-down" : ""}`}
              style={{ "--at": leftWhites, "--whites": whites.length }}
              aria-label={spoken(n.name)}
              aria-keyshortcuts={n.key.toUpperCase()}
              data-note={n.name}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse" || e.button === 0) strike(n);
              }}
              onClick={(e) => {
                if (e.detail === 0) strike(n);
              }}
            >
              <span className="mk-shortcut" aria-hidden="true">
                {n.key.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mk-controls">
        <button type="button" className="btn btn-light" onClick={playScale} disabled={playingScale}>
          {playingScale ? "Playing…" : "Play a C major scale"}
        </button>
        <button type="button" className="btn btn-outline" aria-pressed={muted} onClick={() => setMuted((m) => !m)}>
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}
