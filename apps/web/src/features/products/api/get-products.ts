import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { Category, ProductsResponse } from "../types";

export function getProducts() {
  return http.get<ProductsResponse>(endpoints.products);
}

export function getCategories() {
  return http.get<{ items: Category[] }>(endpoints.categories);
}
