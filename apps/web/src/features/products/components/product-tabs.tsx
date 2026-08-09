import { useState } from "react";
import { cn } from "../../../lib/cn";
import type { ProductTab } from "../../../types/product";

type ProductTabsProps = {
  tabs: ProductTab[];
  detailImages?: string[];
};

export function ProductTabs({ tabs, detailImages = [] }: ProductTabsProps) {
  const initialTab = tabs.find((tab) => tab.active) ?? tabs[0];
  const [activeKey, setActiveKey] = useState(initialTab?.key);
  const activeTab = tabs.find((tab) => tab.key === activeKey) ?? initialTab;

  if (!activeTab) {
    return null;
  }

  return (
    <section className="border-y border-line py-12">
      <div className="mx-auto w-[min(1026px,calc(100%-32px))]">
        <div className="flex flex-wrap justify-center gap-6 text-lg sm:gap-14 sm:text-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={cn(
                "pb-2",
                tab.key === activeTab.key ? "font-medium text-dark" : "text-muted"
              )}
              type="button"
              onClick={() => setActiveKey(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 text-justify text-muted">
          {activeTab.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {activeTab.key === "description" && detailImages.length > 0 ? (
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {detailImages.map((image) => (
              <img
                key={image}
                alt=""
                className="h-[348px] w-full rounded-[10px] bg-beige object-cover"
                decoding="async"
                loading="lazy"
                src={image}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
