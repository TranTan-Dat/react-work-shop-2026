export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  badge?: string;
  rating: number;
  shortDescription: string;
  tags: string[];
};

export type ProductsResponse = {
  items: Product[];
  total?: number;
};

export type Category = {
  id: number;
  slug: string;
  name: string;
  productCount: number;
};

export type ProductDetail = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  ratingCount: number;
  reviewLabel: string;
  shortDescription: string;
  gallery: { active: string; thumbnails: string[] };
  sizes: Array<{ label: string; value: string; selected?: boolean }>;
  colors: Array<{ name: string; value: string; selected?: boolean }>;
  quantity: { default: number; min: number; max: number };
  meta: { sku: string; category: string; tags: string[] };
  share: Array<{ platform: string; label: string }>;
  tabs: Array<{ key: string; label: string; content: string[] }>;
  detailImages: string[];
  relatedProducts: Array<{
    id: number;
    slug: string;
    name: string;
    priceText: string;
    originalPriceText?: string;
    thumbnail: string;
    badge?: string;
  }>;
};

export type ProductSort = "default" | "price-asc" | "price-desc" | "name";
