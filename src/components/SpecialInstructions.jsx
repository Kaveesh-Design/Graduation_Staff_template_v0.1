import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function SpecialInstructions({ instructions }) {
  if (!instructions || instructions.length === 0) return null;

  return (
    <section className="inv-section" aria-labelledby="instructions-heading">
      <div className="inv-section-header">
        <p className="inv-section-eyebrow">Event Guidance</p>
        <h3 id="instructions-heading" className="inv-section-title">
          Important Staff Instructions
        </h3>
      </div>

      <ul className="instructions-list">
        {instructions.map((text, idx) => (
          <li key={idx} className="instruction-item">
            <CheckCircle2
              size={18}
              strokeWidth={1.6}
              className="instruction-item__icon"
              aria-hidden="true"
            />
            <span className="instruction-item__text">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
