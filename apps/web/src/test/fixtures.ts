import type { Product, ProductDetail } from "../features/products/types";

const make = (id: number, slug: string, name: string, price: number, original: number, badge?: string): Product => ({
  id,
  slug,
  name,
  category: id % 2 === 0 ? "outdoor" : "sofa",
  price,
  originalPrice: original,
  thumbnail: `/images/product/product-0${id}.png`,
  badge,
  rating: 4.5,
  shortDescription: `${name} description`,
  tags: ["sofa"],
});

export const products: Product[] = [
  make(1, "asgaard-sofa", "Asgaard Sofa", 25_000_000, 28_000_000, "New"),
  make(2, "outdoor-sofa-set", "Outdoor Sofa Set", 32_000_000, 36_500_000, "Sale"),
  make(3, "side-view", "Side View", 25_500_000, 28_500_000),
  make(4, "cloud-left", "Cloud Left", 18_800_000, 21_000_000, "New"),
  make(5, "cloud-right", "Cloud Right", 18_800_000, 21_000_000),
  make(6, "maya", "Maya Three Seater", 22_900_000, 24_900_000),
];

export const categories = [
  { id: 1, slug: "sofa", name: "Sofa", productCount: 3 },
  { id: 2, slug: "outdoor", name: "Outdoor", productCount: 3 },
];

export const detail: ProductDetail = {
  id: 1,
  slug: "asgaard-sofa",
  name: "Asgaard Sofa",
  category: "Sofa",
  price: 25_000_000,
  originalPrice: 28_000_000,
  rating: 4.8,
  ratingCount: 5,
  reviewLabel: "5 Customer Review",
  shortDescription: "Crafted for warm interiors.",
  gallery: { active: "/images/product/product-01.png", thumbnails: ["/images/product/product-03.jpg", "/images/product/product-01.png"] },
  sizes: [
    { label: "L", value: "l", selected: true },
    { label: "XL", value: "xl" },
  ],
  colors: [
    { name: "Purple", value: "#816DFA" },
    { name: "Black", value: "#000000", selected: true },
  ],
  quantity: { default: 1, min: 1, max: 10 },
  meta: { sku: "SS001", category: "Sofas", tags: ["Sofa", "Chair"] },
  share: [{ platform: "facebook", label: "Facebook" }],
  tabs: [
    { key: "description", label: "Description", content: ["First paragraph."] },
    { key: "additional-information", label: "Additional Information", content: ["Frame: solid wood"] },
    { key: "reviews", label: "Reviews [5]", content: [] },
  ],
  detailImages: ["/images/product/product-08.png"],
  relatedProducts: [
    { id: 2, slug: "outdoor-sofa-set", name: "Outdoor Sofa Set", priceText: "Rp 32.000.000", thumbnail: "/images/product/product-02.png" },
    { id: 6, slug: "maya", name: "Maya Three Seater", priceText: "Rp 22.900.000", thumbnail: "/images/product/product-06.png" },
  ],
};

export const seedCart = {
  items: [
    { id: "cart-1", productId: 1, slug: "asgaard-sofa", name: "Asgaard Sofa", image: "/images/product/product-01.png", price: 25_000_000, quantity: 1, subtotal: 25_000_000 },
    { id: "cart-2", productId: 6, slug: "maya", name: "Maya Three Seater", image: "/images/product/product-06.png", price: 22_900_000, quantity: 2, subtotal: 45_800_000 },
  ],
};

export const posts = [1, 2, 3, 4].map((id) => ({
  id,
  slug: `post-${id}`,
  title: `Post ${id}`,
  excerpt: `Excerpt ${id}`,
  coverImage: `/images/blog/blog-0${id}.jpg`,
  category: id % 2 === 0 ? "Styling" : "Design",
  author: "Admin",
  publishedAt: "2026-07-01",
}));

export const postDetails = posts.map((post) => ({
  id: post.id,
  slug: post.slug,
  title: post.title,
  coverImage: post.coverImage,
  category: post.category,
  author: post.author,
  publishedAt: post.publishedAt,
  content: [{ type: "paragraph", text: `Body of ${post.title}` }],
}));

export const compare = {
  productIds: [1, 2],
  items: [
    { id: 1, slug: "asgaard-sofa", name: "Asgaard Sofa", image: "/images/product/product-01.png", price: 25_000_000 },
    { id: 2, slug: "outdoor-sofa-set", name: "Outdoor Sofa Set", image: "/images/product/product-02.png", price: 32_000_000 },
  ],
  comparisonRows: [
    { label: "Material", values: ["Solid wood", "Metal"] },
    { label: "Width", values: ["224 cm", "260 cm"] },
    { label: "Warranty", values: ["1 year", "2 years"] },
  ],
};
