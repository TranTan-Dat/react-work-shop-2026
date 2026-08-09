import { Link } from "react-router";

export function RoomInspiration() {
  return (
    <section className="bg-[#fcf8f3] py-11">
      <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <h2 className="text-[40px] font-bold leading-tight text-dark">
            50+ Beautiful rooms inspiration
          </h2>
          <p className="mt-2 max-w-[370px] font-medium leading-6 text-[#616161]">
            Our designer already made a lot of beautiful prototype of rooms that inspire you.
          </p>
          <Link className="mt-6 inline-flex bg-brand px-9 py-3 font-semibold text-white" to="/shop">
            Explore More
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-[404px_1fr]">
          <div className="relative">
            <img
              alt="Room inspiration"
              className="h-[582px] w-full object-cover"
              decoding="async"
              loading="lazy"
              src="/images/home/home-10.png"
            />
            <div className="absolute bottom-6 left-6 flex">
              <div className="bg-white/80 px-8 py-8">
                <p className="text-[#616161]">01 - Bed Room</p>
                <h3 className="mt-2 text-[28px] font-semibold text-dark">Inner Peace</h3>
              </div>
              <div className="grid w-12 place-items-center self-end bg-brand py-4 text-white">
                &#8594;
              </div>
            </div>
          </div>
          <img
            alt="Room"
            className="hidden h-[486px] w-full object-cover md:block"
            decoding="async"
            loading="lazy"
            src="/images/home/home-11.png"
          />
        </div>
      </div>
    </section>
  );
}
