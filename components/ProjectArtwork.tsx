import { ViewTransition } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const sentimentRows = [
  { label: "Positive", marks: 14, className: "bg-white" },
  { label: "Neutral", marks: 9, className: "border border-white" },
  { label: "Negative", marks: 6, className: "bg-white/40" },
];

export function ProjectArtwork({
  kind,
  preload = false,
}: {
  kind: Project["preview"];
  preload?: boolean;
}) {
  return (
    // Same name on both pages, so the artwork glides between the list and the case study.
    <ViewTransition name={`artwork-${kind}`} share="morph" default="none">
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden",
          // Preloaded artwork is above the fold, where a scroll reveal would leave it half cropped.
          !preload && "shutter",
          kind !== "vault" && "lg:aspect-[2/1]",
          kind === "vault" && "border border-border bg-surface",
          kind === "insights" && "bg-accent-solid text-white",
          kind === "agent" && "bg-panel text-panel-foreground",
        )}
      >
        {kind === "vault" && (
          <Image
            src="/secure-vault-preview.png"
            alt="Secure Vault password manager interface preview"
            fill
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            sizes="(max-width: 768px) 100vw, 600px"
            // Repeats what `fill` sets inline: the production CSP blocks inline styles.
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        )}

        {kind === "insights" && (
          <div className="flex h-full flex-col justify-evenly p-5 sm:p-8 md:p-5 lg:p-6">
            {sentimentRows.map((row) => (
              <div key={row.label}>
                <p className="text-sm font-medium sm:text-base md:text-sm">{row.label}</p>
                <div className="mt-2 grid grid-cols-[repeat(14,1fr)] gap-1 sm:gap-1.5">
                  {Array.from({ length: row.marks }, (_, index) => (
                    <span key={index} className={cn("aspect-square", row.className)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {kind === "agent" && (
          <ol className="flex h-full flex-col justify-center p-5 font-mono text-4xl leading-tight font-medium tracking-tighter sm:p-8 sm:text-6xl md:text-5xl lg:text-5xl">
            <li className="opacity-40">inspect</li>
            <li className="pl-[1ch] opacity-70">run</li>
            <li className="pl-[2ch] text-panel-accent">
              write
              <span className="agent-cursor ml-2 inline-block h-[0.8em] w-[0.5em] bg-current align-[-0.08em]" />
            </li>
          </ol>
        )}
      </div>
    </ViewTransition>
  );
}
