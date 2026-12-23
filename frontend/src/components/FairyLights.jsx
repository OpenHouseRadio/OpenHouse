import { CHRISTMAS } from "../lib/theme";

const INK = "#1C1C1A";
const BULB_COLORS = ["#BE4436", "#2F5D3A", "#D9A441", "#3E6E8E"];

// Hand-drawn string of fairy lights that drapes under the site header.
// Bulbs hang from a sagging wire; positions hand-placed over a 1200px wire.
const BULBS = [
  { x: 55, y: 12 }, { x: 150, y: 19 }, { x: 250, y: 12 },
  { x: 355, y: 19 }, { x: 455, y: 12 }, { x: 560, y: 19 },
  { x: 660, y: 12 }, { x: 765, y: 19 }, { x: 865, y: 12 },
  { x: 970, y: 19 }, { x: 1070, y: 12 }, { x: 1165, y: 17 },
];

export default function FairyLights({ className = "" }) {
  if (!CHRISTMAS) return null;
  return (
    <svg
      viewBox="0 0 1200 30"
      className={className}
      style={{ overflow: "visible" }}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      data-testid="fairy-lights"
    >
      <path
        d="M0 2 Q 100 20 200 3 T 400 3 T 600 3 T 800 3 T 1000 3 T 1200 3"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {BULBS.map((b, i) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <line x1="0" y1="-4" x2="0" y2="1" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <ellipse
            cx="0"
            cy="5.5"
            rx="3.4"
            ry="4.6"
            fill={BULB_COLORS[i % BULB_COLORS.length]}
            stroke={INK}
            strokeWidth="1.8"
          />
        </g>
      ))}
    </svg>
  );
}
