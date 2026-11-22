import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { ProductDetail } from "../types";

export async function getProductDetails() {
  const data = await http.get<{ items: ProductDetail[] }>(endpoints.productDetails);
  return data.items;
}
