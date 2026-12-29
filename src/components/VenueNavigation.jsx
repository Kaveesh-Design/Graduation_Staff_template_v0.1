import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

export default function VenueNavigation({ mapUrl }) {
  if (!mapUrl) return null;

  return (
    <a
      href={mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-royal-primary"
      aria-label="Open venue location in Google Maps (opens in a new tab)"
    >
      <MapPin size={16} strokeWidth={1.6} color="#9e8145" aria-hidden="true" />
      <span>View Venue Location</span>
      <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
