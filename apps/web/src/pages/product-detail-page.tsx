import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { QuantityStepper } from "../components/quantity-stepper";
import { StarRating } from "../components/star-rating";
import { useAddToCart } from "../features/cart/hooks/use-add-to-cart";
import { ColorSelector } from "../features/products/components/color-selector";
import { ProductGallery } from "../features/products/components/product-gallery";
import { ProductTabs } from "../features/products/components/product-tabs";
import { RelatedProducts } from "../features/products/components/related-products";
import { ShareLinks } from "../features/products/components/share-links";
import { SizeSelector } from "../features/products/components/size-selector";
import { useProductDetail } from "../features/products/hooks/use-product-detail";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const productQuery = useProductDetail(slug);
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>();
  const [selectedColor, setSelectedColor] = useState<string>();

  useEffect(() => {
    if (!productQuery.data) {
      return;
    }
    setQuantity(productQuery.data.quantity.default);
    setSelectedSize(
      productQuery.data.sizes.find((size) => size.selected)?.value ??
        productQuery.data.sizes[0]?.value
    );
    setSelectedColor(
      productQuery.data.colors.find((color) => color.selected)?.value ??
        productQuery.data.colors[0]?.value
    );
  }, [productQuery.data]);

  if (productQuery.isLoading) {
    return <p className="py-20 text-center text-muted">Loading product...</p>;
  }

  if (productQuery.isError || !productQuery.data) {
    return <p className="py-20 text-center text-danger">Product not found.</p>;
  }

  const product = productQuery.data;

  return (
    <>
      <section className="bg-beige py-8">
        <div className="mx-auto flex w-[min(1240px,calc(100%-32px))] flex-wrap items-center gap-4 text-sm text-muted">
          {product.breadcrumb.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="flex items-center gap-4">
              {index > 0 ? <span aria-hidden="true" className="h-9 w-px bg-muted" /> : null}
              {crumb.href ? (
                <Link className="hover:text-brand" to={crumb.href}>
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-black">{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
      </section>

      <section className="py-9">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-20 lg:grid-cols-[553px_1fr]">
          <ProductGallery
            active={product.gallery.active}
            alt={product.name}
            thumbnails={product.gallery.thumbnails}
          />

          <div className="grid content-start gap-6">
            <h1 className="text-[42px] font-normal text-dark">{product.name}</h1>
            <p className="text-2xl font-medium text-muted">{product.priceText}</p>

            <div className="flex items-center gap-4">
              <StarRating rating={product.rating} />
              {product.ratingCount > 0 ? (
                <>
                  <span aria-hidden="true" className="h-4 w-px bg-line" />
                  <span className="text-sm text-muted">{product.reviewLabel}</span>
                </>
              ) : null}
            </div>

            <p className="max-w-[424px] text-sm leading-6 text-muted">
              {product.shortDescription}
            </p>

            {product.sizes.length > 0 && selectedSize ? (
              <SizeSelector selected={selectedSize} sizes={product.sizes} onChange={setSelectedSize} />
            ) : null}

            {product.colors.length > 0 && selectedColor ? (
              <ColorSelector
                colors={product.colors}
                selected={selectedColor}
                onChange={setSelectedColor}
              />
            ) : null}

            <div className="flex flex-wrap items-center gap-4 border-b border-line pb-14">
              <QuantityStepper
                max={product.quantity.max}
                min={product.quantity.min}
                value={quantity}
                onChange={setQuantity}
              />
              <button
                className="rounded-[15px] border border-black px-14 py-3 font-semibold hover:bg-black hover:text-white"
                type="button"
                onClick={() =>
                  addToCart(
                    {
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      thumbnail: product.gallery.active,
                      price: product.price,
                      priceLabel: product.priceText
                    },
                    quantity
                  )
                }
              >
                Add To Cart
              </button>
              <button
                className="rounded-[15px] border border-black px-8 py-3 font-semibold hover:bg-black hover:text-white"
                type="button"
              >
                + Compare
              </button>
            </div>

            <dl className="grid gap-3 text-sm text-muted">
              <div className="flex gap-2">
                <dt>SKU</dt>
                <dd>: {product.meta.sku}</dd>
              </div>
              <div className="flex gap-2">
                <dt>Category</dt>
                <dd>: {product.meta.category}</dd>
              </div>
              <div className="flex gap-2">
                <dt>Tags</dt>
                <dd>: {product.meta.tags.join(", ")}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt>Share</dt>
                <dd>
                  <ShareLinks links={product.share} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <ProductTabs detailImages={product.detailImages} tabs={product.tabs} />

      <RelatedProducts products={product.relatedProducts} />
    </>
  );
}
