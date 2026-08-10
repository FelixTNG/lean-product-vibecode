import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("Hello Product", () => {
  it("shows a result after submitting the form", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Name"), "Ada");
    const numberInput = screen.getByLabelText("Number");
    await user.clear(numberInput);
    await user.type(numberInput, "4");
    await user.click(screen.getByRole("button", { name: "Calculate" }));

    expect(screen.getByText("Hello, Ada.")).toBeTruthy();
    expect(screen.getByText(/Double of 4 is 8/)).toBeTruthy();
  });
});
