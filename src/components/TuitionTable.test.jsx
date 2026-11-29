import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import TuitionTable from "./TuitionTable.jsx";

const rates = [
  { minutes: 30, studio: 100 },
  { minutes: 60, studio: 200 },
];

describe("TuitionTable", () => {
  it("shows the monthly price for each lesson length", () => {
    render(<TuitionTable rates={rates} />);
    expect(screen.getByTestId("price-30")).toHaveTextContent("$100");
    expect(screen.getByTestId("price-60")).toHaveTextContent("$200");
  });

  it("is a real table with a row per lesson length", () => {
    render(<TuitionTable rates={rates} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: /30\s*minutes/ })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: /60\s*minutes/ })).toBeInTheDocument();
  });
});
