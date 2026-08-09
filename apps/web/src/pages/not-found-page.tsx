import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] min-h-[400px] place-items-center gap-4 py-20 text-center">
      <h1 className="text-4xl font-semibold text-dark">Page not found</h1>
      <p className="text-muted">The page you're looking for doesn't exist.</p>
      <Link className="bg-brand px-9 py-3 font-semibold text-white" to="/">
        Back to Home
      </Link>
    </div>
  );
}
