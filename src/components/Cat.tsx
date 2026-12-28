/** An example of someone's own character. Original art, like the water drop. */
export function Cat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      <path
        d="M88 112 q26 0 20 -34"
        stroke="#aa5b2b"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M48 122 V142 M74 122 V142" stroke="#aa5b2b" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="61" cy="104" rx="31" ry="30" fill="#da6119" />
      <ellipse cx="54" cy="110" rx="15" ry="18" fill="#ffe3c7" />
      <path
        d="M22 46 L24 8 L46 24 H70 L92 8 L94 46 Q94 82 58 82 Q22 82 22 46 Z"
        fill="#da6119"
        stroke="#da6119"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M52 22 V34 M62 22 V34" stroke="#aa5b2b" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="42" cy="50" rx="5" ry="7" fill="#072b1c" />
      <ellipse cx="68" cy="50" rx="5" ry="7" fill="#072b1c" />
      <circle cx="40" cy="47" r="1.800" fill="#ffffff" />
      <circle cx="66" cy="47" r="1.800" fill="#ffffff" />
      <path d="M51 59 h8 l-4 5 z" fill="#072b1c" />
      <path
        d="M47 68 q4 4 8 -1 q4 5 8 1"
        stroke="#072b1c"
        strokeWidth="2.500"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 60 L14 57 M30 66 L15 69 M80 60 L96 57 M80 66 L95 69"
        stroke="#072b1c"
        strokeWidth="1.800"
        strokeLinecap="round"
      />
    </svg>
  );
}
