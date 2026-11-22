import { BrowseRange } from "../features/home/components/browse-range";
import { Hero } from "../features/home/components/hero";
import { InspirationSlider } from "../features/home/components/inspiration-slider";
import { OurProducts } from "../features/home/components/our-products";
import { ShareSetup } from "../features/home/components/share-setup";

export function HomePage() {
  return (
    <>
      <Hero />
      <BrowseRange />
      <OurProducts />
      <InspirationSlider />
      <ShareSetup />
    </>
  );
}
