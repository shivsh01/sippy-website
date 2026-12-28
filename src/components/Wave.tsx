/** A strip of moving waves in the current text colour. Turn it over for a bottom edge. */
export function Wave({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`wave pointer-events-none h-10 ${className}`} />;
}
