import "./KeyBand.css";

// A decorative strip of piano keys drawn with CSS.
// With `animate`, the keys press down once in a rising arpeggio when the page loads (silent).
const OCTAVES = 16; // enough to fill very wide screens; extra keys are clipped
// Black keys sit after these white keys within an octave (C, D, F, G, A).
const BLACK_AFTER = [0, 1, 3, 4, 5];

export default function KeyBand({ size = "large", animate = false }) {
  return (
    <div className={`keyband keyband-${size} ${animate ? "keyband-animate" : ""}`} aria-hidden="true">
      {Array.from({ length: OCTAVES }, (_, o) => (
        <div className="keyband-octave" key={o}>
          {Array.from({ length: 7 }, (_, w) => (
            <span className="kb-white" key={w} style={{ "--i": o * 7 + w }} />
          ))}
          {BLACK_AFTER.map((w) => (
            <span className="kb-black" key={`b${w}`} style={{ "--pos": w + 1 }} />
          ))}
        </div>
      ))}
    </div>
  );
}
