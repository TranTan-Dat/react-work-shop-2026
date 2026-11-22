import { Link } from "react-router";
import { routes } from "../../../app/config";

export function Hero() {
  return (
    <section className="relative min-h-[716px] overflow-hidden bg-beige">
      <img alt="" className="absolute inset-0 h-full w-full object-cover object-bottom" src="/images/home/home-22.jpg" />
      <div className="relative mx-auto grid min-h-[716px] w-full max-w-[1440px] items-center justify-items-end px-4 py-12 lg:px-14">
        <div className="w-full max-w-[643px] rounded-[10px] bg-cream px-8 py-12 md:px-[39px] md:py-[62px]">
          <p className="mb-1 font-semibold tracking-[3px]">New Arrival</p>
          <h1 className="mb-4 max-w-[480px] text-[40px] font-bold leading-[1.25] text-brand md:text-[52px] md:leading-[65px]">
            Discover Our New Collection
          </h1>
          <p className="mb-11 text-lg font-medium leading-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
          <Link className="inline-flex bg-brand px-[72px] py-6 font-bold uppercase text-white transition-colors hover:bg-brand-dark" to={routes.shop}>
            Buy Now
          </Link>
        </div>
      </div>
    </section>
  );
}
