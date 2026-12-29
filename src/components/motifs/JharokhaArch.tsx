import React from 'react';

interface JharokhaArchProps {
  children: React.ReactNode;
  className?: string;
  strokeColor?: string;
  innerBorder?: boolean;
}

/**
 * Hand-crafted Rajasthani/Gujarati scalloped jharokha arch frame.
 * Used to frame couple portraits and sacred wedding sections.
 */
export const JharokhaArch: React.FC<JharokhaArchProps> = ({
  children,
  className = '',
  strokeColor = 'var(--color-accent)',
  innerBorder = true,
}) => {
  return (
    <div className={`relative ${className}`}>
      {/* Outer scalloped arch SVG */}
      <svg
        viewBox="0 0 240 310"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 8
             C128 24, 144 34, 162 40
             C188 48, 212 66, 220 94
             C226 112, 228 130, 228 150
             V298
             H12
             V150
             C12 130, 14 112, 20 94
             C28 66, 52 48, 78 40
             C96 34, 112 24, 120 8Z"
          stroke={strokeColor}
          strokeWidth="2.5"
        />
        {innerBorder && (
          <path
            d="M120 18
               C127 32, 142 41, 158 46
               C182 54, 204 70, 211 96
               C216 113, 219 130, 219 150
               V290
               H21
               V150
               C21 130, 24 113, 29 96
               C36 70, 58 54, 82 46
               C98 41, 113 32, 120 18Z"
            stroke={strokeColor}
            strokeWidth="1"
            strokeOpacity="0.65"
            strokeDasharray="3 3"
          />
        )}
        {/* Top kalash dot finial */}
        <circle cx="120" cy="6" r="3.5" fill={strokeColor} />
        <circle cx="120" cy="18" r="2" fill={strokeColor} />
        {/* Bottom corner flourishes */}
        <path d="M12 282 L28 298 M228 282 L212 298" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.7" />
      </svg>

      {/* Clipped content inside the arch */}
      <div className="relative h-full w-full overflow-hidden p-[7.5%]">
        <div
          className="h-full w-full overflow-hidden"
          style={{
            borderTopLeftRadius: '999px',
            borderTopRightRadius: '999px',
            borderBottomLeftRadius: '10px',
            borderBottomRightRadius: '10px',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
