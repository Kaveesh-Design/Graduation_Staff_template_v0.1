import React from 'react';
import { ArrowLeft } from 'lucide-react';
import UniversityLogo from './UniversityLogo.jsx';
import StaffInvitationMessage from './StaffInvitationMessage.jsx';
import ConvocationDetails from './ConvocationDetails.jsx';
import StaffDressCode from './StaffDressCode.jsx';
import SpecialInstructions from './SpecialInstructions.jsx';
import Countdown from './Countdown.jsx';
import EventProgramme from './EventProgramme.jsx';
import MusicToggleButton from './BackgroundMusic.jsx';

function CornerOrnament({ className }) {
  return (
    <svg
      className={`corner-ornament ${className}`}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 34V6C2 3.79 3.79 2 6 2H34" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 22V10C7 8.34 8.34 7 10 7H22" stroke="currentColor" strokeWidth="0.8" opacity="0.65" />
      <circle cx="7" cy="7" r="2" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function GoldDivider({ wide = false }) {
  return (
    <div className={`gold-divider${wide ? ' gold-divider--wide' : ''}`} aria-hidden="true">
      <span className="gold-divider__line" />
      <span className="gold-divider__dot" />
      <span className="gold-divider__diamond" />
      <span className="gold-divider__dot" />
      <span className="gold-divider__line" />
    </div>
  );
}

export default function StaffInvitationPage({
  data,
  onBackToFront,
  isMusicPlaying,
  onToggleMusic,
}) {
  return (
    <div className="invitation-page">
      {/* Continuous Generated Royal Ivory Background */}
      {data.assets?.insideBackground && (
        <div
          className="invitation-page__bg"
          style={{ backgroundImage: `url(${data.assets.insideBackground})` }}
          aria-hidden="true"
        />
      )}
      <div className="invitation-page__bg-veil" aria-hidden="true" />
      <div className="invitation-page__outer-frame" aria-hidden="true" />

      {/* Top Navigation Utility Bar */}
      <nav className="invitation-topbar" aria-label="Invitation utility bar">
        <span className="invitation-topbar__badge">Royal Ivory · Academic Edition</span>
        <MusicToggleButton isPlaying={isMusicPlaying} onToggle={onToggleMusic} />
      </nav>

      {/* Modular Translucent Cards — each section blends cleanly with the background */}
      <main className="invitation-stack">
        {/* 1. University Logo & Header Card */}
        <header className="glass-card glass-card--hero uni-header">
          <div className="glass-card__inner-frame" aria-hidden="true" />
          <CornerOrnament className="corner-ornament--tl" />
          <CornerOrnament className="corner-ornament--tr" />
          <CornerOrnament className="corner-ornament--bl" />
          <CornerOrnament className="corner-ornament--br" />

          <UniversityLogo
            logoUrl={data.universityLogo}
            universityName={data.universityName}
          />
          <h1 className="uni-header__name">{data.universityName}</h1>
          <span className="uni-header__doc-label">{data.documentLabel}</span>
          <GoldDivider wide />
        </header>

        {/* 2. Common Staff Invitation Message Card */}
        <StaffInvitationMessage
          title={data.invitationTitle}
          subtitle={data.invitationSubtitle}
          paragraphs={data.invitationMessage}
          displayDate={data.displayDate}
        />

        {/* 3. Convocation Information — Individual Translucent Cards */}
        <ConvocationDetails
          reportingTime={data.reportingTime}
          ceremonyTime={data.ceremonyTime}
          staffEntrance={data.staffEntrance}
          hallName={data.hallName}
          venue={data.venue}
        />

        {/* 4. Event Countdown Card */}
        <Countdown graduationDate={data.graduationDate} />

        {/* 5. Academic Dress Code Card */}
        <StaffDressCode dressCode={data.dressCode} />

        {/* 6. Special Staff Instructions Card */}
        <SpecialInstructions instructions={data.specialInstructions} />

        {/* 7. Expandable Order of Proceedings Card */}
        <EventProgramme programme={data.eventProgramme} />

        {/* 8. Closing Appreciation Card */}
        <section className="glass-card closing-section" aria-label="Closing appreciation message">
          <div className="glass-card__inner-frame" aria-hidden="true" />
          <CornerOrnament className="corner-ornament--tl" />
          <CornerOrnament className="corner-ornament--tr" />
          <CornerOrnament className="corner-ornament--bl" />
          <CornerOrnament className="corner-ornament--br" />

          <p className="closing-section__headline">
            {data.closingMessage.headline}
          </p>
          <p className="closing-section__supporting">
            {data.closingMessage.supportingText}
          </p>
          <p className="closing-section__salutation">
            {data.closingMessage.salutation}
          </p>
          <p className="closing-section__committee">
            {data.closingMessage.committee}
          </p>
          <GoldDivider wide />
        </section>
      </main>

      {/* Back to Cover / Opening Button */}
      <div className="invitation-bottom-action">
        <button
          type="button"
          className="back-to-cover-btn"
          onClick={onBackToFront}
        >
          <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>Back to Cover</span>
        </button>
      </div>

      {/* K&D Moments Brand Footer */}
      <footer className="studio-footer">
        <p className="studio-footer__brand">{data.brand.name}</p>
        <p className="studio-footer__tagline">{data.brand.tagline}</p>
      </footer>
    </div>
  );
}
