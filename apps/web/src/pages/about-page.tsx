import { FeatureHighlights } from "../layout/feature-highlights";
import { PageBanner } from "../layout/page-banner";

const VALUES = [
  {
    title: "Premium Material",
    description: "Durable surfaces and textiles made for daily use."
  },
  {
    title: "Room Collections",
    description: "Coordinated pieces for fast and confident styling."
  },
  {
    title: "Reliable Support",
    description: "Delivery, warranty, and care help when you need it."
  }
];

export function AboutPage() {
  return (
    <>
      <PageBanner backgroundImage="/images/home/home-20.png" title="About" />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 lg:grid-cols-2">
          <img
            alt="Furniro showroom"
            className="h-[520px] w-full rounded-[10px] object-cover"
            decoding="async"
            loading="lazy"
            src="/images/home/home-07.jpg"
          />
          <div>
            <p className="mb-3 font-semibold tracking-[3px] text-brand">Furniro Studio</p>
            <h2 className="mb-6 text-[42px] font-bold leading-tight">
              Designed around calm, useful rooms.
            </h2>
            <p className="mb-5 leading-8 text-muted">
              Furniro brings together room-ready furniture, soft materials, and simple silhouettes
              inspired by the original interior commerce design.
            </p>
            <p className="leading-8 text-muted">
              The collection covers living, dining, bedroom, and decorative essentials with
              consistent quality and support.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-beige py-16">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 md:grid-cols-3">
          {VALUES.map((value) => (
            <article key={value.title} className="bg-white p-8">
              <h3 className="mb-3 text-2xl font-semibold">{value.title}</h3>
              <p className="text-muted">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <FeatureHighlights />
    </>
  );
}
