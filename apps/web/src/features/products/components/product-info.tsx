import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { routes } from "../../../app/config";
import { FacebookIcon, LinkedinIcon, TwitterIcon } from "../../../components/icons";
import { QuantityStepper } from "../../../components/quantity-stepper";
import { Rating } from "../../../components/rating";
import { cn } from "../../../utils/cn";
import { formatPrice } from "../../../utils/format-price";
import { useAddToCart } from "../../cart/hooks/use-cart";
import type { ProductDetail } from "../types";

const socialIcons: Record<string, ReactNode> = {
  facebook: <FacebookIcon height={20} width={20} />,
  linkedin: <LinkedinIcon height={20} width={20} />,
  twitter: <TwitterIcon height={20} width={20} />,
};

export function ProductInfo({ product }: { product: ProductDetail }) {
  const [size, setSize] = useState(product.sizes.find((item) => item.selected)?.value ?? product.sizes[0]?.value);
  const [color, setColor] = useState(product.colors.find((item) => item.selected)?.value ?? product.colors[0]?.value);
  const [quantity, setQuantity] = useState(product.quantity.default);
  const addToCart = useAddToCart();

  return (
    <div className="max-w-[600px]">
      <h1 className="text-[42px] leading-[63px]">{product.name}</h1>
      <p className="text-2xl font-medium text-subtle">{formatPrice(product.price)}</p>

      <div className="mt-3 flex items-center gap-5">
        <Rating value={product.rating} />
        <span className="h-9 w-px bg-subtle" />
        <span className="text-[13px] text-subtle">{product.reviewLabel}</span>
      </div>

      <p className="mt-4 max-w-[424px] text-[13px] leading-5">{product.shortDescription}</p>

      <fieldset className="mt-5">
        <legend className="mb-3 text-sm text-subtle">Size</legend>
        <div className="flex gap-4">
          {product.sizes.map((item) => (
            <button
              aria-pressed={item.value === size}
              className={cn(
                "h-[30px] w-[30px] rounded-[5px] text-[13px]",
                item.value === size ? "bg-brand text-white" : "bg-beige hover:bg-brand/20",
              )}
              key={item.value}
              onClick={() => setSize(item.value)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-3 text-sm text-subtle">Color</legend>
        <div className="flex gap-4">
          {product.colors.map((item) => (
            <button
              aria-label={item.name}
              aria-pressed={item.value === color}
              className={cn(
                "h-[30px] w-[30px] rounded-full ring-offset-2",
                item.value === color && "ring-2 ring-black",
              )}
              key={item.value}
              onClick={() => setColor(item.value)}
              style={{ backgroundColor: item.value }}
              type="button"
            />
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap gap-4 border-b border-line pb-12">
        <QuantityStepper max={product.quantity.max} min={product.quantity.min} onChange={setQuantity} value={quantity} />
        <button
          className="h-16 rounded-[15px] border border-black px-10 text-xl transition-colors hover:bg-black hover:text-white disabled:opacity-60"
          disabled={addToCart.isPending}
          onClick={() =>
            addToCart.mutate({
              productId: product.id,
              slug: product.slug,
              name: product.name,
              image: product.gallery.active,
              price: product.price,
              quantity,
            })
          }
          type="button"
        >
          Add To Cart
        </button>
        <Link className="grid h-16 place-items-center rounded-[15px] border border-black px-6 text-xl hover:bg-black hover:text-white" to={routes.compare}>
          + Compare
        </Link>
      </div>

      <dl className="mt-12 grid grid-cols-[auto_auto_1fr] gap-x-3 gap-y-3 text-subtle">
        <dt>SKU</dt>
        <dd>:</dd>
        <dd>{product.meta.sku}</dd>
        <dt>Category</dt>
        <dd>:</dd>
        <dd>{product.meta.category}</dd>
        <dt>Tags</dt>
        <dd>:</dd>
        <dd>{product.meta.tags.join(", ")}</dd>
        <dt>Share</dt>
        <dd>:</dd>
        <dd className="flex gap-6 text-black">
          {product.share.map((item) => (
            <span aria-label={item.label} role="img">
              {socialIcons[item.platform] ?? null}
            </span>
          ))}
        </dd>
      </dl>
    </div>
  );
}
