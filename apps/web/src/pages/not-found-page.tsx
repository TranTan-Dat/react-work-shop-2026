import { Link } from "react-router";
import { routes } from "../app/config";

export function NotFoundPage() {
  return (
    <section className="grid justify-items-center gap-4 px-4 py-32 text-center">
      <h1 className="text-5xl font-semibold text-brand">404</h1>
      <p className="text-xl text-muted">We couldn’t find that page.</p>
      <Link className="mt-4 bg-brand px-12 py-3 font-semibold text-white hover:bg-brand-dark" to={routes.home}>
        Back to home
      </Link>
    </section>
  );
}
