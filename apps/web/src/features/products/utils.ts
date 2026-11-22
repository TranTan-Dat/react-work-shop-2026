import type { Product, ProductDetail, ProductSort } from "./types";

export const PAGE_SIZE_OPTIONS = [4, 8, 16] as const;
export const DEFAULT_PAGE_SIZE = 8;

export function sortProducts(products: Product[], sort: ProductSort): Product[] {
  const copy = [...products];

  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy;
  }
}

export type PageResult<T> = {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
  from: number;
  to: number;
};

/** Slices `items` for a 1-based page; clamps the page into range. */
export function paginate<T>(items: T[], page: number, pageSize: number): PageResult<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount);
  const start = (current - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);

  return {
    items: slice,
    page: current,
    pageCount,
    total,
    from: total === 0 ? 0 : start + 1,
    to: start + slice.length,
  };
}

/** Builds a detail view-model from a list product when the mock API has no detail record. */
export function toProductDetail(product: Product, related: Product[] = []): ProductDetail {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    originalPrice: product.originalPrice,
    rating: product.rating,
    ratingCount: 5,
    reviewLabel: "5 Customer Review",
    shortDescription: product.shortDescription,
    gallery: { active: product.thumbnail, thumbnails: [product.thumbnail] },
    sizes: [
      { label: "L", value: "l", selected: true },
      { label: "XL", value: "xl" },
      { label: "XS", value: "xs" },
    ],
    colors: [
      { name: "Purple", value: "#816DFA" },
      { name: "Black", value: "#000000", selected: true },
      { name: "Gold", value: "#B88E2F" },
    ],
    quantity: { default: 1, min: 1, max: 10 },
    meta: { sku: `SS${String(product.id).padStart(3, "0")}`, category: product.category, tags: product.tags },
    share: [
      { platform: "facebook", label: "Facebook" },
      { platform: "linkedin", label: "LinkedIn" },
      { platform: "twitter", label: "Twitter" },
    ],
    tabs: [
      { key: "description", label: "Description", content: [product.shortDescription] },
      { key: "additional-information", label: "Additional Information", content: [] },
      { key: "reviews", label: "Reviews [5]", content: [] },
    ],
    detailImages: [],
    relatedProducts: related.map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      priceText: "",
      thumbnail: item.thumbnail,
      badge: item.badge,
    })),
  };
}
