import React from 'react';

interface SampleRibbonProps {
  label: string;
}

/**
 * Diagonal demo ribbon for showcasing the invitation to clients before payment.
 * Controlled via config.flags.sampleRibbon.
 */
export const SampleRibbon: React.FC<SampleRibbonProps> = ({ label }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-28 w-28 overflow-hidden"
    >
      <div
        className="absolute -left-10 top-5 w-36 -rotate-45 border-y py-1 text-center text-xs font-bold tracking-[0.18em] uppercase shadow-md"
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#2B1418',
          borderColor: 'rgba(255,248,224,0.85)',
        }}
      >
        {label}
      </div>
    </div>
  );
};
