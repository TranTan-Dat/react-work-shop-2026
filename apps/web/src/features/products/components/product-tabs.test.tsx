import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProductTabs } from "./product-tabs";

const tabs = [
  { key: "description", label: "Description", active: true, content: ["Description text."] },
  {
    key: "additional-information",
    label: "Additional Information",
    content: ["Additional info text."]
  },
  { key: "reviews", label: "Reviews [5]", content: ["Reviews text."] }
];

describe("ProductTabs", () => {
  it("shows the active tab's content by default", () => {
    render(<ProductTabs tabs={tabs} />);
    expect(screen.getByText("Description text.")).toBeInTheDocument();
    expect(screen.queryByText("Additional info text.")).not.toBeInTheDocument();
  });

  it("switches tab content when another tab is clicked", async () => {
    render(<ProductTabs tabs={tabs} />);
    await userEvent.click(screen.getByText("Additional Information"));
    expect(screen.getByText("Additional info text.")).toBeInTheDocument();
    expect(screen.queryByText("Description text.")).not.toBeInTheDocument();
  });

  it("renders nothing when there are no tabs", () => {
    const { container } = render(<ProductTabs tabs={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows the detail image gallery under the Description tab", () => {
    render(
      <ProductTabs
        detailImages={["/images/product/product-08.png", "/images/product/product-03.jpg"]}
        tabs={tabs}
      />
    );
    expect(screen.getAllByRole("presentation")).toHaveLength(2);
  });

  it("hides the detail image gallery on other tabs", async () => {
    render(
      <ProductTabs detailImages={["/images/product/product-08.png"]} tabs={tabs} />
    );
    await userEvent.click(screen.getByText("Additional Information"));
    expect(screen.queryAllByRole("presentation")).toHaveLength(0);
  });
});
