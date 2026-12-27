import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="page-width flex flex-col gap-2 py-7 text-sm text-muted lg:flex-row lg:items-center lg:justify-between">
        <p>
          <span className="font-medium text-foreground">Amardeep Limbu</span>
          <span className="px-2" aria-hidden="true">/</span>
          Kathmandu, Nepal
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">
          <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0" href="/projects">Work</Link>
          <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0" href="/projects/secure-vault">Case study</Link>
          <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0" href="/writeups">Writeups</Link>
          <a className="inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0" href="/amardeep-limbu-cv.pdf" target="_blank" rel="noreferrer">CV</a>
          <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground lg:min-h-0" href="/contact">Contact</Link>
        </nav>
        <p>Built with Next.js. &copy; {new Date().getFullYear()} Amardeep Limbu.</p>
      </div>
    </footer>
  );
}
