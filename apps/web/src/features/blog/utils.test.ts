import { describe, expect, it } from "vitest";
import type { Post } from "./types";
import { countByCategory, filterPosts, formatPostDate } from "./utils";

const post = (id: number, title: string, category: string): Post => ({
  id,
  slug: `p${id}`,
  title,
  excerpt: `${title} excerpt`,
  coverImage: "",
  category,
  author: "Admin",
  publishedAt: "2026-07-01",
});
const posts = [post(1, "Small Space", "Design"), post(2, "Texture", "Styling"), post(3, "Outdoor", "Design")];

describe("blog utils", () => {
  it("formats dates and tolerates bad input", () => {
    expect(formatPostDate("2026-07-01")).toBe("01 Jul 2026");
    expect(formatPostDate("nope")).toBe("nope");
  });

  it("filters by search and category", () => {
    expect(filterPosts(posts, {})).toHaveLength(3);
    expect(filterPosts(posts, { search: " texture " }).map((p) => p.id)).toEqual([2]);
    expect(filterPosts(posts, { category: "Design" }).map((p) => p.id)).toEqual([1, 3]);
    expect(filterPosts(posts, { category: "Design", search: "outdoor" }).map((p) => p.id)).toEqual([3]);
  });

  it("counts categories alphabetically", () => {
    expect(countByCategory(posts)).toEqual([
      { name: "Design", count: 2 },
      { name: "Styling", count: 1 },
    ]);
  });
});
