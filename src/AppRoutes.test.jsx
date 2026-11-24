import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("routes", () => {
  it.each([
    ["/", "Classical piano lessons in Falls Church."],
    ["/lessons", "Lessons & tuition"],
    ["/about", "About Olga"],
    ["/contact", "Book a first meeting"],
  ])("%s shows its main heading", (path, heading) => {
    renderAt(path);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });

  it("shows a helpful page for unknown addresses", () => {
    renderAt("/no-such-page");
    expect(screen.getByRole("heading", { level: 1, name: "This page isn’t here." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to the home page" })).toHaveAttribute("href", "/");
  });

  it("has exactly one main heading on every page", () => {
    for (const path of ["/", "/lessons", "/about", "/contact"]) {
      const { unmount } = renderAt(path);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      unmount();
    }
  });
});
