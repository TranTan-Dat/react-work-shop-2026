import { Link } from "react-router";
import { routes } from "../app/config";
import { ChevronRightIcon } from "../components/icons";

type PageBannerProps = {
  title: string;
  /** Trail after "Home", e.g. [{ label: "Shop", to: "/shop" }, { label: "Product" }] */
  trail?: Array<{ label: string; to?: string }>;
};

export function PageBanner({ title, trail }: PageBannerProps) {
  const crumbs = trail ?? [{ label: title }];

  return (
    <section className="relative grid h-[200px] place-items-center overflow-hidden md:h-[316px]">
      <img
        alt=""
        className="absolute inset-0 h-full w-full scale-105 object-cover blur-[6px]"
        src="/images/common/common-02.jpg"
      />
      <div className="absolute inset-0 bg-white/30" />
      <div className="relative grid justify-items-center">
        <img alt="" className="mb-[-14px] h-[77px] w-[77px] object-contain" src="/images/common/common-01.png" />
        <h1 className="text-[32px] font-medium leading-tight md:text-5xl md:leading-[72px]">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-1">
          <ol className="flex items-center gap-1 text-base">
            <li>
              <Link className="font-medium" to={routes.home}>
                Home
              </Link>
            </li>
            {crumbs.map((crumb, index) => (
              <li className="flex items-center gap-1" key={crumb.label}>
                <ChevronRightIcon height={20} width={20} />
                {crumb.to && index < crumbs.length - 1 ? (
                  <Link className="font-light" to={crumb.to}>
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-light">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
