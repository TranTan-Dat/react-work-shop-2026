import { Link } from "react-router";
import { SearchIcon } from "../../../components/icons";
import { cn } from "../../../utils/cn";
import type { Post } from "../types";
import { countByCategory, formatPostDate } from "../utils";

type BlogSidebarProps = {
  posts: Post[];
  search: string;
  category?: string;
  onSearch: (value: string) => void;
  onCategory: (value: string | undefined) => void;
};

export function BlogSidebar({ posts, search, category, onSearch, onCategory }: BlogSidebarProps) {
  const categories = countByCategory(posts);

  return (
    <aside aria-label="Blog sidebar" className="grid content-start gap-14 lg:px-8">
      <form className="relative" onSubmit={(event) => event.preventDefault()} role="search">
        <input
          aria-label="Search posts"
          className="h-[58px] w-full rounded-[10px] border border-subtle px-5 pr-14 outline-none focus-visible:ring-2 focus-visible:ring-brand"
          onChange={(event) => onSearch(event.target.value)}
          type="search"
          value={search}
        />
        <SearchIcon aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2" height={22} width={22} />
      </form>

      <section aria-labelledby="blog-categories">
        <h2 className="text-2xl font-medium" id="blog-categories">
          Categories
        </h2>
        <ul className="mt-6 grid gap-8">
          {categories.map((item) => (
            <li key={item.name}>
              <button
                aria-pressed={item.name === category}
                className={cn("flex w-full items-center justify-between text-left text-subtle hover:text-brand", item.name === category && "text-brand")}
                onClick={() => onCategory(item.name === category ? undefined : item.name)}
                type="button"
              >
                <span>{item.name}</span>
                <span>{item.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent-posts">
        <h2 className="text-2xl font-medium" id="recent-posts">
          Recent Posts
        </h2>
        <ul className="mt-6 grid gap-5">
          {posts.slice(0, 5).map((post) => (
            <li key={post.id}>
              <Link className="flex items-center gap-3" to={`/blog/${post.slug}`}>
                <img alt="" className="h-[80px] w-[80px] shrink-0 rounded-[10px] object-cover" loading="lazy" src={post.coverImage} />
                <span>
                  <span className="block text-sm leading-5">{post.title}</span>
                  <span className="block text-xs text-subtle">{formatPostDate(post.publishedAt)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
