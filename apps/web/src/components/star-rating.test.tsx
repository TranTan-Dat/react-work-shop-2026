import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StarRating } from "./star-rating";

describe("StarRating", () => {
  it("exposes the rating via an accessible label", () => {
    render(<StarRating rating={4.8} />);
    expect(screen.getByRole("img", { name: "Rated 4.8 out of 5" })).toBeInTheDocument();
  });

  it("renders one star per outOf value", () => {
    const { container } = render(<StarRating outOf={3} rating={2} />);
    expect(container.querySelectorAll("svg")).toHaveLength(3);
  });
});
