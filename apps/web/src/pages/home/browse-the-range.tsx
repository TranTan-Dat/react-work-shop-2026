import { Link } from "react-router";

const RANGES = [
  { label: "Dining", image: "/images/home/range-dining.png" },
  { label: "Living", image: "/images/home/range-living.png" },
  { label: "Bedroom", image: "/images/home/range-bedroom.png" }
];

export function BrowseTheRange() {
  return (
    <section className="py-14">
      <div className="mx-auto w-[min(1183px,calc(100%-32px))]">
        <div className="mb-12 text-center">
          <h2 className="text-[32px] font-bold text-[#333]">Browse The Range</h2>
          <p className="text-xl text-[#666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {RANGES.map((range) => (
            <Link key={range.label} className="text-center" to="/shop">
              <img
                alt={range.label}
                className="h-[480px] w-full rounded-[10px] object-cover"
                decoding="async"
                loading="lazy"
                src={range.image}
              />
              <h3 className="mt-7 text-2xl font-semibold text-[#333]">{range.label}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
