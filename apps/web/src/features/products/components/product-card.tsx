import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { routes } from "../../../app/config";
import { CompareIcon, HeartIcon, ShareIcon } from "../../../components/icons";
import { cn } from "../../../utils/cn";
import { formatPrice, getDiscountPercent } from "../../../utils/format-price";
import { useAddToCart } from "../../cart/hooks/use-cart";
import { useWishlistStore } from "../../wishlist/stores/wishlist-store";
import type { Product } from "../types";

type ProductCardProps = {
  product: Product;
  /** Extra content rendered inside the hover overlay, below the add-to-cart button. */
  actions?: ReactNode;
  className?: string;
  /** "list" lays the card out horizontally (shop list view). */
  layout?: "grid" | "list";
};

export function ProductBadge({ product }: { product: Pick<Product, "badge" | "price" | "originalPrice"> }) {
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isNew = product.badge?.toLowerCase() === "new";

  if (!isNew && discount === 0) {
    return null;
  }

  return (
    <span
      className={cn(
        "absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full text-base font-medium text-white",
        isNew ? "bg-fresh" : "bg-danger",
      )}
    >
      {isNew ? "New" : `-${discount}%`}
    </span>
  );
}

function CardActions({ product }: { product: Product }) {
  const liked = useWishlistStore((state) => state.ids.includes(product.id));
  const toggle = useWishlistStore((state) => state.toggle);
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}${routes.product(product.slug)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      // Sharing was cancelled or is unavailable — nothing to do.
    }
  }

  const item = "flex items-center gap-1 text-sm font-semibold text-white hover:text-brand-dark";

  return (
    <div className="flex gap-5">
      <button className={item} onClick={() => void share()} type="button">
        <ShareIcon height={16} width={16} />
        {copied ? "Copied!" : "Share"}
      </button>
      <Link className={item} to={routes.compare}>
        <CompareIcon height={16} width={16} />
        Compare
      </Link>
      <button aria-pressed={liked} className={item} onClick={() => toggle(product.id)} type="button">
        <HeartIcon fill={liked ? "currentColor" : "none"} height={16} width={16} />
        Like
      </button>
    </div>
  );
}

export function ProductCard({ product, actions, className, layout = "grid" }: ProductCardProps) {
  const addToCart = useAddToCart();

  return (
    <article className={cn("group relative overflow-hidden bg-product", layout === "list" && "sm:flex", className)}>
      <Link aria-label={product.name} to={routes.product(product.slug)}>
        <img alt={product.name} className={cn("h-[301px] w-full object-cover", layout === "list" && "sm:w-[285px] sm:shrink-0")} loading="lazy" src={product.thumbnail} />
      </Link>
      <ProductBadge product={product} />

      <div className={cn("p-4 pb-7", layout === "list" && "sm:self-center sm:px-8")}>
        <h3 className="text-2xl font-semibold leading-9 text-dark">
          <Link to={routes.product(product.slug)}>{product.name}</Link>
        </h3>
        <p className="line-clamp-1 font-medium text-muted">{product.shortDescription}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-4">
          <strong className="text-xl font-semibold text-dark">{formatPrice(product.price)}</strong>
          {product.originalPrice && product.originalPrice > product.price ? (
            <span className="text-base text-[#b0b0b0] line-through">{formatPrice(product.originalPrice)}</span>
          ) : null}
        </p>
      </div>

      <div className="absolute inset-0 hidden place-items-center bg-dark/70 group-focus-within:grid group-hover:grid">
        <div className="grid justify-items-center gap-6">
          <button
            className="bg-white px-14 py-3 font-semibold text-brand hover:bg-beige disabled:opacity-60"
            disabled={addToCart.isPending}
            onClick={() =>
              addToCart.mutate({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.thumbnail,
                price: product.price,
              })
            }
            type="button"
          >
            Add to cart
          </button>
          {actions ?? <CardActions product={product} />}
        </div>
      </div>
    </article>
  );
}
