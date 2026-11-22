import { createBrowserRouter, type RouteObject } from "react-router";
import { MainLayout } from "../layout/main-layout";
import { AboutPage } from "../pages/about-page";
import { BlogPage } from "../pages/blog-page";
import { CartPage } from "../pages/cart-page";
import { CheckoutPage } from "../pages/checkout-page";
import { ComparePage } from "../pages/compare-page";
import { ContactPage } from "../pages/contact-page";
import { HomePage } from "../pages/home-page";
import { NotFoundPage } from "../pages/not-found-page";
import { PostDetailPage } from "../pages/post-detail-page";
import { ProductDetailPage } from "../pages/product-detail-page";
import { ShopPage } from "../pages/shop-page";

export const routeObjects: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shop", element: <ShopPage /> },
      { path: "shop/:slug", element: <ProductDetailPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "blog", element: <BlogPage /> },
      { path: "blog/:slug", element: <PostDetailPage /> },
      { path: "compare", element: <ComparePage /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routeObjects);
