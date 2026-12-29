import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  muted: boolean;
  onToggle: () => void;
  muteLabel: string;
  playLabel: string;
}

/**
 * Floating accessible music mute/unmute toggle (>= 48px touch target).
 */
export const MusicToggle: React.FC<MusicToggleProps> = ({
  muted,
  onToggle,
  muteLabel,
  playLabel,
}) => {
  return (
    <button
      type="button"
      id="btn-music-toggle"
      onClick={onToggle}
      aria-label={muted ? playLabel : muteLabel}
      title={muted ? playLabel : muteLabel}
      className="fixed right-4 bottom-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border shadow-lg transition-transform active:scale-95 cursor-pointer"
      style={{
        backgroundColor: 'var(--color-primary)',
        borderColor: 'var(--color-accent)',
        color: 'var(--color-accent-light)',
      }}
    >
      {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
    </button>
  );
};
