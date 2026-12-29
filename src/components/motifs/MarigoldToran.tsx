import React from 'react';

interface MarigoldToranProps {
  className?: string;
}

/**
 * Traditional Gujarati/Rajasthani marigold toran (genda phool) with mango leaves
 * and brass hanging beads along the top edge of the wedding card.
 */
export const MarigoldToran: React.FC<MarigoldToranProps> = ({ className = '' }) => {
  const swags = [0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 600 84"
      preserveAspectRatio="xMidYMin slice"
      className={`w-full select-none pointer-events-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Top golden cord */}
      <path d="M0 6 H600" stroke="var(--color-accent)" strokeWidth="2.5" />

      {/* Hanging mango leaves alternating behind garlands */}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = 20 + i * 40;
        return (
          <path
            key={`leaf-${i}`}
            d={`M${x} 6 C${x - 10} 20, ${x - 8} 36, ${x} 46 C${x + 8} 36, ${x + 10} 20, ${x} 6Z`}
            fill="#4B6E3D"
            fillOpacity="0.88"
            stroke="#2E4A24"
            strokeWidth="0.7"
          />
        );
      })}

      {/* Marigold garland swags */}
      {swags.map((i) => {
        const x0 = i * 120;
        const xMid = x0 + 60;
        const xEnd = x0 + 120;
        const flowers = [
          { t: 0.14, c: '#F2A007' },
          { t: 0.32, c: '#E67E00' },
          { t: 0.5, c: '#F7B731' },
          { t: 0.68, c: '#E67E00' },
          { t: 0.86, c: '#F2A007' },
        ];
        return (
          <g key={`swag-${i}`}>
            <path
              d={`M${x0} 8 Q${xMid} 62 ${xEnd} 8`}
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              fill="none"
            />
            {flowers.map((f, j) => {
              const t = f.t;
              const cx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xMid + t * t * xEnd;
              const cy = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 62 + t * t * 8;
              return (
                <g key={`fl-${i}-${j}`}>
                  <circle cx={cx} cy={cy} r="9" fill={f.c} />
                  <circle cx={cx} cy={cy} r="6.2" fill="#FFB82E" fillOpacity="0.75" />
                  <circle cx={cx} cy={cy} r="3.2" fill="#C95A00" fillOpacity="0.6" />
                </g>
              );
            })}
            {/* Vertical latkan tassel at swag junction */}
            <line x1={x0} y1="8" x2={x0} y2="60" stroke="var(--color-accent)" strokeWidth="1.4" />
            <circle cx={x0} cy="34" r="6.5" fill="#F2A007" />
            <circle cx={x0} cy="48" r="5" fill="#B62B3D" />
            <circle cx={x0} cy="62" r="3.5" fill="var(--color-accent)" />
          </g>
        );
      })}
      {/* Rightmost tassel */}
      <g>
        <line x1="600" y1="8" x2="600" y2="60" stroke="var(--color-accent)" strokeWidth="1.4" />
        <circle cx="600" cy="34" r="6.5" fill="#F2A007" />
        <circle cx="600" cy="48" r="5" fill="#B62B3D" />
        <circle cx="600" cy="62" r="3.5" fill="var(--color-accent)" />
      </g>
    </svg>
  );
};
