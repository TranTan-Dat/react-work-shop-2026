import type { ReactNode } from "react";
import { ShieldCheckIcon, SupportIcon, TrophyIcon, TruckIcon } from "../components/icons";

const features: Array<{ icon: ReactNode; title: string; text: string }> = [
  { icon: <TrophyIcon height={60} width={60} />, title: "High Quality", text: "crafted from top materials" },
  { icon: <ShieldCheckIcon height={60} width={60} />, title: "Warranty Protection", text: "Over 2 years" },
  { icon: <TruckIcon height={60} width={60} />, title: "Free Shipping", text: "Order over 150 $" },
  { icon: <SupportIcon height={60} width={60} />, title: "24 / 7 Support", text: "Dedicated support" },
];

export function FeatureBar() {
  return (
    <section aria-label="Features" className="bg-feature py-12 lg:py-[100px]">
      <div className="mx-auto grid w-full max-w-[1334px] gap-8 px-4 sm:grid-cols-2 lg:flex lg:justify-between lg:px-0">
        {features.map((feature) => (
          <div className="flex items-center gap-2.5 text-ink " key={feature.title}>
            <span className="shrink-0">{feature.icon}</span>
            <div>
              <h3 className="text-[25px] font-semibold leading-[38px]">{feature.title}</h3>
              <p className="text-xl font-medium leading-[30px] text-muted">{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
