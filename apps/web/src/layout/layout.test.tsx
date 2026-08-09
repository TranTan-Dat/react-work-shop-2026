import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { Layout } from "./layout";

describe("Layout", () => {
  it("renders the header, routed child content, and footer", () => {
    const router = createMemoryRouter(
      [
        {
          element: <Layout />,
          children: [{ index: true, element: <div>Page content</div> }]
        }
      ],
      { initialEntries: ["/"] }
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByText("Furniro")).toBeInTheDocument();
    expect(screen.getByText("Page content")).toBeInTheDocument();
    expect(screen.getByText("Furniro.")).toBeInTheDocument();
  });
});
