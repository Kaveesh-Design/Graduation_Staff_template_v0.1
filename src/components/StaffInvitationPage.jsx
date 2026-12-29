import React from 'react';
import { ArrowLeft } from 'lucide-react';
import UniversityLogo from './UniversityLogo.jsx';
import StaffInvitationMessage from './StaffInvitationMessage.jsx';
import ConvocationDetails from './ConvocationDetails.jsx';
import StaffDressCode from './StaffDressCode.jsx';
import SpecialInstructions from './SpecialInstructions.jsx';
import Countdown from './Countdown.jsx';
import EventProgramme from './EventProgramme.jsx';
import VenueNavigation from './VenueNavigation.jsx';
import ShareInvitation from './ShareInvitation.jsx';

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

export default function StaffInvitationPage({ data, onBackToFront }) {
  return (
    <div className="invitation-page">
      {/* Subtle Generated Royal Ivory Background */}
      {data.assets?.insideBackground && (
        <div
          className="invitation-page__bg"
          style={{ backgroundImage: `url(${data.assets.insideBackground})` }}
          aria-hidden="true"
        />
      )}
      <div className="invitation-page__bg-veil" aria-hidden="true" />

      {/* Top Navigation Utility Bar */}
      <nav className="invitation-topbar" aria-label="Invitation navigation">
        <button
          type="button"
          className="invitation-topbar__back"
          onClick={onBackToFront}
        >
          <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
          <span>Cover</span>
        </button>
        <span className="invitation-topbar__badge">Royal Ivory · Academic Edition</span>
      </nav>

      {/* Main Formal Printed Invitation Card */}
      <main className="invitation-card">
        <div className="invitation-card__inner-frame" aria-hidden="true" />
        <CornerOrnament className="corner-ornament--tl" />
        <CornerOrnament className="corner-ornament--tr" />
        <CornerOrnament className="corner-ornament--bl" />
        <CornerOrnament className="corner-ornament--br" />

        {/* University Logo & Header */}
        <header className="uni-header">
          <UniversityLogo
            logoUrl={data.universityLogo}
            universityName={data.universityName}
          />
          <h1 className="uni-header__name">{data.universityName}</h1>
          <span className="uni-header__doc-label">{data.documentLabel}</span>
          <GoldDivider wide />
        </header>

        {/* Common Staff Invitation Message */}
        <StaffInvitationMessage
          title={data.invitationTitle}
          subtitle={data.invitationSubtitle}
          paragraphs={data.invitationMessage}
          displayDate={data.displayDate}
        />

        {/* Convocation Information Section */}
        <ConvocationDetails
          reportingTime={data.reportingTime}
          ceremonyTime={data.ceremonyTime}
          staffEntrance={data.staffEntrance}
          hallName={data.hallName}
          venue={data.venue}
        />

        {/* Event Countdown */}
        <Countdown graduationDate={data.graduationDate} />

        {/* Academic Dress Code */}
        <StaffDressCode dressCode={data.dressCode} />

        {/* Special Staff Instructions */}
        <SpecialInstructions instructions={data.specialInstructions} />

        {/* Expandable Order of Proceedings */}
        <EventProgramme programme={data.eventProgramme} />

        {/* Venue Navigation & Share Invitation */}
        <section className="inv-section" aria-label="Venue location and sharing options">
          <div className="inv-section-header">
            <p className="inv-section-eyebrow">Directions &amp; Sharing</p>
            <h3 className="inv-section-title">Location &amp; Share</h3>
          </div>

          <div className="actions-row" style={{ marginBottom: '1.35rem' }}>
            <VenueNavigation mapUrl={data.mapUrl} />
          </div>

          <ShareInvitation share={data.share} />
        </section>

        {/* Closing Section */}
        <section className="inv-section" aria-label="Closing appreciation message">
          <div className="closing-section">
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
          </div>
        </section>
      </main>

      {/* K&D Moments Brand Footer */}
      <footer className="studio-footer">
        <p className="studio-footer__brand">{data.brand.name}</p>
        <p className="studio-footer__tagline">{data.brand.tagline}</p>
      </footer>
    </div>
  );
}
