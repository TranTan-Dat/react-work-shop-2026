import type { BadgeVariant } from "@react-workshop/ui/badge";
import { Badge } from "@react-workshop/ui/badge";
import { Link } from "react-router";

export type ProductCardProduct = {
  id: number;
  slug: string;
  name: string;
  thumbnail: string;
  description?: string;
  price: number;
  priceLabel: string;
  originalPriceLabel?: string;
  badge?: string;
};

type ProductCardProps = {
  product: ProductCardProduct;
  onAddToCart?: (product: ProductCardProduct) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const detailLink = `/product/${product.slug}`;

  return (
    <article className="group relative overflow-hidden bg-product">
      <Link
        aria-label={`View ${product.name} details`}
        className="block"
        to={detailLink}
      >
        <img
          className="h-[301px] w-full object-cover"
          decoding="async"
          loading="lazy"
          src={product.thumbnail}
          alt={product.name}
        />
        {product.badge ? (
          <Badge variant={getBadgeVariant(product.badge)} className="absolute right-6 top-6">
            {product.badge}
          </Badge>
        ) : null}
        <div className="p-4">
          <h3 className="text-2xl font-semibold text-dark">{product.name}</h3>
          {product.description ? (
            <p className="mt-2 line-clamp-1 font-medium text-[#898989]">{product.description}</p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <strong className="text-xl font-semibold text-dark">{product.priceLabel}</strong>
            {product.originalPriceLabel ? (
              <span className="text-base text-[#b0b0b0] line-through">
                {product.originalPriceLabel}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-0 hidden place-items-center bg-[#3a3a3a]/70 group-hover:grid">
        <div className="grid justify-items-center gap-6">
          <button
            type="button"
            className="pointer-events-auto bg-white px-14 py-3 font-semibold text-brand"
            onClick={() => onAddToCart?.(product)}
          >
            Add to cart
          </button>
          <div className="flex gap-5 text-white">
            <span className="flex items-center gap-1.5">
              <ShareIcon /> Share
            </span>
            <span className="flex items-center gap-1.5">
              <CompareIcon /> Compare
            </span>
            <span className="flex items-center gap-1.5">
              <LikeIcon /> Like
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function ShareIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M7 3v14M3 13l4 4 4-4" />
      <path d="M17 21V7M13 11l4-4 4 4" />
    </svg>
  );
}

function LikeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

function getBadgeVariant(badge: string): BadgeVariant {
  const normalized = badge.toLowerCase();
  if (normalized.includes("sale") || normalized.includes("%")) {
    return "danger";
  }
  if (normalized.includes("new")) {
    return "fresh";
  }
  return "brand";
}
