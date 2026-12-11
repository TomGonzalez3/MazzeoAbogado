import type { SVGProps } from "react";

export function MazzeoMonogram({
  className,
  size = 44,
  variant = "emblem",
}: {
  className?: string;
  size?: number;
  variant?: "emblem" | "mark";
}) {
  const isEmblem = variant === "emblem";

  const svgProps: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: isEmblem ? "0 0 120 120" : "14 14 92 92",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    role: "img",
    "aria-label": "Dr. Ezequiel Mazzeo, Abogado",
  };

  return (
    <svg {...svgProps}>
      {isEmblem && (
        <>
          <circle cx="60" cy="60" r="58" fill="#081426" />
          <circle
            cx="60"
            cy="60"
            r="55.2"
            stroke="#C59B5F"
            strokeWidth="2.4"
          />
          <circle
            cx="60"
            cy="60"
            r="50.6"
            stroke="#C59B5F"
            strokeWidth="0.95"
            strokeOpacity="0.85"
          />
        </>
      )}

      {/* Editorial serif M */}
      <path
        d="M 26 34 H 41.5 L 61 72 L 80.5 34 H 94 V 36.2 C 90.2 36.4 88 37.8 88 41.5 V 76.5 C 88 80.2 90.2 81.6 94 81.8 V 84 H 74.5 V 81.8 C 78.3 81.6 80.5 80.2 80.5 76.5 V 43.5 L 59.5 84 H 57.5 L 36.5 43.5 V 76.5 C 36.5 80.2 38.7 81.6 43 81.8 V 84 H 26 V 81.8 C 29.8 81.6 32.5 80.2 32.5 76.5 V 41.5 C 32.5 37.8 29.8 36.4 26 36.2 Z"
        fill={isEmblem ? "#FFFFFF" : "currentColor"}
      />

      {/* Diagonal champagne gold fountain pen */}
      <g transform="rotate(45 60 60)">
        {isEmblem && (
          <>
            <path
              d="M 18 60 C 18 58 20.2 57.2 23.5 57.2 L 70 57 L 70 63 L 23.5 62.8 C 20.2 62.8 18 62 18 60 Z"
              fill="#081426"
              stroke="#081426"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 74.2 57.2 L 82.6 54.4 C 89.2 56.1 96.6 58.1 104.2 60 C 96.6 61.9 89.2 63.9 82.6 65.6 L 74.2 62.8 Z"
              fill="#081426"
              stroke="#081426"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Barrel */}
        <path
          d="M 18.5 60 C 18.5 58.3 20.4 57.6 23.5 57.6 L 69.5 57.3 L 69.5 62.7 L 23.5 62.4 C 20.4 62.4 18.5 61.7 18.5 60 Z"
          fill="#C59B5F"
        />
        {/* Specular highlight along barrel */}
        <path
          d="M 22 59.1 L 68.5 58.9"
          stroke="#E7D2AF"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        {/* Collar ring */}
        <rect
          x="70.6"
          y="56.6"
          width="2.6"
          height="6.8"
          rx="0.6"
          fill="#C59B5F"
        />
        {/* Nib */}
        <path
          d="M 74.4 57.4 L 82.5 54.7 C 89 56.3 96.5 58.2 103.8 60 C 96.5 61.8 89 63.7 82.5 65.3 L 74.4 62.6 Z"
          fill="#C59B5F"
        />
        {/* Nib upper facet highlight */}
        <path
          d="M 75.2 58.2 L 82.6 55.8 C 88.2 57.2 94.6 58.7 100.8 60"
          stroke="#E7D2AF"
          strokeWidth="0.7"
          strokeOpacity="0.7"
        />
        {/* Breather hole and ink slit */}
        <circle
          cx="86.4"
          cy="60"
          r="1.4"
          fill={isEmblem ? "#081426" : "#081426"}
        />
        <line
          x1="87.8"
          y1="60"
          x2="103"
          y2="60"
          stroke="#081426"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
