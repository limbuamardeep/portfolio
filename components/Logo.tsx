// Same shape as app/icon.svg, coloured by the site theme instead of the system one.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4 56 32 8h10v40h18v8H34V20L13 56Z" />
      <path className="fill-accent" d="M23.5 38H34v7H19.42Z" />
    </svg>
  );
}
