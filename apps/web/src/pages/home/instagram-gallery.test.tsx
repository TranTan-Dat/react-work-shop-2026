import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InstagramGallery } from "./instagram-gallery";

describe("InstagramGallery", () => {
  it("renders the section heading and ten gallery images", () => {
    const { container } = render(<InstagramGallery />);
    expect(screen.getByText("#FuniroFurniture")).toBeInTheDocument();
    expect(container.querySelectorAll("img")).toHaveLength(10);
  });
});
