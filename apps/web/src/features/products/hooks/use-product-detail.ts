import { useQuery } from "@tanstack/react-query";
import { getProductDetails } from "../api/get-product-detail";
import { productKeys, useProducts } from "./use-shop-products";

/** Detail by slug; null when the mock API has no detail record for it. */
export function useProductDetail(slug: string | undefined) {
  return useQuery({
    queryKey: productKeys.details(),
    queryFn: getProductDetails,
    select: (items) => items.find((item) => item.slug === slug) ?? null,
    enabled: Boolean(slug),
  });
}

/** Basic product (from the list endpoint) — used as fallback when no detail record exists. */
export function useProductBySlug(slug: string | undefined) {
  const query = useProducts();
  return { ...query, data: query.data?.find((product) => product.slug === slug) };
}
