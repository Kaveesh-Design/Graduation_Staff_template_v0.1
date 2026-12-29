import React from 'react';
import { CalendarDays } from 'lucide-react';

export default function StaffInvitationMessage({
  title,
  subtitle,
  paragraphs,
  displayDate,
}) {
  return (
    <section className="inv-section" aria-labelledby="invitation-heading">
      <div className="inv-message">
        <h2 id="invitation-heading" className="inv-message__title">
          {title}
        </h2>
        <p className="inv-message__subtitle">{subtitle}</p>

        <div className="inv-message__body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {displayDate && (
          <div className="inv-message__date-pill" aria-label={`Ceremony date: ${displayDate}`}>
            <CalendarDays size={15} strokeWidth={1.6} color="#9e8145" aria-hidden="true" />
            <span>{displayDate}</span>
          </div>
        )}
      </div>
    </section>
  );
}
