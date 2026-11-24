import { describe, expect, it } from "vitest";
import { validate } from "./validate.js";

const ok = { name: "Anna Smith", email: "anna@example.com", phone: "" };

describe("contact form validation", () => {
  it("accepts a complete form", () => {
    expect(validate(ok)).toEqual({});
  });

  it("requires a name", () => {
    expect(validate({ ...ok, name: "   " }).name).toBe("Enter your name.");
  });

  it("requires an email", () => {
    expect(validate({ ...ok, email: "" }).email).toBe("Enter your email so Olga can reply.");
  });

  it("rejects an email without a domain", () => {
    expect(validate({ ...ok, email: "anna@" }).email).toMatch(/like name@example.com/);
  });

  it("allows a blank phone but rejects a too-short one", () => {
    expect(validate({ ...ok, phone: "" }).phone).toBeUndefined();
    expect(validate({ ...ok, phone: "703-919" }).phone).toMatch(/10-digit/);
    expect(validate({ ...ok, phone: "(703) 919-1736" }).phone).toBeUndefined();
  });
});
