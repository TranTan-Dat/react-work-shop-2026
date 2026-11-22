import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("renders nothing for a single page", () => {
    const { container } = render(<Pagination onPageChange={() => {}} page={1} pageCount={1} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("marks the current page and changes pages", async () => {
    const onPageChange = vi.fn();
    render(<Pagination onPageChange={onPageChange} page={1} pageCount={3} />);

    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");

    await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
  });

  it("disables Next on the last page", () => {
    render(<Pagination onPageChange={() => {}} page={3} pageCount={3} />);
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
});
