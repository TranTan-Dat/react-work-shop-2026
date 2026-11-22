import { Link, useParams } from "react-router";
import { Container } from "../components/container";
import { EmptyState, ErrorMessage } from "../components/query-state";
import { PostMeta } from "../features/blog/components/post-card";
import { usePostDetail } from "../features/blog/hooks/use-posts";
import { PageBanner } from "../layout/page-banner";

export function PostDetailPage() {
  const { slug } = useParams();
  const { data: post, isLoading, isError, refetch } = usePostDetail(slug);

  return (
    <>
      <PageBanner title="Blog" trail={[{ label: "Blog", to: "/blog" }, ...(post ? [{ label: post.title }] : [])]} />
      <Container className="py-16" width={1183}>
        {isLoading ? <div aria-busy="true" className="h-[400px] animate-pulse rounded-[10px] bg-beige" /> : null}
        {isError ? <ErrorMessage message="Unable to load this post." onRetry={() => void refetch()} /> : null}
        {post === null ? <EmptyState>Post not found.</EmptyState> : null}
        {post ? (
          <article className="mx-auto max-w-[817px]">
            <img alt={post.title} className="h-[300px] w-full rounded-[10px] object-cover md:h-[500px]" src={post.coverImage} />
            <div className="mt-6">
              <PostMeta post={post} />
              <h1 className="mt-3 text-4xl font-medium leading-tight">{post.title}</h1>
              <div className="mt-6 grid gap-5 text-subtle">
                {post.content.map((block) => (
                  <p key={block.text}>{block.text}</p>
                ))}
              </div>
            </div>
          </article>
        ) : null}
        <p className="mt-12 text-center">
          <Link className="border-b border-black pb-1" to="/blog">
            Back to blog
          </Link>
        </p>
      </Container>
    </>
  );
}
