import { Link } from "react-router";

type PageBannerProps = {
  title: string;
  backgroundImage: string;
  breadcrumb?: string;
};

export function PageBanner({ title, backgroundImage, breadcrumb }: PageBannerProps) {
  return (
    <section className="relative grid min-h-[316px] place-items-center overflow-hidden">
      <img
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        src={backgroundImage}
      />
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[1px]" />
      <div className="relative grid justify-items-center gap-3 text-center">
        <img
          alt=""
          className="h-12 w-12 object-contain"
          src="/images/common/common-01.png"
        />
        <h1 className="text-5xl font-medium">{title}</h1>
        <p className="mt-3 font-medium">
          <Link className="hover:text-brand" to="/">
            Home
          </Link>
          {" > "}
          <span className="font-light">{breadcrumb ?? title}</span>
        </p>
      </div>
    </section>
  );
}
