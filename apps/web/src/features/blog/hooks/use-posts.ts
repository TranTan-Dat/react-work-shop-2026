import { useQuery } from "@tanstack/react-query";
import { getPostDetails, getPosts } from "../api/blog-api";

export function usePosts() {
  return useQuery({ queryKey: ["posts", "list"], queryFn: getPosts, select: (data) => data.items });
}

export function usePostDetail(slug: string | undefined) {
  return useQuery({
    queryKey: ["posts", "details"],
    queryFn: getPostDetails,
    select: (data) => data.items.find((post) => post.slug === slug) ?? null,
    enabled: Boolean(slug),
  });
}
