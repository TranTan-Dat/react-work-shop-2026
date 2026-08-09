import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProductToolbar } from "./product-toolbar";

describe("ProductToolbar", () => {
  it("shows the result range and total", () => {
    render(
      <ProductToolbar
        pageSize={8}
        pageSizeOptions={[8, 16]}
        rangeEnd={8}
        rangeStart={1}
        resultCount={8}
        sort="default"
        onPageSizeChange={vi.fn()}
        onSortChange={vi.fn()}
      />
    );
    expect(screen.getByText("Showing 1-8 of 8 results")).toBeInTheDocument();
  });

  it("shows a no-results message when the count is zero", () => {
    render(
      <ProductToolbar
        pageSize={8}
        pageSizeOptions={[8, 16]}
        rangeEnd={0}
        rangeStart={0}
        resultCount={0}
        sort="default"
        onPageSizeChange={vi.fn()}
        onSortChange={vi.fn()}
      />
    );
    expect(screen.getByText("No results")).toBeInTheDocument();
  });

  it("calls onPageSizeChange when the Show select changes", async () => {
    const onPageSizeChange = vi.fn();
    render(
      <ProductToolbar
        pageSize={8}
        pageSizeOptions={[8, 16]}
        rangeEnd={8}
        rangeStart={1}
        resultCount={8}
        sort="default"
        onPageSizeChange={onPageSizeChange}
        onSortChange={vi.fn()}
      />
    );
    await userEvent.selectOptions(screen.getByLabelText(/Show/i), "16");
    expect(onPageSizeChange).toHaveBeenCalledWith(16);
  });

  it("calls onSortChange when the Sort select changes", async () => {
    const onSortChange = vi.fn();
    render(
      <ProductToolbar
        pageSize={8}
        pageSizeOptions={[8, 16]}
        rangeEnd={8}
        rangeStart={1}
        resultCount={8}
        sort="default"
        onPageSizeChange={vi.fn()}
        onSortChange={onSortChange}
      />
    );
    await userEvent.selectOptions(screen.getByLabelText(/Sort by/i), "price-asc");
    expect(onSortChange).toHaveBeenCalledWith("price-asc");
  });
});
