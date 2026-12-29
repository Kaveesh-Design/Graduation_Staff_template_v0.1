import React, { useState } from 'react';
import { ChevronDown, ScrollText } from 'lucide-react';

export default function EventProgramme({ programme }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!programme || programme.length === 0) return null;

  return (
    <section className="inv-section" aria-labelledby="programme-heading">
      <div className="inv-section-header">
        <p className="inv-section-eyebrow">Official Schedule</p>
        <h3 id="programme-heading" className="inv-section-title">
          Order of Proceedings
        </h3>
      </div>

      <button
        type="button"
        className="programme-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="programme-panel"
      >
        <span className="programme-toggle__left">
          <ScrollText size={18} strokeWidth={1.6} color="#9e8145" aria-hidden="true" />
          <span className="programme-toggle__title">
            {isOpen ? 'Hide Order of Proceedings' : 'View Order of Proceedings'}
          </span>
        </span>
        <ChevronDown
          size={18}
          strokeWidth={1.6}
          className={`programme-toggle__chevron${isOpen ? ' is-open' : ''}`}
          aria-hidden="true"
        />
      </button>

      <div
        id="programme-panel"
        className={`programme-panel${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
      >
        <div className="programme-timeline">
          {programme.map((item, idx) => (
            <div key={idx} className="programme-row">
              <div className="programme-row__time">{item.time}</div>
              <div className="programme-row__content">
                <h4 className="programme-row__title">{item.title}</h4>
                <p className="programme-row__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
