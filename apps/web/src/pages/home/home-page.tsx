import { BrowseTheRange } from "./browse-the-range";
import { Hero } from "./hero";
import { InstagramGallery } from "./instagram-gallery";
import { ProductGridSection } from "./product-grid-section";
import { RoomInspiration } from "./room-inspiration";

export function HomePage() {
  return (
    <>
      <Hero />
      <BrowseTheRange />
      <ProductGridSection />
      <RoomInspiration />
      <InstagramGallery />
    </>
  );
}
