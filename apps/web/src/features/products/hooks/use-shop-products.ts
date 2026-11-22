import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getCategories, getProducts } from "../api/get-products";
import type { ProductSort } from "../types";
import { paginate, sortProducts } from "../utils";

export const productKeys = {
  all: ["products"] as const,
  list: () => [...productKeys.all, "list"] as const,
  categories: () => [...productKeys.all, "categories"] as const,
  details: () => [...productKeys.all, "details"] as const,
};

export function useProducts() {
  return useQuery({
    queryKey: productKeys.list(),
    queryFn: getProducts,
    select: (data) => data.items,
    placeholderData: keepPreviousData,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: getCategories,
    select: (data) => data.items,
  });
}

type ShopQuery = {
  page: number;
  pageSize: number;
  sort: ProductSort;
  category?: string;
  search?: string;
};

/** Server data -> filtered, sorted, paginated products for the shop page. */
export function useShopProducts({ page, pageSize, sort, category, search }: ShopQuery) {
  const query = useProducts();

  const result = useMemo(() => {
    const all = query.data ?? [];
    const term = search?.trim().toLowerCase();
    const filtered = all.filter(
      (product) =>
        (!category || product.category === category) &&
        (!term || `${product.name} ${product.shortDescription}`.toLowerCase().includes(term)),
    );
    return paginate(sortProducts(filtered, sort), page, pageSize);
  }, [query.data, category, search, sort, page, pageSize]);

  return { ...query, result };
}
