import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

export default function UniversityLogo({ logoUrl, universityName }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="uni-logo-wrap">
      {!imgError && logoUrl ? (
        <img
          src={logoUrl}
          alt={`${universityName} official emblem`}
          className="uni-logo-img"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      ) : (
        <div className="uni-logo-placeholder" aria-label="University crest placeholder">
          <GraduationCap size={28} strokeWidth={1.35} aria-hidden="true" />
          <span className="uni-logo-placeholder__text">University</span>
        </div>
      )}
    </div>
  );
}
