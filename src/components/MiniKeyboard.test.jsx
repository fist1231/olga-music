import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MiniKeyboard from "./MiniKeyboard.jsx";
import { playNote, _resetSynth } from "../lib/synth.js";

describe("MiniKeyboard", () => {
  it("draws one octave: C4 to C5 as 13 labelled keys", () => {
    render(<MiniKeyboard play={vi.fn()} />);
    const group = screen.getByRole("group", { name: /Piano keyboard/ });
    expect(group.querySelectorAll("button.mk-key")).toHaveLength(13);
    expect(screen.getByRole("button", { name: /^C4/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^C sharp 4/ })).toBeInTheDocument();
  });

  it("plays the right pitch when a key is clicked", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    render(<MiniKeyboard play={play} />);
    await user.click(screen.getByRole("button", { name: /^A4/ }));
    expect(play).toHaveBeenCalledOnce();
    expect(play.mock.calls[0][0]).toBeCloseTo(440, 5);
  });

  it("plays a key with Enter when it has keyboard focus", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    render(<MiniKeyboard play={play} />);
    screen.getByRole("button", { name: /^C4/ }).focus();
    await user.keyboard("{Enter}");
    expect(play).toHaveBeenCalledOnce();
    expect(play.mock.calls[0][0]).toBeCloseTo(261.63, 1);
  });

  it("responds to typed letters only while focus is inside the keyboard", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    render(
      <>
        <input aria-label="elsewhere" />
        <MiniKeyboard play={play} />
      </>,
    );
    screen.getByLabelText("elsewhere").focus();
    await user.keyboard("h");
    expect(play).not.toHaveBeenCalled();

    screen.getByRole("button", { name: /^C4/ }).focus();
    await user.keyboard("h");
    expect(play).toHaveBeenCalledOnce();
    expect(play.mock.calls[0][0]).toBeCloseTo(440, 5);
  });

  it("marks a key as pressed while it sounds", () => {
    render(<MiniKeyboard play={vi.fn()} />);
    const key = screen.getByRole("button", { name: /^E4/ });
    fireEvent.pointerDown(key, { pointerType: "touch" });
    expect(key).toHaveClass("is-down");
  });

  it("stays silent when the sound is switched off", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    render(<MiniKeyboard play={play} />);
    await user.click(screen.getByRole("button", { name: "Sound on" }));
    expect(screen.getByRole("button", { name: "Sound off" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: /^G4/ }));
    expect(play).not.toHaveBeenCalled();
  });

  it("plays the first scale note immediately, inside the click", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    render(<MiniKeyboard play={play} />);
    await user.click(screen.getByRole("button", { name: "Play a C major scale" }));
    expect(play).toHaveBeenCalledOnce();
    expect(play.mock.calls[0][0]).toBeCloseTo(261.63, 1);
  });
});

describe("synth", () => {
  it("creates no audio context until a note is played", () => {
    _resetSynth();
    const made = [];
    const fakeParam = () => ({ value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} });
    window.AudioContext = class {
      constructor() {
        made.push(this);
        this.state = "running";
        this.currentTime = 0;
        this.destination = {};
      }
      createGain() {
        return { gain: fakeParam(), connect() {} };
      }
      createOscillator() {
        return { frequency: fakeParam(), connect() {}, start() {}, stop() {} };
      }
      resume() {}
    };
    render(<MiniKeyboard />);
    expect(made).toHaveLength(0);
    expect(playNote(440)).toBe(true);
    expect(made).toHaveLength(1);
    playNote(523.25);
    expect(made).toHaveLength(1); // reused, not recreated
    delete window.AudioContext;
    _resetSynth();
  });
});
