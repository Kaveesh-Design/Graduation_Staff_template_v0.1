import React, { useState, useCallback, useEffect } from 'react';
import StaffFrontPage from './components/StaffFrontPage.jsx';
import StaffInvitationPage from './components/StaffInvitationPage.jsx';
import useCeremonialAudio from './hooks/useCeremonialAudio.js';
import staffInvitationData from './data/staffInvitationData.js';

export default function App() {
  const [view, setView] = useState('front'); // 'front' | 'inside'
  const [isLeavingFront, setIsLeavingFront] = useState(false);
  const { isPlaying, start: startMusic, toggle: toggleMusic } = useCeremonialAudio();

  const handleOpenInvitation = useCallback(() => {
    // Gracefully start matching ceremonial music on the user's open click
    if (!isPlaying) {
      startMusic();
    }
    setIsLeavingFront(true);
    setTimeout(() => {
      setView('inside');
      setIsLeavingFront(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 580);
  }, [isPlaying, startMusic]);

  const handleBackToFront = useCallback(() => {
    setView('front');
    setIsLeavingFront(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = `${staffInvitationData.documentLabel} | ${staffInvitationData.invitationSubtitle} — ${staffInvitationData.brand.name}`;
  }, []);

  return (
    <div className="app-shell">
      {view === 'front' ? (
        <StaffFrontPage
          data={staffInvitationData}
          onOpenInvitation={handleOpenInvitation}
          isLeaving={isLeavingFront}
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
        />
      ) : (
        <StaffInvitationPage
          data={staffInvitationData}
          onBackToFront={handleBackToFront}
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
        />
      )}
    </div>
  );
}
