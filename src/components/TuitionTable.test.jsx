import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TuitionTable from "./TuitionTable.jsx";

const rates = [
  { minutes: 30, studio: 100, home: 150 },
  { minutes: 60, studio: 200, home: 250 },
];

describe("TuitionTable", () => {
  it("shows in-studio prices by default", () => {
    render(<TuitionTable rates={rates} />);
    expect(screen.getByRole("button", { name: "In the studio" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("price-30")).toHaveTextContent("$100");
    expect(screen.getByTestId("price-60")).toHaveTextContent("$200");
  });

  it("switches to in-home prices and back", async () => {
    const user = userEvent.setup();
    render(<TuitionTable rates={rates} />);

    await user.click(screen.getByRole("button", { name: "At your home" }));
    expect(screen.getByRole("button", { name: "At your home" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("price-30")).toHaveTextContent("$150");
    expect(screen.getByTestId("price-60")).toHaveTextContent("$250");

    await user.click(screen.getByRole("button", { name: "In the studio" }));
    expect(screen.getByTestId("price-30")).toHaveTextContent("$100");
  });

  it("is a real table with a row per lesson length", () => {
    render(<TuitionTable rates={rates} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: /30\s*minutes/ })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: /60\s*minutes/ })).toBeInTheDocument();
  });
});
