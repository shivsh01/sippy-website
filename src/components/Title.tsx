import type { ReactNode } from "react";

export function Title({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="rise font-display text-[min(11vw,4rem)] leading-none text-balance lg:text-[clamp(3.25rem,4.6vw,5.5rem)]"
    >
      {children}
    </h2>
  );
}
