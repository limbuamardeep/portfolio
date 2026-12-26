import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type Writeup } from "@/lib/writeups";

export function WriteupList({
  writeups,
  headingLevel: Heading = "h2",
}: {
  writeups: Writeup[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {writeups.map((writeup) => (
        <li key={writeup.slug}>
          <Link
            href={`/writeups/${writeup.slug}`}
            className="group grid gap-3 py-8 sm:grid-cols-[8rem_1fr_auto] sm:gap-8"
          >
            <time className="text-sm leading-7 text-muted" dateTime={writeup.date}>
              {formatDate(writeup.date)}
            </time>
            <div>
              <Heading className="text-xl font-medium tracking-tight text-balance transition-colors group-hover:text-accent">
                {writeup.title}
              </Heading>
              <p className="mt-2 max-w-2xl leading-7 text-muted">{writeup.summary}</p>
              <p className="mt-3 text-sm text-muted">{writeup.tags.join(" · ")}</p>
            </div>
            <ArrowRight
              className="hidden h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-accent sm:mt-1 sm:block"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
