import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-width flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="text-muted">404</p>
      <h1 className="page-title mt-4">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="text-link mt-8"
      >
        <ArrowLeft aria-hidden="true" /> Back home
      </Link>
    </div>
  );
}
