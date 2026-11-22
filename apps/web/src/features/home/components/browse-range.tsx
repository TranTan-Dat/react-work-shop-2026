import { Link } from "react-router";
import { routes } from "../../../app/config";
import { Container } from "../../../components/container";

const rooms = [
  { name: "Dining", image: "/images/home/home-18.png", category: undefined },
  { name: "Living", image: "/images/home/home-01.png", category: "sofa" },
  { name: "Bedroom", image: "/images/home/home-17.png", category: undefined },
];

export function BrowseRange() {
  return (
    <section className="py-14">
      <Container width={1183}>
        <div className="mb-12 text-center">
          <h2 className="text-[32px] font-bold leading-[48px] text-[#333]">Browse The Range</h2>
          <p className="text-xl text-[#666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {rooms.map((room) => (
            <Link
              className="group text-center"
              key={room.name}
              to={room.category ? `${routes.shop}?category=${room.category}` : routes.shop}
            >
              <img
                alt={room.name}
                className="h-[320px] w-full rounded-[10px] object-cover transition-transform duration-300 group-hover:scale-[1.02] md:h-[480px]"
                loading="lazy"
                src={room.image}
              />
              <h3 className="mt-7 text-2xl font-semibold text-[#333]">{room.name}</h3>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
