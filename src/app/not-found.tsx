import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl font-bold text-gradient">404</p>
      <p className="mt-4 text-muted-foreground">
        This title isn&apos;t in the catalog. Even the best analysts hit missing data.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  );
}
