import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { useCartSeed } from "../features/cart/hooks/use-cart";
import { CartSidebar } from "./cart-sidebar";
import { Footer } from "./footer";
import { Header } from "./header";

export function MainLayout() {
  const { pathname } = useLocation();
  useCartSeed();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
