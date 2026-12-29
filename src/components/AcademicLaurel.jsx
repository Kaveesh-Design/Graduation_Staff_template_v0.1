import React from 'react';

const LEFT_LEAVES = [
  { cx: 108, cy: 204, r: -46, rx: 14, ry: 5.5 },
  { cx: 92, cy: 184, r: -34, rx: 15, ry: 5.5 },
  { cx: 80, cy: 160, r: -22, rx: 15.5, ry: 5.8 },
  { cx: 74, cy: 135, r: -10, rx: 15.5, ry: 5.8 },
  { cx: 74, cy: 109, r: 4, rx: 15, ry: 5.6 },
  { cx: 81, cy: 84, r: 19, rx: 14.5, ry: 5.4 },
  { cx: 93, cy: 61, r: 35, rx: 13.5, ry: 5 },
  { cx: 112, cy: 43, r: 52, rx: 12, ry: 4.6 },
];

const INNER_LEFT_LEAVES = [
  { cx: 123, cy: 192, r: -88, rx: 11.5, ry: 4.5 },
  { cx: 108, cy: 170, r: -78, rx: 12.5, ry: 4.6 },
  { cx: 97, cy: 147, r: -66, rx: 12.8, ry: 4.8 },
  { cx: 92, cy: 123, r: -54, rx: 12.8, ry: 4.8 },
  { cx: 93, cy: 99, r: -40, rx: 12.2, ry: 4.5 },
  { cx: 101, cy: 76, r: -24, rx: 11.2, ry: 4.2 },
  { cx: 114, cy: 56, r: -6, rx: 10, ry: 3.9 },
];

export default function AcademicLaurel() {
  return (
    <div className="academic-laurel-wrap" aria-hidden="true">
      <svg
        className="academic-laurel-svg"
        viewBox="0 0 360 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="laurelGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9DCC1" />
            <stop offset="48%" stopColor="#C6A96B" />
            <stop offset="100%" stopColor="#D8C39A" />
          </linearGradient>
          <radialGradient id="laurelHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D8C39A" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#E9DCC1" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft luminous academic halo */}
        <circle cx="180" cy="122" r="108" fill="url(#laurelHalo)" />
        <circle
          cx="180"
          cy="122"
          r="98"
          stroke="url(#laurelGoldGrad)"
          strokeWidth="0.7"
          strokeDasharray="2 5"
          opacity="0.5"
        />

        {/* Left Laurel Branch */}
        <g opacity="0.88">
          <path
            d="M168 220 C112 206, 76 168, 76 122 C76 80, 99 48, 128 32"
            stroke="url(#laurelGoldGrad)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {LEFT_LEAVES.map((leaf, idx) => (
            <ellipse
              key={`ll-${idx}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
              fill="url(#laurelGoldGrad)"
              fillOpacity="0.32"
              stroke="url(#laurelGoldGrad)"
              strokeWidth="0.9"
            />
          ))}
          {INNER_LEFT_LEAVES.map((leaf, idx) => (
            <ellipse
              key={`il-${idx}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
              fill="url(#laurelGoldGrad)"
              fillOpacity="0.22"
              stroke="url(#laurelGoldGrad)"
              strokeWidth="0.85"
            />
          ))}
        </g>

        {/* Right Laurel Branch (Mirrored) */}
        <g transform="translate(360, 0) scale(-1, 1)" opacity="0.88">
          <path
            d="M168 220 C112 206, 76 168, 76 122 C76 80, 99 48, 128 32"
            stroke="url(#laurelGoldGrad)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {LEFT_LEAVES.map((leaf, idx) => (
            <ellipse
              key={`rl-${idx}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
              fill="url(#laurelGoldGrad)"
              fillOpacity="0.32"
              stroke="url(#laurelGoldGrad)"
              strokeWidth="0.9"
            />
          ))}
          {INNER_LEFT_LEAVES.map((leaf, idx) => (
            <ellipse
              key={`ir-${idx}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
              fill="url(#laurelGoldGrad)"
              fillOpacity="0.22"
              stroke="url(#laurelGoldGrad)"
              strokeWidth="0.85"
            />
          ))}
        </g>

        {/* Delicate Center Tie at Base */}
        <path
          d="M168 220 L180 214 L192 220 M174 225 L180 220 L186 225"
          stroke="url(#laurelGoldGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}
