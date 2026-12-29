import React from 'react';
import { Clock, DoorOpen, Building2, MapPin, CalendarClock } from 'lucide-react';

export default function ConvocationDetails({
  reportingTime,
  ceremonyTime,
  staffEntrance,
  hallName,
  venue,
}) {
  const details = [
    {
      num: '01',
      label: 'Reporting Time',
      value: reportingTime,
      Icon: Clock,
    },
    {
      num: '02',
      label: 'Ceremony Starting Time',
      value: ceremonyTime,
      Icon: CalendarClock,
    },
    {
      num: '03',
      label: 'Staff Entrance',
      value: staffEntrance,
      Icon: DoorOpen,
    },
    {
      num: '04',
      label: 'Hall Name',
      value: hallName,
      Icon: Building2,
    },
    {
      num: '05',
      label: 'Venue / University Location',
      value: venue,
      Icon: MapPin,
      wide: true,
    },
  ];

  return (
    <section aria-labelledby="convocation-details-heading">
      <div className="glass-card" style={{ paddingBottom: '1.3rem', marginBottom: '1rem' }}>
        <div className="inv-section-header" style={{ marginBottom: 0 }}>
          <p className="inv-section-eyebrow">Event Information</p>
          <h3 id="convocation-details-heading" className="inv-section-title">
            Convocation Details
          </h3>
        </div>
      </div>

      <div className="details-grid">
        {details.map(({ num, label, value, Icon, wide }) => (
          <article
            key={num}
            className={`detail-card${wide ? ' detail-card--wide' : ''}`}
          >
            <div className="detail-card__icon-wrap" aria-hidden="true">
              <Icon size={20} strokeWidth={1.5} />
            </div>
            <div className="detail-card__meta">
              <span className="detail-card__num">{num}</span>
              <span className="detail-card__label">{label}</span>
              <p className="detail-card__value">{value}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
