"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "Case study", href: "/projects/secure-vault" },
  { label: "Writeups", href: "/writeups" },
  { label: "CV", href: "/amardeep-limbu-cv.pdf", external: true },
  { label: "Contact", href: "/contact" },
];

function isCurrentPage(pathname: string, href: string) {
  if (href === "/writeups") return pathname.startsWith("/writeups");
  return pathname === href;
}

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    // Mobile-only class, so widening the screen with the menu open restores scrolling.
    document.body.classList.toggle("max-md:overflow-hidden", menuOpen);
    return () => document.body.classList.remove("max-md:overflow-hidden");
  }, [menuOpen]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80">
      {/* Blur sits on its own layer: on the header it would clip the fixed mobile menu. */}
      <div className="absolute inset-0 -z-10 bg-background/90 backdrop-blur-md" aria-hidden="true" />
      <div className="page-width flex h-16 items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 font-semibold tracking-tight"
          aria-label="Amardeep Limbu home"
        >
          <Logo className="size-7" />
          Amardeep Limbu
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const current = isCurrentPage(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={link.external ? false : undefined}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm transition-colors hover:text-foreground",
                  current ? "text-foreground" : "text-muted",
                  current &&
                    "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-accent",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="-mr-3.5 ml-1 border-l border-border pl-3">
            <ThemeToggle />
          </span>
        </nav>

        <div className="-mr-3 flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-muted transition-colors hover:text-foreground"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-background px-4 py-6 sm:px-6 transition duration-200 md:hidden",
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0",
        )}
      >
        <ul className="flex flex-col">
          {links.map((link) => {
            const current = isCurrentPage(pathname, link.href);
            return (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  prefetch={link.external ? false : undefined}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-16 items-center text-2xl font-medium tracking-tight transition-colors",
                    current ? "text-accent" : "text-foreground hover:text-accent",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
