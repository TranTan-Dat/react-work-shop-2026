import { Container } from "../components/container";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

const values = [
  { title: "Premium Material", text: "Durable surfaces and textiles made for daily use." },
  { title: "Room Collections", text: "Coordinated pieces for fast and confident styling." },
  { title: "Reliable Support", text: "Delivery, warranty, and care help when you need it." },
];

export function AboutPage() {
  return (
    <>
      <PageBanner title="About" />

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2" width={1183}>
          <img alt="Furniro showroom" className="h-[520px] w-full rounded-[10px] object-cover" src="/images/home/home-07.jpg" />
          <div>
            <p className="mb-3 font-semibold tracking-[3px] text-brand">Furniro Studio</p>
            <h2 className="mb-6 text-[42px] font-bold leading-tight">Designed around calm, useful rooms.</h2>
            <p className="mb-5 leading-8 text-muted">
              Furniro brings together room-ready furniture, soft materials, and simple silhouettes inspired by the
              original interior commerce design.
            </p>
            <p className="leading-8 text-muted">
              The collection covers living, dining, bedroom, and decorative essentials with consistent quality and
              support.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-beige py-16">
        <Container className="grid gap-8 md:grid-cols-3" width={1183}>
          {values.map((value) => (
            <article className="bg-white p-8" key={value.title}>
              <h3 className="mb-3 text-2xl font-semibold">{value.title}</h3>
              <p className="text-muted">{value.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <FeatureBar />
    </>
  );
}
