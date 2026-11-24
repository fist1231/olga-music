import { describe, expect, it } from "vitest";
import { calendar, formatDate, policies, studio, tuition } from "./studio.js";

// These check that the data is internally consistent (useful when updating it each year).
// The exact prices and dates are pinned separately by the browser tests in e2e/content.spec.js.

describe("tuition", () => {
  it("offers 30, 45 and 60 minute lessons", () => {
    expect(tuition.rates.map((r) => r.minutes)).toEqual([30, 45, 60]);
  });

  it("has a whole-dollar studio and home rate for every length", () => {
    for (const r of tuition.rates) {
      expect(Number.isInteger(r.studio)).toBe(true);
      expect(Number.isInteger(r.home)).toBe(true);
    }
  });

  it("charges more for in-home lessons than in-studio ones", () => {
    for (const r of tuition.rates) expect(r.home).toBeGreaterThan(r.studio);
  });

  it("charges more for longer lessons", () => {
    const studioRates = tuition.rates.map((r) => r.studio);
    expect([...studioRates].sort((a, b) => a - b)).toEqual(studioRates);
  });

  it("is billed in 9 payments for 36 lessons", () => {
    expect(tuition.monthlyPayments).toBe(9);
    expect(tuition.lessonsPerYear).toBe(36);
  });
});

describe("calendar", () => {
  const ms = (iso) => Date.parse(`${iso}T00:00:00Z`);

  it("uses full ISO dates", () => {
    const all = [calendar.firstDay, calendar.lastDay, ...calendar.breaks.flatMap((b) => [b.start, b.end])];
    for (const d of all) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("starts before it ends", () => {
    expect(ms(calendar.firstDay)).toBeLessThan(ms(calendar.lastDay));
  });

  it("keeps every break inside the school year, in order, each ending after it starts", () => {
    let previousEnd = ms(calendar.firstDay);
    for (const b of calendar.breaks) {
      expect(ms(b.start)).toBeGreaterThan(previousEnd);
      expect(ms(b.end)).toBeGreaterThan(ms(b.start));
      expect(ms(b.end)).toBeLessThan(ms(calendar.lastDay));
      previousEnd = ms(b.end);
    }
  });

  it("lets winter break cross into the new year", () => {
    const winter = calendar.breaks.find((b) => b.name === "Winter Break");
    expect(winter.start.slice(0, 4)).not.toBe(winter.end.slice(0, 4));
  });
});

describe("formatDate", () => {
  it("writes dates out in words without time-zone drift", () => {
    expect(formatDate("2026-09-01")).toBe("September 1, 2026");
    expect(formatDate("2027-01-03", { year: false })).toBe("January 3");
  });
});

describe("studio details", () => {
  it("has a dialable phone link matching the displayed number", () => {
    expect(studio.phoneHref).toBe(`tel:+1${studio.phone.replace(/\D/g, "")}`);
  });

  it("has a plausible email address", () => {
    expect(studio.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]+$/);
  });

  it("gives every policy an id, title and at least one point", () => {
    for (const p of policies) {
      expect(p.id).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.points.length).toBeGreaterThan(0);
    }
  });
});
