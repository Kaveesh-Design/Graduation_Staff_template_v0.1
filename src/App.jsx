import React, { useState, useCallback, useEffect } from 'react';
import StaffFrontPage from './components/StaffFrontPage.jsx';
import StaffInvitationPage from './components/StaffInvitationPage.jsx';
import staffInvitationData from './data/staffInvitationData.js';

export default function App() {
  const [view, setView] = useState('front'); // 'front' | 'inside'
  const [isLeavingFront, setIsLeavingFront] = useState(false);

  const handleOpenInvitation = useCallback(() => {
    setIsLeavingFront(true);
    setTimeout(() => {
      setView('inside');
      setIsLeavingFront(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 620);
  }, []);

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
        />
      ) : (
        <StaffInvitationPage
          data={staffInvitationData}
          onBackToFront={handleBackToFront}
        />
      )}
    </div>
  );
}
