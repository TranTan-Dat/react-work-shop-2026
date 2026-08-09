import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProductGallery } from "./product-gallery";

const THUMBNAIL_1 = "/images/product/product-01.png";
const THUMBNAIL_2 = "/images/product/product-03.jpg";
const thumbnails = [THUMBNAIL_1, THUMBNAIL_2, "/images/product/product-08.png"];

describe("ProductGallery", () => {
  it("shows the active image in the main preview", () => {
    render(<ProductGallery active={THUMBNAIL_1} alt="Asgaard Sofa" thumbnails={thumbnails} />);
    expect(screen.getByAltText("Asgaard Sofa")).toHaveAttribute("src", THUMBNAIL_1);
  });

  it("swaps the main image when a thumbnail is clicked", async () => {
    render(<ProductGallery active={THUMBNAIL_1} alt="Asgaard Sofa" thumbnails={thumbnails} />);
    await userEvent.click(screen.getByLabelText("Show image 2"));
    expect(screen.getByAltText("Asgaard Sofa")).toHaveAttribute("src", THUMBNAIL_2);
  });
});
