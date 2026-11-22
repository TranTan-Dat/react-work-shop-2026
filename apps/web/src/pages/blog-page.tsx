import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { Container } from "../components/container";
import { Pagination } from "../components/pagination";
import { EmptyState, ErrorMessage } from "../components/query-state";
import { BlogSidebar } from "../features/blog/components/blog-sidebar";
import { PostCard } from "../features/blog/components/post-card";
import { usePosts } from "../features/blog/hooks/use-posts";
import { filterPosts, POSTS_PER_PAGE } from "../features/blog/utils";
import { paginate } from "../features/products/utils";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

export function BlogPage() {
  const [params, setParams] = useSearchParams();
  const { data, isLoading, isError, refetch } = usePosts();
  const search = params.get("q") ?? "";
  const category = params.get("category") ?? undefined;
  const page = Number.parseInt(params.get("page") ?? "1", 10);

  const result = useMemo(
    () => paginate(filterPosts(data ?? [], { search, category }), page, POSTS_PER_PAGE),
    [data, search, category, page],
  );

  function update(changes: Record<string, string | undefined>, resetPage = true) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (resetPage) next.delete("page");
    setParams(next, { replace: true });
  }

  return (
    <>
      <PageBanner title="Blog" />
      <Container className="grid gap-12 py-[72px] lg:grid-cols-[minmax(0,817px)_minmax(0,1fr)] lg:gap-8" width={1240}>
        <div className="grid content-start gap-12">
          {isLoading ? <div aria-busy="true" className="h-[500px] animate-pulse rounded-[10px] bg-beige" /> : null}
          {isError ? <ErrorMessage message="Unable to load posts." onRetry={() => void refetch()} /> : null}
          {data && result.total === 0 ? <EmptyState>No posts found.</EmptyState> : null}
          {result.items.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          <div className="lg:flex lg:justify-end">
            <Pagination
            onPageChange={(next) => update({ page: next === 1 ? undefined : String(next) }, false)}
            page={result.page}
            pageCount={result.pageCount}
          />
          </div>
        </div>
        <BlogSidebar
          category={category}
          onCategory={(value) => update({ category: value })}
          onSearch={(value) => update({ q: value || undefined })}
          posts={data ?? []}
          search={search}
        />
      </Container>
      <FeatureBar />
    </>
  );
}
