import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicToggleButton({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      className={`music-toggle${isPlaying ? ' is-playing' : ''}`}
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute invitation music' : 'Play invitation music'}
      title={isPlaying ? 'Mute music' : 'Play ceremonial music'}
    >
      {isPlaying ? (
        <Volume2 size={15} strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <VolumeX size={15} strokeWidth={1.7} aria-hidden="true" />
      )}
      <span className="music-toggle__label">{isPlaying ? 'Music On' : 'Music Off'}</span>
      {isPlaying && (
        <span className="music-toggle__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
    </button>
  );
}
