import { CHRISTMAS } from "../lib/theme";

const INK = "#1C1C1A";
const RED = "#BE4436";
const PAPER = "#FDF8EF";

// Hand-drawn Santa hat, perched on the hero house doodle.
export default function SantaHat({ className = "", style }) {
  if (!CHRISTMAS) return null;
  return (
    <svg
      viewBox="0 0 110 84"
      className={className}
      style={style}
      aria-hidden="true"
      data-testid="santa-hat"
    >
      <path
        d="M24 64 C 28 38 46 20 68 15 C 84 11 94 22 91 36 C 89 48 76 56 62 60 C 48 64 34 66 24 64 Z"
        fill={RED}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="14" r="9" fill={PAPER} stroke={INK} strokeWidth="4" />
      <path
        d="M16 62 Q 54 72 92 62 L 90 74 Q 54 82 18 74 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
