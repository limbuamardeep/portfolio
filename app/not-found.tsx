import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DecryptText } from "@/components/DecryptText";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested portfolio page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="page-width flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="text-muted">404</p>
      <h1 className="page-title mt-4">
        <DecryptText text="This page doesn't exist." />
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
