import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "@/App";

afterEach(() => {
  cleanup();
});

describe("Northwind Landing", () => {
  it("shows the hero and accepts a contact form without a Sheet URL", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("heading", { name: /clear site for your business/i })).toBeTruthy();

    const form = screen.getByRole("form");
    await user.type(within(form).getByLabelText("Name"), "Ada");
    await user.type(within(form).getByLabelText("Email"), "ada@example.com");
    await user.type(within(form).getByLabelText("Message"), "Hello from the demo");
    await user.click(within(form).getByRole("button", { name: "Send message" }));

    expect(await screen.findByText(/No Google Sheet URL yet/i)).toBeTruthy();
  });

  it("shows a plain-language error when email is missing", async () => {
    const user = userEvent.setup();
    render(<App />);

    const form = screen.getByRole("form");
    await user.type(within(form).getByLabelText("Name"), "Ada");
    await user.type(within(form).getByLabelText("Message"), "Hello");
    await user.click(within(form).getByRole("button", { name: "Send message" }));

    expect(within(form).getByText("Please enter a valid email.")).toBeTruthy();
  });
});
