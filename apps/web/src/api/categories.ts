import { dummyJsonClient } from "../services/dummyjson-client";
import type { CategoriesResponse, Category } from "../types/category";

const CATEGORIES_PATH = "/c/796e-8dd2-4c34-8a9c";

export async function getCategories(): Promise<Category[]> {
  const response = await dummyJsonClient.get<CategoriesResponse>(CATEGORIES_PATH);
  return response.items;
}
