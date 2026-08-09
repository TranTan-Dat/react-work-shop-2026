import { formatCurrency } from "../lib/format-currency";
import { dummyJsonClient } from "../services/dummyjson-client";
import type {
  Product,
  ProductDetail,
  ProductDetailsResponse,
  ProductsResponse,
  RelatedProduct
} from "../types/product";

const PRODUCTS_PATH = "/c/abbb-80dc-4582-8e14";
const PRODUCT_DETAILS_PATH = "/c/feb3-066a-4263-88a8";

export async function getProducts(): Promise<Product[]> {
  const response = await dummyJsonClient.get<ProductsResponse>(PRODUCTS_PATH);
  return response.items;
}

export async function getProductBySlug(slug: string): Promise<ProductDetail> {
  const [products, detailsResponse] = await Promise.all([
    getProducts(),
    dummyJsonClient.get<ProductDetailsResponse>(PRODUCT_DETAILS_PATH)
  ]);

  const richDetail = detailsResponse.items.find((item) => item.slug === slug);
  if (richDetail) {
    return richDetail;
  }

  const product = products.find((item) => item.slug === slug);
  if (!product) {
    throw new Error(`Product not found: ${slug}`);
  }

  return buildFallbackDetail(product, products);
}

// The mock "product details" endpoint only has rich, hand-authored data for 2 of the
// 8 catalog products. For the rest, derive a reasonable detail view from the basic
// product-list entry so every product in the catalog stays clickable end-to-end.
function buildFallbackDetail(product: Product, allProducts: Product[]): ProductDetail {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: product.name }
    ],
    category: product.category,
    price: product.price,
    priceText: formatCurrency(product.price),
    originalPrice: product.originalPrice,
    rating: product.rating,
    ratingCount: 0,
    reviewLabel: "No reviews yet",
    shortDescription: product.shortDescription,
    gallery: {
      active: product.thumbnail,
      thumbnails: [product.thumbnail]
    },
    sizes: [],
    colors: [],
    quantity: { default: 1, min: 1, max: 10 },
    meta: {
      sku: `SKU-${String(product.id).padStart(3, "0")}`,
      category: product.category,
      tags: product.tags
    },
    share: [
      { platform: "facebook", label: "Facebook" },
      { platform: "linkedin", label: "LinkedIn" },
      { platform: "twitter", label: "Twitter" }
    ],
    tabs: [
      {
        key: "description",
        label: "Description",
        active: true,
        content: [product.shortDescription]
      },
      {
        key: "additional-information",
        label: "Additional Information",
        content: [`Category: ${product.category}`, `Tags: ${product.tags.join(", ")}`]
      },
      {
        key: "reviews",
        label: "Reviews [0]",
        content: ["No reviews yet."]
      }
    ],
    detailImages: [product.thumbnail],
    relatedProducts: buildRelatedProducts(product, allProducts)
  };
}

function buildRelatedProducts(product: Product, allProducts: Product[]): RelatedProduct[] {
  return allProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      priceText: formatCurrency(item.price),
      originalPriceText: item.originalPrice ? formatCurrency(item.originalPrice) : undefined,
      thumbnail: item.thumbnail,
      badge: item.badge
    }));
}
