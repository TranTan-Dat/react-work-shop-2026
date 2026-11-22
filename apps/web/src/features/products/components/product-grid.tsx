import { cn } from "../../../utils/cn";
import type { Product } from "../types";
import { ProductCard } from "./product-card";

type ProductGridProps = {
  products: Product[];
  className?: string;
  view?: "grid" | "list";
};

export function ProductGrid({ products, className, view = "grid" }: ProductGridProps) {
  return (
    <div className={cn("grid gap-8", view === "list" ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-4", className)}>
      {products.map((product) => (
        <ProductCard key={product.id} layout={view} product={product} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading products" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <div className="h-[446px] animate-pulse bg-product" key={index} />
      ))}
    </div>
  );
}
