import { Link } from "@tanstack/react-router";

/** Shown for any URL that has no page */
export function NotFound() {
  return (
    <main>
      <div className="section text-center">
        <p className="text-caption text-muted-foreground">404</p>
        <h1 className="mt-2 text-display">Page not found.</h1>
        <p className="mx-auto mt-4 max-w-prose text-lead text-muted-foreground">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link className="btn-primary btn mt-10" to="/">
          Go home
        </Link>
      </div>
    </main>
  );
}
