import { useState } from "react";
import { Link } from "react-router";
import { routes } from "../../../app/config";
import { ChevronRightIcon } from "../../../components/icons";
import { cn } from "../../../utils/cn";

const slides = [
  { image: "/images/home/home-04.png", room: "01 — Bed Room", title: "Inner Peace" },
  { image: "/images/home/home-23.png", room: "02 — Dining Room", title: "Gather Around" },
  { image: "/images/home/home-24.png", room: "03 — Living Room", title: "Soft Light" },
  { image: "/images/home/home-16.png", room: "04 — Kitchen", title: "Warm Texture" },
];

export function InspirationSlider() {
  const [active, setActive] = useState(0);
  const next = () => setActive((index) => (index + 1) % slides.length);
  const ordered = [...slides.slice(active), ...slides.slice(0, active)];

  return (
    <section aria-label="Room inspiration" className="overflow-hidden bg-[#fcf8f3] py-11">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 lg:grid-cols-[400px_1fr] lg:px-[100px]">
        <div>
          <h2 className="text-[40px] font-bold leading-tight text-dark">50+ Beautiful rooms inspiration</h2>
          <p className="mt-2 max-w-[370px] font-medium leading-6 text-[#616161]">
            Our designer already made a lot of beautiful prototype of rooms that inspire you
          </p>
          <Link className="mt-6 inline-flex bg-brand px-9 py-3 font-semibold text-white hover:bg-brand-dark" to={routes.shop}>
            Explore More
          </Link>
        </div>

        <div>
          <div className="relative flex items-end gap-6">
            {ordered.map((slide, index) => (
              <figure
                className={cn("relative shrink-0", index === 0 ? "w-full max-w-[404px]" : "hidden w-[372px] md:block")}
                key={slide.image}
              >
                <img
                  alt={slide.title}
                  className={cn("w-full object-cover", index === 0 ? "h-[582px]" : "h-[486px]")}
                  src={slide.image}
                />
                {index === 0 ? (
                  <figcaption className="absolute bottom-6 left-6 flex">
                    <div className="bg-white/75 px-8 py-8 backdrop-blur-[2px]">
                      <p className="text-[#616161]">{slide.room}</p>
                      <p className="mt-2 text-[28px] font-semibold text-dark">{slide.title}</p>
                    </div>
                    <Link aria-label={`View ${slide.title}`} className="grid w-12 place-items-center self-end bg-brand py-4 text-white" to={routes.shop}>
                      <ChevronRightIcon height={20} width={20} />
                    </Link>
                  </figcaption>
                ) : null}
              </figure>
            ))}
            <button
              aria-label="Next slide"
              className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-md md:grid"
              onClick={next}
              type="button"
            >
              <ChevronRightIcon />
            </button>
          </div>

          <div className="mt-6 flex gap-3" role="tablist" aria-label="Slides">
            {slides.map((slide, index) => (
              <button
                aria-label={`Show slide ${index + 1}`}
                aria-selected={index === active}
                className={cn(
                  "h-3 w-3 rounded-full",
                  index === active ? "bg-brand ring-2 ring-brand ring-offset-4" : "bg-[#d8d8d8]",
                )}
                key={slide.image}
                onClick={() => setActive(index)}
                role="tab"
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
