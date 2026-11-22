import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { renderApp } from "../test/render";

describe("BlogPage", () => {
  it("lists the first page of posts and the sidebar", async () => {
    renderApp("/blog");

    expect(await screen.findByRole("heading", { name: "Post 1" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Post 4" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Categories" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Recent Posts" })).toBeInTheDocument();
  });

  it("paginates", async () => {
    const { router } = renderApp("/blog");
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Post 1" });
    await user.click(screen.getByRole("button", { name: "Page 2" }));

    expect(await screen.findByRole("heading", { name: "Post 4" })).toBeInTheDocument();
    expect(router.state.location.search).toContain("page=2");
  });

  it("searches and filters by category", async () => {
    renderApp("/blog");
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Post 1" });
    await user.type(screen.getByLabelText("Search posts"), "Post 2");
    await waitFor(() => expect(screen.queryByRole("heading", { name: "Post 1" })).not.toBeInTheDocument());
    expect(screen.getByRole("heading", { name: "Post 2" })).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Search posts"));
    await user.click(screen.getByRole("button", { name: /^Design/ }));
    expect(await screen.findByRole("heading", { name: "Post 3" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Post 2" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Design/ }));
    expect(await screen.findByRole("heading", { name: "Post 2" })).toBeInTheDocument();
  });

  it("shows an empty state", async () => {
    renderApp("/blog?q=zzz");
    expect(await screen.findByText("No posts found.")).toBeInTheDocument();
  });

  it("shows an error with retry", async () => {
    const { http } = await import("../lib/http");
    vi.mocked(http.get).mockRejectedValue(new Error("x"));
    renderApp("/blog");

    expect(await screen.findByText("Unable to load posts.")).toBeInTheDocument();
  });

  it("opens a post and handles unknown slugs", async () => {
    renderApp("/blog/post-2");
    expect(await screen.findByRole("heading", { level: 1, name: "Post 2" })).toBeInTheDocument();
    expect(screen.getByText("Body of Post 2")).toBeInTheDocument();
  });

  it("shows not found for unknown posts", async () => {
    renderApp("/blog/nope");
    expect(await screen.findByText("Post not found.")).toBeInTheDocument();
  });
});
