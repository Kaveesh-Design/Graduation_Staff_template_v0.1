import React, { Suspense, lazy } from 'react';
import { ArrowRight } from 'lucide-react';
import AcademicLaurel from './AcademicLaurel.jsx';
import GoldenParticles from './GoldenParticles.jsx';
import MusicToggleButton from './BackgroundMusic.jsx';

const GraduationCap = lazy(() => import('./GraduationCap.jsx'));

export default function StaffFrontPage({
  data,
  onOpenInvitation,
  isLeaving,
  isMusicPlaying,
  onToggleMusic,
}) {
  const { frontPage, assets, brand } = data;

  return (
    <section
      className={`front-page${isLeaving ? ' is-leaving' : ''}`}
      aria-label="University Convocation Ceremony Opening"
    >
      {/* Generated Royal Ivory Graduation Background Image */}
      {assets?.frontBackground && (
        <div
          className="front-page__bg-image"
          style={{ backgroundImage: `url(${assets.frontBackground})` }}
          aria-hidden="true"
        />
      )}
      <div className="front-page__bg-veil" aria-hidden="true" />

      {/* Champagne Ambient Lighting & Gold Sweep */}
      <div className="front-page__ambient" aria-hidden="true" />
      <div className="front-page__light-sweep" aria-hidden="true" />
      <GoldenParticles />

      {/* Fine Diplomatic Hairline Frame */}
      <div className="front-page__frame" aria-hidden="true" />

      {/* Top Bar: Studio Brand, Music Toggle & Skip Intro */}
      <header className="front-page__top-bar">
        <span className="front-page__brand">{brand.name}</span>
        <div className="front-page__top-actions">
          <MusicToggleButton isPlaying={isMusicPlaying} onToggle={onToggleMusic} />
          <button
            type="button"
            className="front-page__skip"
            onClick={onOpenInvitation}
            aria-label="Skip opening animation and open invitation"
          >
            {frontPage.skipText}
          </button>
        </div>
      </header>

      {/* Main Centered Stage */}
      <main className="front-page__content">
        {/* Scene 01 & 02: 3D Graduation Cap + Golden Academic Laurel */}
        <div className="front-page__visual-stage">
          <AcademicLaurel />
          <Suspense
            fallback={
              <div className="graduation-cap-wrap" aria-hidden="true">
                <div className="graduation-cap-shadow" />
              </div>
            }
          >
            <GraduationCap />
          </Suspense>
        </div>

        {/* Scene 03: Academic Excellence Text Reveal */}
        <p className="front-page__eyebrow">{frontPage.eyebrow}</p>
        <h1 className="front-page__heading">{frontPage.heading}</h1>
        <p className="front-page__supporting">{frontPage.supportingText}</p>

        {/* Scene 04: Convocation Title & Divider */}
        <div className="front-page__divider-wrap" aria-hidden="true">
          <div className="gold-divider gold-divider--wide">
            <span className="gold-divider__line" />
            <span className="gold-divider__dot" />
            <span className="gold-divider__diamond" />
            <span className="gold-divider__dot" />
            <span className="gold-divider__line" />
          </div>
        </div>
        <p className="front-page__ceremony">{frontPage.ceremonyLabel}</p>

        {/* Scene 05: Open Staff Invitation Button (always visible & clickable) */}
        <div className="front-page__cta-wrap">
          <button
            type="button"
            className="open-invitation-btn"
            onClick={onOpenInvitation}
          >
            <span>{frontPage.openButtonText}</span>
            <ArrowRight
              className="open-invitation-btn__arrow"
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </div>
      </main>

      {/* Studio Tagline (normal flex flow — never overlaps button) */}
      <footer className="front-page__tagline">{brand.tagline}</footer>
    </section>
  );
}
