import type { ReactNode } from "react";

export function ErrorMessage({ message = "Something went wrong.", onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="grid justify-items-center gap-4 py-16 text-center" role="alert">
      <p className="text-xl text-danger">{message}</p>
      {onRetry ? (
        <button className="border border-brand px-8 py-2 font-semibold text-brand hover:bg-brand hover:text-white" onClick={onRetry} type="button">
          Try again
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="py-16 text-center text-xl text-muted">{children}</p>;
}
