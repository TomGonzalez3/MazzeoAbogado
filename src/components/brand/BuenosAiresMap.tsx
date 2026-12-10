import type { SVGProps } from "react";

/**
 * Silueta oficial (WFS del IGN) de la Provincia de Buenos Aires y de CABA,
 * en equirectangular corregida con cos(-36.5°) y simplificada a 70 y 11
 * vértices. CABA se recorta del polígono provincial (enclave).
 */
const PROVINCIA =
  "M119.3 345.1Q113.9 340.4 115.1 339.5Q116.4 338.6 114.9 335.9Q113.4 333.2 114.0 330.2Q114.6 327.2 113.9 322.7Q113.3 318.3 112.2 317.3Q111.2 316.2 115.1 316.2Q119.1 316.1 122.3 319.2Q125.5 322.2 130.2 323.7Q134.8 325.1 140.5 325.7Q146.2 326.2 160.5 325.6Q174.9 324.9 196.1 321.2Q217.4 317.5 232.9 313.9Q248.5 310.3 264.7 304.7Q280.8 299.1 290.5 294.4Q300.1 289.6 304.0 287.0Q307.9 284.5 310.3 282.0Q312.7 279.5 314.4 272.2Q316.2 264.9 324.0 255.8Q331.8 246.6 340.7 231.3Q349.7 216.0 349.5 205.7Q349.2 195.4 348.2 191.0Q347.3 186.6 342.1 186.9Q336.9 187.2 334.5 186.0Q332.0 184.7 328.7 181.2Q325.4 177.7 323.1 173.2Q320.9 168.7 321.2 162.8Q321.4 157.0 325.9 149.3Q330.4 141.7 328.8 137.4Q327.2 133.2 321.9 127.2Q316.7 121.2 308.6 115.8Q300.6 110.4 290.7 105.4Q280.8 100.3 278.0 101.0Q275.2 101.7 274.2 100.8Q273.2 99.9 273.9 93.1Q274.7 86.3 274.0 84.2Q273.3 82.0 276.2 79.5Q279.0 77.0 279.1 72.7Q279.1 68.3 277.4 67.6Q275.6 66.9 271.5 67.2Q267.3 67.5 260.5 63.3Q253.8 59.2 249.0 57.7Q244.3 56.3 242.7 54.5Q241.2 52.7 238.2 52.2Q235.2 51.8 233.2 50.1Q231.1 48.3 229.1 48.7Q227.1 49.1 218.2 43.1Q209.3 37.2 204.8 32.6Q200.4 28.0 195.3 37.7Q190.2 47.3 188.7 47.4Q187.2 47.4 182.0 45.4Q176.8 43.3 175.5 43.6Q174.3 43.9 171.5 48.1Q168.8 52.2 153.9 68.9Q139.1 85.6 106.3 86.0Q73.5 86.5 71.7 87.7Q69.9 88.9 69.9 250.2Q70.0 411.5 70.5 412.9Q71.0 414.3 75.3 415.4Q79.5 416.4 83.1 418.4Q86.6 420.4 91.5 425.8Q96.3 431.2 104.8 427.4Q113.3 423.7 116.4 417.2Q119.5 410.8 114.9 406.2Q110.4 401.6 109.1 397.9Q107.8 394.1 110.5 390.4Q113.2 386.7 113.9 379.4Q114.6 372.1 117.9 371.4Q121.2 370.7 121.8 369.8Q122.3 368.9 123.5 359.4Q124.7 349.9 119.3 345.1Z";

const CABA =
  "M277.3 95.1Q275.6 93.9 274.8 94.3Q274.0 94.8 273.7 95.2Q273.5 95.6 272.9 97.0Q272.4 98.4 272.5 99.4Q272.6 100.3 274.0 101.5Q275.4 102.7 276.0 102.0Q276.6 101.2 277.0 100.9Q277.3 100.7 278.2 100.5Q279.1 100.3 279.8 99.6Q280.5 98.8 279.7 97.6Q279.0 96.3 277.3 95.1Z";

/** Retícula de coordenadas: meridianos y paralelos cada 1°. */
const GRID_X = [85.8, 127.5, 169.3, 211.1, 252.8, 294.6, 336.4];
const GRID_Y = [66.4, 118.3, 170.3, 222.2, 274.2, 326.1, 378.1, 430];

const CABA_X = 276;
const CABA_Y = 98.3;
const LA_PLATA_X = 296.5;
const LA_PLATA_Y = 114.2;

export function BuenosAiresMap({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 420 460"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mapa de cobertura en Ciudad Autónoma de Buenos Aires y Provincia de Buenos Aires"
      className={className}
      {...props}
    >
      <defs>
        <radialGradient id="mz-map-caba-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E7D2AF" stopOpacity="0.34" />
          <stop offset="52%" stopColor="#C59B5F" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#C59B5F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g aria-hidden="true">
        {GRID_X.map((x) => (
          <line
            key={`meridian-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={460}
            stroke="#C59B5F"
            strokeOpacity="0.08"
            strokeWidth="0.5"
          />
        ))}
        {GRID_Y.map((y) => (
          <line
            key={`parallel-${y}`}
            x1={0}
            y1={y}
            x2={420}
            y2={y}
            stroke="#C59B5F"
            strokeOpacity="0.08"
            strokeWidth="0.5"
          />
        ))}
      </g>

      <path
        d={PROVINCIA}
        fill="#0F203A"
        stroke="#C59B5F"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      <circle
        cx={CABA_X}
        cy={CABA_Y}
        r="26"
        fill="url(#mz-map-caba-halo)"
      />

      <path
        d={CABA}
        fill="#E7D2AF"
        stroke="#C59B5F"
        strokeOpacity="0.7"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />

      <circle
        cx={CABA_X}
        cy={CABA_Y}
        r="3.4"
        fill="none"
        stroke="#E7D2AF"
        strokeOpacity="0.55"
        strokeWidth="0.6"
      />
      <circle cx={CABA_X} cy={CABA_Y} r="1.5" fill="#FFF4DE" />

      <g
        style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        aria-hidden="true"
      >
        <line
          x1={258}
          y1={99.2}
          x2={270}
          y2={98.3}
          stroke="#E7D2AF"
          strokeOpacity="0.45"
          strokeWidth="0.6"
        />
        <text
          x={254}
          y={101.5}
          textAnchor="end"
          fontSize="8.5"
          letterSpacing="1.6"
          fill="#E7D2AF"
          fillOpacity="0.92"
        >
          CABA
        </text>

        <circle
          cx={LA_PLATA_X}
          cy={LA_PLATA_Y}
          r="1.3"
          fill="none"
          stroke="#C59B5F"
          strokeOpacity="0.5"
          strokeWidth="0.5"
        />
        <text
          x={290}
          y={117}
          textAnchor="end"
          fontSize="6.5"
          letterSpacing="1.3"
          fill="#C59B5F"
          fillOpacity="0.62"
        >
          LA PLATA
        </text>

        <text
          x={188}
          y={226}
          textAnchor="middle"
          fontSize="10.5"
          letterSpacing="3"
          fill="#C59B5F"
          fillOpacity="0.78"
        >
          PROVINCIA DE
        </text>
        <text
          x={188}
          y={241}
          textAnchor="middle"
          fontSize="10.5"
          letterSpacing="3"
          fill="#C59B5F"
          fillOpacity="0.78"
        >
          BUENOS AIRES
        </text>
      </g>
    </svg>
  );
}
