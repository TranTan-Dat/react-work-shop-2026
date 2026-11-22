const gallery = [
  { src: "/images/home/home-08.png", box: "left-[-196px] top-[119px] h-[382px] w-[274px]" },
  { src: "/images/home/home-10.png", box: "left-[94px] top-[189px] h-[312px] w-[451px]" },
  { src: "/images/home/home-12.png", box: "left-[561px] top-[275px] h-[392px] w-[295px]" },
  { src: "/images/home/home-14.png", box: "left-[872px] top-[218px] h-[348px] w-[290px]" },
  { src: "/images/home/home-16.png", box: "left-[1178px] top-[133px] h-[433px] w-[425px]" },
  { src: "/images/home/home-09.png", box: "left-[-196px] top-[517px] h-[323px] w-[381px]" },
  { src: "/images/home/home-11.png", box: "left-[201px] top-[517px] h-[242px] w-[344px]" },
  { src: "/images/home/home-13.png", box: "left-[872px] top-[582px] h-[242px] w-[178px]" },
  { src: "/images/home/home-15.png", box: "left-[1066px] top-[582px] h-[196px] w-[258px]" },
];

export function ShareSetup() {
  return (
    <section aria-labelledby="share-title" className="overflow-hidden pb-12 pt-12">
      <div className="text-center">
        <p className="font-semibold text-[#616161]">Share your setup with</p>
        <h2 className="text-[40px] font-bold leading-[60px] text-dark" id="share-title">
          #FuniroFurniture
        </h2>
      </div>

      {/* Desktop collage positioned like the Figma frame (1440px wide, centered). */}
      <div className="relative mx-auto mt-[-132px] hidden h-[840px] w-[1440px] lg:block">
        {gallery.map((item) => (
          <img alt="" className={`absolute object-cover ${item.box}`} key={item.src} loading="lazy" src={item.src} />
        ))}
      </div>

      <div className="mx-auto mt-8 grid w-[calc(100%-32px)] grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
        {gallery.map((item) => (
          <img alt="" className="h-40 w-full object-cover sm:h-56" key={item.src} loading="lazy" src={item.src} />
        ))}
      </div>
    </section>
  );
}
