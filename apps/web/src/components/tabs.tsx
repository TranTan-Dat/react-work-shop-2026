import { useId, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

type Tab = { key: string; label: string; content: ReactNode };

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.key);
  const id = useId();
  const current = tabs.find((tab) => tab.key === active) ?? tabs[0];

  return (
    <div>
      <div aria-label="Product information" className="flex flex-wrap justify-center gap-x-8 gap-y-2 lg:gap-x-[52px]" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-controls={`${id}-panel`}
            aria-selected={tab.key === current?.key}
            className={cn("text-xl lg:text-2xl", tab.key === current?.key ? "text-black" : "text-subtle hover:text-black")}
            id={`${id}-${tab.key}`}
            key={tab.key}
            onClick={() => setActive(tab.key)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div aria-labelledby={current ? `${id}-${current.key}` : undefined} className="mx-auto mt-9 max-w-[1026px]" id={`${id}-panel`} role="tabpanel">
        {current?.content}
      </div>
    </div>
  );
}
