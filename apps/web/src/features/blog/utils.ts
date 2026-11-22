import type { Post } from "./types";

export const POSTS_PER_PAGE = 3;

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

/** "2026-07-01" -> "01 Jul 2026" */
export function formatPostDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : dateFormatter.format(date);
}

export function filterPosts(posts: Post[], { search, category }: { search?: string; category?: string }): Post[] {
  const term = search?.trim().toLowerCase();

  return posts.filter(
    (post) =>
      (!category || post.category === category) &&
      (!term || post.title.toLowerCase().includes(term) || post.excerpt.toLowerCase().includes(term)),
  );
}

export function countByCategory(posts: Post[]): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }

  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
}
