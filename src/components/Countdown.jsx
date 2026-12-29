import React, { useState, useEffect } from 'react';

function calculateTimeLeft(targetDate) {
  const target = new Date(targetDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    completed: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function Countdown({ graduationDate }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(graduationDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(graduationDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [graduationDate]);

  return (
    <section className="inv-section" aria-labelledby="countdown-heading">
      <div className="inv-section-header">
        <p className="inv-section-eyebrow">Counting Down To</p>
        <h3 id="countdown-heading" className="inv-section-title">
          The Convocation Ceremony
        </h3>
      </div>

      <div className="countdown-box">
        {timeLeft.completed ? (
          <div className="countdown-complete" role="status">
            <p className="countdown-complete__title">
              The University Convocation Ceremony Has Concluded
            </p>
            <p className="countdown-complete__text">
              Thank you to all academic and university staff who honoured this occasion with their presence.
            </p>
          </div>
        ) : (
          <div
            className="countdown-grid"
            role="timer"
            aria-live="off"
            aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`}
          >
            <div className="countdown-unit">
              <span className="countdown-unit__value">{pad(timeLeft.days)}</span>
              <span className="countdown-unit__label">Days</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-unit__value">{pad(timeLeft.hours)}</span>
              <span className="countdown-unit__label">Hours</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-unit__value">{pad(timeLeft.minutes)}</span>
              <span className="countdown-unit__label">Minutes</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-unit__value">{pad(timeLeft.seconds)}</span>
              <span className="countdown-unit__label">Seconds</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
