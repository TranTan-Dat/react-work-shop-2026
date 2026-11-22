import { Link } from "react-router";
import { AdminIcon, CalendarIcon, TagIcon } from "../../../components/icons";
import type { Post } from "../types";
import { formatPostDate } from "../utils";

export function PostMeta({ post }: { post: Pick<Post, "author" | "publishedAt" | "category"> }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-base text-subtle">
      <li className="flex items-center gap-2">
        <AdminIcon height={16} width={16} />
        {post.author}
      </li>
      <li className="flex items-center gap-2">
        <CalendarIcon height={16} width={16} />
        {formatPostDate(post.publishedAt)}
      </li>
      <li className="flex items-center gap-2">
        <TagIcon height={16} width={16} />
        {post.category}
      </li>
    </ul>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article>
      <Link to={`/blog/${post.slug}`}>
        <img alt={post.title} className="h-[300px] w-full rounded-[10px] object-cover md:h-[500px]" loading="lazy" src={post.coverImage} />
      </Link>
      <div className="mt-3">
        <PostMeta post={post} />
        <h2 className="mt-2 text-[30px] font-medium leading-[45px]">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="mt-2 text-subtle">{post.excerpt}</p>
        <Link className="mt-8 inline-block border-b border-black pb-1" to={`/blog/${post.slug}`}>
          Read more
        </Link>
      </div>
    </article>
  );
}
