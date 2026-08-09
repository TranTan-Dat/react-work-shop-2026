import { useState } from "react";
import { Link, NavLink } from "react-router";
import { cn } from "../lib/cn";
import { getCartItemCount, useCartStore } from "../stores/cart-store";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" }
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const itemCount = useCartStore((state) => getCartItemCount(state.items));

  return (
    <header className="bg-white">
      <nav className="mx-auto flex min-h-[100px] w-[min(1240px,calc(100%-32px))] items-center justify-between gap-6">
        <Link
          className="flex shrink-0 items-center gap-2 text-[34px] font-bold leading-none"
          to="/"
        >
          <img className="h-9 w-9 object-contain" src="/images/common/common-01.png" alt="" />
          Furniro
        </Link>

        <div className="hidden items-center gap-[72px] text-base font-medium lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              className={({ isActive }) => cn("hover:text-brand", isActive && "text-brand")}
              end={link.to === "/"}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 text-black sm:gap-6">
          <button
            aria-label="Account"
            className="hidden h-10 w-10 place-items-center hover:text-brand sm:grid"
            type="button"
          >
            <AccountIcon />
          </button>
          <button
            aria-label="Search"
            className="hidden h-10 w-10 place-items-center hover:text-brand sm:grid"
            type="button"
          >
            <SearchIcon />
          </button>
          <button
            aria-label="Wishlist"
            className="hidden h-10 w-10 place-items-center hover:text-brand sm:grid"
            type="button"
          >
            <WishlistIcon />
          </button>
          <Link
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center hover:text-brand"
            to="/cart"
          >
            <CartIcon />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand text-[11px] font-semibold text-white">
                {itemCount}
              </span>
            ) : null}
          </Link>
          <button
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center hover:text-brand lg:hidden"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {isMenuOpen ? (
        <div className="border-t border-line lg:hidden">
          <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-4 py-4 text-base font-medium">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                className={({ isActive }) => cn("hover:text-brand", isActive && "text-brand")}
                end={link.to === "/"}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function AccountIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function WishlistIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M6 8h15l-2 9H8L6 8Z" />
      <path d="M6 8 5 4H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}
