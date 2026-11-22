import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { endpoints } from "../app/config";
import { renderApp } from "../test/render";

describe("ContactPage", () => {
  it("renders contact information", async () => {
    renderApp("/contact");

    expect(await screen.findByRole("heading", { name: "Get In Touch With Us" })).toBeInTheDocument();
    expect(screen.getByText("Working Time")).toBeInTheDocument();
  });

  it("validates the form", async () => {
    renderApp("/contact");
    const user = userEvent.setup();

    await user.click(await screen.findByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Name must be at least 2 characters")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Message must be at least 10 characters")).toBeInTheDocument();
  });

  it("submits and resets the form", async () => {
    renderApp("/contact");
    const user = userEvent.setup();

    await user.type(await screen.findByLabelText("Your name"), "Ada");
    await user.type(screen.getByLabelText("Email address"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello, I have a question.");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText(/Your message has been sent/)).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveValue("");

    const { http } = await import("../lib/http");
    expect(vi.mocked(http.post)).toHaveBeenCalledWith(
      endpoints.contact,
      expect.objectContaining({ name: "Ada", email: "ada@example.com" }),
    );
  });

  it("shows an error when sending fails", async () => {
    const { http } = await import("../lib/http");
    vi.mocked(http.post).mockRejectedValue(new Error("fail"));
    renderApp("/contact");
    const user = userEvent.setup();

    await user.type(await screen.findByLabelText("Your name"), "Ada");
    await user.type(screen.getByLabelText("Email address"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello, I have a question.");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Unable to send your message. Please try again.")).toBeInTheDocument();
  });
});
