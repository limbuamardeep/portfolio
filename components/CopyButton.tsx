"use client";

import * as React from "react";
import { DecryptText } from "@/components/DecryptText";

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = React.useState<"Copy" | "Copied" | "Copy failed">("Copy");

  React.useEffect(() => {
    if (status === "Copy") return;
    const timer = setTimeout(() => setStatus("Copy"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setStatus("Copied");
        } catch {
          setStatus("Copy failed");
        }
      }}
      className="min-h-11 shrink-0 text-sm text-muted transition-colors hover:text-accent"
    >
      <span aria-live="polite">
        <DecryptText text={status} />
      </span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
