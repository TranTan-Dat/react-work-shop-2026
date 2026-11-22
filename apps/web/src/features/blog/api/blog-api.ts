import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { Post, PostDetail } from "../types";

export const getPosts = () => http.get<{ items: Post[] }>(endpoints.posts);
export const getPostDetails = () => http.get<{ items: PostDetail[] }>(endpoints.postDetails);
