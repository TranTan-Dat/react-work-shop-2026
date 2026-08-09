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
  total: number;
};

export type ProductBreadcrumbItem = {
  label: string;
  href?: string;
};

export type ProductSize = {
  label: string;
  value: string;
  selected?: boolean;
};

export type ProductColor = {
  name: string;
  value: string;
  selected?: boolean;
};

export type ProductTab = {
  key: string;
  label: string;
  active?: boolean;
  content: string[];
};

export type ShareLink = {
  platform: string;
  label: string;
};

export type RelatedProduct = {
  id: number;
  slug: string;
  name: string;
  priceText: string;
  originalPriceText?: string;
  thumbnail: string;
  badge?: string;
};

export type ProductDetail = {
  id: number;
  slug: string;
  name: string;
  breadcrumb: ProductBreadcrumbItem[];
  category: string;
  price: number;
  priceText: string;
  originalPrice?: number;
  rating: number;
  ratingCount: number;
  reviewLabel: string;
  shortDescription: string;
  gallery: {
    active: string;
    thumbnails: string[];
  };
  sizes: ProductSize[];
  colors: ProductColor[];
  quantity: {
    default: number;
    min: number;
    max: number;
  };
  meta: {
    sku: string;
    category: string;
    tags: string[];
  };
  share: ShareLink[];
  tabs: ProductTab[];
  detailImages: string[];
  relatedProducts: RelatedProduct[];
};

export type ProductDetailsResponse = {
  items: ProductDetail[];
};
