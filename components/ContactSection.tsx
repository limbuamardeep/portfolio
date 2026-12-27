import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { DecryptText } from "@/components/DecryptText";
import { cn } from "@/lib/utils";

const email = "limbuamardeep18@gmail.com";

const profiles = [
  { label: "GitHub", handle: "limbuamardeep", href: "https://github.com/limbuamardeep" },
  {
    label: "LinkedIn",
    handle: "Amardeep Limbu",
    href: "https://www.linkedin.com/in/amardeep-limbu-b56b3b369",
  },
  { label: "CV", handle: "View PDF", href: "/amardeep-limbu-cv.pdf" },
];

const row = "contact-row relative grid min-h-18 items-center gap-x-4 py-3 sm:grid-cols-[6rem_1fr]";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id={standalone ? undefined : "contact"}
      className="page-width grid scroll-mt-16 gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
      aria-labelledby="contact-heading"
    >
      <div>
        <Heading
          id="contact-heading"
          className={cn("text-balance", standalone ? "page-title" : "section-title reveal")}
        >
          <DecryptText text="Have a project, question, or opportunity?" />
        </Heading>
        <p className="mt-4 max-w-md leading-7 text-muted">
          I&apos;d be glad to hear from you. Email is the best way to get in touch.
        </p>
      </div>
      <ul className="self-start">
        <li className={row}>
          <span className="text-sm text-muted">Email</span>
          <span className="flex min-w-0 items-center justify-between gap-4">
            <a
              href={`mailto:${email}`}
              className="min-w-0 font-medium wrap-anywhere transition-colors hover:text-accent sm:text-lg"
            >
              {email}
            </a>
            <CopyButton value={email} />
          </span>
        </li>
        {profiles.map((profile) => (
          <li key={profile.href}>
            <a
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              className={cn(row, "group transition-colors hover:text-accent")}
            >
              <span className="text-sm text-muted">{profile.label}</span>
              <span className="flex items-center justify-between gap-4 font-medium sm:text-lg">
                {profile.handle}
                <ArrowUpRight
                  className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
