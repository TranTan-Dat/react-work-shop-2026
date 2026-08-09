import { useQuery } from "@tanstack/react-query";
import { getProductBySlug } from "../../../api/products";

export function useProductDetail(slug: string | undefined) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProductBySlug(slug as string),
    enabled: Boolean(slug)
  });
}
