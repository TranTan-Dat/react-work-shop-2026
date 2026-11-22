import { Link, useParams } from "react-router";
import { routes } from "../app/config";
import { Container } from "../components/container";
import { ChevronRightIcon } from "../components/icons";
import { EmptyState, ErrorMessage } from "../components/query-state";
import { Tabs } from "../components/tabs";
import { ProductGrid } from "../features/products/components/product-grid";
import { ProductInfo } from "../features/products/components/product-info";
import { useProductBySlug, useProductDetail } from "../features/products/hooks/use-product-detail";
import { useProducts } from "../features/products/hooks/use-shop-products";
import { toProductDetail } from "../features/products/utils";
import { useState } from "react";
import { cn } from "../utils/cn";

export function ProductDetailPage() {
  const { slug } = useParams();
  const detail = useProductDetail(slug);
  const basic = useProductBySlug(slug);
  const products = useProducts();
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (detail.isLoading || basic.isLoading) {
    return <div aria-busy="true" className="mx-auto my-24 h-[500px] w-[calc(100%-32px)] max-w-[1240px] animate-pulse bg-beige" />;
  }

  if (detail.isError && basic.isError) {
    return <ErrorMessage message="Unable to load this product." onRetry={() => void detail.refetch()} />;
  }

  const related = (products.data ?? []).filter((item) => item.slug !== slug);
  const product = detail.data ?? (basic.data ? toProductDetail(basic.data, related.slice(0, 4)) : null);

  if (!product) {
    return (
      <Container className="py-24">
        <EmptyState>Product not found.</EmptyState>
        <p className="text-center">
          <Link className="text-brand underline" to={routes.shop}>
            Back to shop
          </Link>
        </p>
      </Container>
    );
  }

  const relatedProducts = product.relatedProducts
    .map((item) => products.data?.find((entry) => entry.id === item.id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const mainImage = activeImage ?? product.gallery.active;

  return (
    <>
      <div className="bg-beige">
        <Container className="flex h-[100px] items-center" width={1440}>
          <nav aria-label="Breadcrumb" className="lg:pl-[50px]">
            <ol className="flex flex-wrap items-center gap-3 text-base text-subtle">
              <li className="flex items-center gap-3">
                <Link to={routes.home}>Home</Link>
                <ChevronRightIcon className="text-black" height={20} width={20} />
              </li>
              <li className="flex items-center gap-3">
                <Link to={routes.shop}>Shop</Link>
                <ChevronRightIcon className="text-black" height={20} width={20} />
              </li>
              <li aria-current="page" className="border-l border-subtle pl-6 text-black">
                {product.name}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      <Container className="grid gap-10 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[60px]" width={1240}>
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:gap-8">
          <ul className="flex gap-4 sm:flex-col sm:gap-8">
            {product.gallery.thumbnails.slice(0, 4).map((src, index) => (
              <li key={`${src}-${index}`}>
                <button
                  aria-label={`Show image ${index + 1}`}
                  className={cn("grid h-20 w-[76px] place-items-center rounded-[10px] bg-beige", src === mainImage && "ring-2 ring-brand")}
                  onClick={() => setActiveImage(src)}
                  type="button"
                >
                  <img alt="" className="h-full w-full object-contain p-1" src={src} />
                </button>
              </li>
            ))}
          </ul>
          <div className="h-[320px] flex-1 overflow-hidden rounded-[10px] bg-beige sm:h-[500px] sm:max-w-[423px]">
            <img alt={product.name} className="h-full w-full object-contain" src={mainImage} />
          </div>
        </div>

        <ProductInfo key={product.slug} product={product} />
      </Container>

      <section className="border-y border-line py-12">
        <Container width={1240}>
          <Tabs
            tabs={product.tabs.map((tab) => ({
              key: tab.key,
              label: tab.label,
              content: (
                <div className="space-y-6 text-justify text-subtle">
                  {tab.content.length === 0 ? <p>No information yet.</p> : null}
                  {tab.content.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              ),
            }))}
          />
          {product.detailImages.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {product.detailImages.map((src) => (
                <div className="h-[348px] overflow-hidden rounded-[10px] bg-beige" key={src}>
                  <img alt="" className="h-full w-full object-contain" src={src} />
                </div>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="py-14">
          <Container width={1240}>
            <h2 className="mb-9 text-center text-4xl font-medium">Related Products</h2>
            <ProductGrid products={relatedProducts} />
            <div className="mt-8 text-center">
              <Link className="inline-flex border border-brand px-[78px] py-3 font-semibold text-brand hover:bg-brand hover:text-white" to={routes.shop}>
                Show More
              </Link>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
