import React from 'react';
import { Award, Briefcase, GraduationCap, Footprints, ShieldCheck } from 'lucide-react';

const ICON_MAP = {
  award: Award,
  briefcase: Briefcase,
  'graduation-cap': GraduationCap,
  footprints: Footprints,
};

export default function StaffDressCode({ dressCode }) {
  if (!dressCode) return null;

  return (
    <section className="inv-section" aria-labelledby="dress-code-heading">
      <div className="inv-section-header">
        <p className="inv-section-eyebrow">Ceremonial Protocol</p>
        <h3 id="dress-code-heading" className="inv-section-title">
          {dressCode.heading}
        </h3>
        {dressCode.supportingText && (
          <p className="inv-section-subtitle">{dressCode.supportingText}</p>
        )}
      </div>

      <div className="dress-grid">
        {dressCode.items.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
          return (
            <article key={item.id} className="dress-card">
              <div className="dress-card__icon" aria-hidden="true">
                <IconComponent size={18} strokeWidth={1.55} />
              </div>
              <div>
                <h4 className="dress-card__label">{item.label}</h4>
                <p className="dress-card__detail">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>

      {dressCode.note && <p className="dress-note">{dressCode.note}</p>}
    </section>
  );
}
