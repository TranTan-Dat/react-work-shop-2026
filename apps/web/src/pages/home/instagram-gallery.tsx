const GALLERY_IMAGES = [
  "/images/home/home-13.png",
  "/images/home/home-14.png",
  "/images/home/home-15.png",
  "/images/home/home-16.png",
  "/images/home/home-17.png",
  "/images/home/home-18.png",
  "/images/home/home-19.png",
  "/images/home/home-21.png",
  "/images/home/home-23.png",
  "/images/home/home-24.png"
];

export function InstagramGallery() {
  return (
    <section className="py-16">
      <div className="mx-auto w-[min(1240px,calc(100%-32px))] text-center">
        <p className="text-sm font-medium text-muted">Share your setup with</p>
        <h2 className="mt-2 text-[40px] font-bold text-dark">#FuniroFurniture</h2>
      </div>
      <div className="mx-auto mt-10 w-[min(1240px,calc(100%-32px))] columns-2 gap-4 sm:columns-3 lg:columns-5">
        {GALLERY_IMAGES.map((image) => (
          <img
            key={image}
            alt=""
            className="mb-4 w-full break-inside-avoid rounded-[4px] object-cover"
            decoding="async"
            loading="lazy"
            src={image}
          />
        ))}
      </div>
    </section>
  );
}
