import { createBrowserRouter } from "react-router";
import { Layout } from "./layout/layout";
import { AboutPage } from "./pages/about-page";
import { CartPage } from "./pages/cart-page";
import { CheckoutPage } from "./pages/checkout-page";
import { ContactPage } from "./pages/contact-page";
import { HomePage } from "./pages/home/home-page";
import { NotFoundPage } from "./pages/not-found-page";
import { ProductDetailPage } from "./pages/product-detail-page";
import { ShopPage } from "./pages/shop-page";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shop", element: <ShopPage /> },
      { path: "product/:slug", element: <ProductDetailPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);
