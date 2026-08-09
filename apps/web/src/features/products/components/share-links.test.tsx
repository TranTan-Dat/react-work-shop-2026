import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShareLinks } from "./share-links";

describe("ShareLinks", () => {
  it("renders nothing when there are no links", () => {
    const { container } = render(<ShareLinks links={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders one accessible icon per platform", () => {
    render(
      <ShareLinks
        links={[
          { platform: "facebook", label: "Facebook" },
          { platform: "linkedin", label: "LinkedIn" },
          { platform: "twitter", label: "Twitter" }
        ]}
      />
    );
    expect(screen.getByLabelText("Facebook")).toBeInTheDocument();
    expect(screen.getByLabelText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByLabelText("Twitter")).toBeInTheDocument();
  });
});
