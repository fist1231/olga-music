import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "./ContactForm.jsx";

async function fillRequired(user) {
  await user.type(screen.getByLabelText("Your name"), "Anna Smith");
  await user.type(screen.getByLabelText("Email"), "anna@example.com");
}

describe("ContactForm", () => {
  it("shows errors for the required fields and focuses the first one", async () => {
    const user = userEvent.setup();
    render(<ContactForm formspreeId="test123" />);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter your email so Olga can reply.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(screen.getByLabelText("Your name")).toHaveAttribute("aria-invalid", "true");
  });

  it("explains how to write a valid email", async () => {
    const user = userEvent.setup();
    render(<ContactForm formspreeId="test123" />);
    await user.type(screen.getByLabelText("Your name"), "Anna");
    await user.type(screen.getByLabelText("Email"), "anna@");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText(/like name@example.com/)).toBeInTheDocument();
  });

  it("does not send when the form isn't connected, and offers email and phone instead", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<ContactForm formspreeId="" />);
    await fillRequired(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(fetchSpy).not.toHaveBeenCalled();
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("isn’t connected yet");
    expect(alert.querySelector('a[href^="mailto:"]')).not.toBeNull();
    expect(alert.querySelector('a[href^="tel:"]')).not.toBeNull();
  });

  it("sends to Formspree and shows a confirmation", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));
    render(<ContactForm formspreeId="test123" />);
    await fillRequired(user);
    await user.click(screen.getByRole("radio", { name: "At our home" }));
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("heading", { name: "Message sent." })).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledOnce();
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://formspree.io/f/test123");
    expect(options.method).toBe("POST");
    expect(options.body.get("email")).toBe("anna@example.com");
    expect(options.body.get("location")).toBe("At our home");
  });

  it("shows an error and keeps the form when sending fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 500 }));
    render(<ContactForm formspreeId="test123" />);
    await fillRequired(user);
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("didn’t send");
    expect(screen.getByLabelText("Your name")).toHaveValue("Anna Smith");
  });
});
