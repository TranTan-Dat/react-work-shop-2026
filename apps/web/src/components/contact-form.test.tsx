import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { postContact } from "../api/contact";
import { ContactForm } from "./contact-form";

vi.mock("../api/contact", () => ({
  postContact: vi.fn()
}));

function renderForm() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ContactForm />
    </QueryClientProvider>
  );
}

describe("ContactForm", () => {
  it("shows validation errors when required fields are empty", async () => {
    renderForm();
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Message is required")).toBeInTheDocument();
    expect(postContact).not.toHaveBeenCalled();
  });

  it("submits the form and shows a success message", async () => {
    vi.mocked(postContact).mockResolvedValue({
      success: true,
      message: "Your message has been sent successfully."
    });
    renderForm();

    await userEvent.type(screen.getByLabelText("Your name"), "Ada Lovelace");
    await userEvent.type(screen.getByLabelText("Email address"), "ada@example.com");
    await userEvent.type(screen.getByLabelText("Message"), "Hello there");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(postContact).toHaveBeenCalled();
    });
    expect(vi.mocked(postContact).mock.calls[0]?.[0]).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      subject: "",
      message: "Hello there"
    });
    expect(
      await screen.findByText("Your message has been sent successfully.")
    ).toBeInTheDocument();
  });
});
