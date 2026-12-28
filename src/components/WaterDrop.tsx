import type { ComponentProps } from "react";

const BODY =
  "M80 8 C88 38 130 72 130 114 A50 50 0 0 1 30 114 C30 72 72 38 80 8 Z";

/** The character from the app, facing left. Its limbs move with the classes in globals.css. */
export function WaterDrop(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 160 200"
      role="img"
      aria-label="Sippy, a water drop with arms and legs"
      {...props}
    >
      <g className="leg leg-back">
        <path
          d="M92 158 V192"
          stroke="#1769b8"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M97 198 H79 a8 8 0 0 1 8 -9 h10 z" fill="#8fc7ff" />
      </g>
      <g className="leg leg-front">
        <path
          d="M68 158 V192"
          stroke="#1d7fd6"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M73 198 H55 a8 8 0 0 1 8 -9 h10 z" fill="#8fc7ff" />
      </g>
      <g className="body">
        <path
          className="arm arm-back"
          d="M122 112 q18 8 16 28"
          stroke="#1769b8"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path d={BODY} fill="#2f95ee" stroke="#ffffff" strokeWidth="4" />
        <path
          d="M112 92 q8 12 6 28"
          stroke="#9fd2ff"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <g className="eyes" fill="#12355f">
          <ellipse cx="57" cy="102" rx="6" ry="9" />
          <ellipse cx="86" cy="102" rx="6" ry="9" />
          <circle cx="55" cy="98" r="2.2" fill="#ffffff" />
          <circle cx="84" cy="98" r="2.2" fill="#ffffff" />
        </g>
        <ellipse cx="46" cy="119" rx="7" ry="4" fill="#ff9bb0" opacity="0.7" />
        <ellipse cx="98" cy="119" rx="7" ry="4" fill="#ff9bb0" opacity="0.7" />
        <ellipse
          className="mouth"
          cx="71"
          cy="124"
          rx="8"
          ry="6"
          fill="#12355f"
        />
        <path
          className="arm arm-front"
          d="M38 114 q-20 6 -20 28"
          stroke="#1d7fd6"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function DropIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="26 4 108 164" className={className} aria-hidden>
      <path d={BODY} fill="#2f95ee" stroke="#ffffff" strokeWidth="7" />
      <ellipse cx="62" cy="108" rx="8" ry="12" fill="#12355f" />
      <ellipse cx="96" cy="108" rx="8" ry="12" fill="#12355f" />
    </svg>
  );
}
