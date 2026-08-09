const FEATURES = [
  { title: "High Quality", subtitle: "crafted from top materials", icon: "award" as const },
  { title: "Warranty Protection", subtitle: "Over 2 years", icon: "shield" as const },
  { title: "Free Shipping", subtitle: "Order over 150 $", icon: "truck" as const },
  { title: "24 / 7 Support", subtitle: "Dedicated support", icon: "headset" as const }
];

export function FeatureHighlights() {
  return (
    <section className="bg-[#faf3ea] py-[38px]">
      <div className="mx-auto grid w-[min(1334px,calc(100%-32px))] gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="flex items-center gap-3">
            <FeatureIcon name={feature.icon} />
            <div>
              <h3 className="text-[25px] font-semibold">{feature.title}</h3>
              <p className="text-xl font-medium text-[#898989]">{feature.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: "award" | "shield" | "truck" | "headset" }) {
  const paths: Record<typeof name, string> = {
    award: "M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Z",
    shield: "M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Zm-1 12-3-3 1.4-1.4L11 11.2l4.6-4.6L17 8l-6 6Z",
    truck: "M2 8h11v8H2V8Zm11 3h4l3 3v2h-7v-5ZM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
    headset: "M4 13a8 8 0 0 1 16 0v4a3 3 0 0 1-3 3h-1v-6h3v-1a7 7 0 0 0-14 0v1h3v6H7a3 3 0 0 1-3-3v-4Z"
  };

  return (
    <svg
      aria-hidden="true"
      className="h-12 w-12 shrink-0 text-brand"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.2"
      viewBox="0 0 24 24"
    >
      <path d={paths[name]} />
    </svg>
  );
}
