import { Link } from "react-router";
import { routes } from "../../../app/config";
import { Container } from "../../../components/container";
import { ErrorMessage } from "../../../components/query-state";
import { ProductGrid, ProductGridSkeleton } from "../../products/components/product-grid";
import { useProducts } from "../../products/hooks/use-shop-products";

export function OurProducts() {
  const { data, isLoading, isError, refetch } = useProducts();

  return (
    <section className="pb-16">
      <Container width={1240}>
        <h2 className="mb-8 text-center text-[32px] font-bold leading-[48px] text-dark">Our Products</h2>
        {isLoading ? <ProductGridSkeleton count={8} /> : null}
        {isError ? <ErrorMessage message="Unable to load products." onRetry={() => void refetch()} /> : null}
        {data ? <ProductGrid products={data.slice(0, 8)} /> : null}
        <div className="mt-8 text-center">
          <Link className="inline-flex border border-brand px-[78px] py-3 font-semibold text-brand transition-colors hover:bg-brand hover:text-white" to={routes.shop}>
            Show More
          </Link>
        </div>
      </Container>
    </section>
  );
}
