export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
};

export type PostDetail = Omit<Post, "excerpt"> & {
  content: Array<{ type: string; text: string }>;
  relatedPostIds?: number[];
};
