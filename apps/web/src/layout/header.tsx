import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { routes } from "../app/config";
import { CartIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon, CloseIcon } from "../components/icons";
import { useCart } from "../features/cart/hooks/use-cart";
import { useCartStore } from "../features/cart/stores/cart-store";
import { useWishlistStore } from "../features/wishlist/stores/wishlist-store";
import { cn } from "../utils/cn";

const navLinks = [
  { to: routes.home, label: "Home", end: true },
  { to: routes.shop, label: "Shop" },
  { to: routes.about, label: "About" },
  { to: routes.contact, label: "Contact" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <Link className={cn("flex items-center gap-[5px]", className)} to={routes.home}>
      <span aria-hidden="true" className="relative h-6 w-9 shrink-0 overflow-hidden lg:h-8 lg:w-[50px]">
        {/* The logo asset is a padded square; scale it so the mark fills the 50x32 slot. */}
        <img
          alt=""
          className="absolute left-1/2 top-1/2 h-[62px] w-[62px] max-w-none -translate-x-1/2 -translate-y-1/2 lg:h-[83px] lg:w-[83px]"
          src="/images/common/common-01.png"
        />
      </span>
      <span className="font-logo text-2xl font-bold leading-[41px] lg:text-[34px]">Furniro</span>
    </Link>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const wishlistCount = useWishlistStore((state) => state.ids.length);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = term.trim();
    navigate(value ? `${routes.shop}?q=${encodeURIComponent(value)}` : routes.shop);
    setSearchOpen(false);
  }
  const { count } = useCart();
  const openCart = useCartStore((state) => state.openCart);

  return (
    <header className="relative z-20 bg-white">
      <div className="mx-auto flex h-[100px] w-full max-w-[1440px] items-center justify-between px-4 lg:px-12">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-[75px] lg:flex">
          {navLinks.map((link) => (
            <NavLink
              className={({ isActive }) =>
                cn("text-base font-medium transition-colors hover:text-brand", isActive && "text-brand")
              }
              end={link.end}
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-8 lg:gap-[45px]">
          <button aria-label="Account" className="hidden transition-colors hover:text-brand sm:block" type="button">
            <UserIcon />
          </button>
          <button aria-expanded={searchOpen} aria-label="Search" className="transition-colors hover:text-brand" onClick={() => setSearchOpen((open) => !open)} type="button">
            <SearchIcon />
          </button>
          <button aria-label={`Wishlist, ${wishlistCount} items`} className="relative hidden transition-colors hover:text-brand sm:block" type="button">
            <HeartIcon />
            {wishlistCount > 0 ? (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-medium text-white">
                {wishlistCount}
              </span>
            ) : null}
          </button>
          <button
            aria-label={`Cart, ${count} items`}
            className="relative transition-colors hover:text-brand"
            onClick={openCart}
            type="button"
          >
            <CartIcon />
            {count > 0 ? (
              <span
                className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-medium text-white"
                data-testid="cart-count"
              >
                {count}
              </span>
            ) : null}
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <form className="border-t border-line bg-white px-4 py-3 lg:px-12" onSubmit={handleSearch} role="search">
          <input
            aria-label="Search products"
            autoFocus
            className="h-11 w-full max-w-[560px] rounded-[10px] border border-subtle px-4 outline-none focus-visible:ring-2 focus-visible:ring-brand"
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search products..."
            type="search"
            value={term}
          />
        </form>
      ) : null}

      {menuOpen ? (
        <nav aria-label="Mobile" className="grid gap-1 border-t border-line bg-white px-4 py-4 lg:hidden">
          {navLinks.map((link) => (
            <NavLink
              className={({ isActive }) =>
                cn("py-3 text-base font-medium", isActive && "text-brand")
              }
              end={link.end}
              key={link.to}
              onClick={() => setMenuOpen(false)}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
