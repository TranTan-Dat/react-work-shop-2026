import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderResult } from "@testing-library/react";
import type { ReactElement } from "react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";

type Rendered = RenderResult & { router: ReturnType<typeof createMemoryRouter> };
import { routeObjects } from "../app/router";

export function createTestQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 }, mutations: { retry: false } } });
}

/** Renders a single element inside providers + a memory router. */
export function renderWithProviders(ui: ReactElement, { route = "/", path = "*" }: { route?: string; path?: string } = {}): Rendered & { client: QueryClient } {
  const routes: RouteObject[] = [{ path, element: ui }];
  const router = createMemoryRouter(routes, { initialEntries: [route] });
  const client = createTestQueryClient();

  return {
    router,
    client,
    ...render(
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    ),
  };
}

/** Renders the real app routes (with layout) at `route`. */
export function renderApp(route = "/"): Rendered {
  const router = createMemoryRouter(routeObjects, { initialEntries: [route] });
  const client = createTestQueryClient();

  return {
    router,
    ...render(
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    ),
  };
}
