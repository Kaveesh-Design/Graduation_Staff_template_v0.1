import React, { useState, useCallback } from 'react';
import { Share2, Copy, Check, Mail, MessageCircle, Send } from 'lucide-react';

export default function ShareInvitation({ share }) {
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const getShareUrl = () =>
    typeof window !== 'undefined' ? window.location.href : '';

  const showToast = useCallback((msg) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage('');
      setCopied(false);
    }, 3200);
  }, []);

  const handleCopy = async () => {
    const url = getShareUrl();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('input');
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      showToast('Invitation link copied to clipboard.');
    } catch {
      showToast('Unable to copy automatically. Please copy the browser URL.');
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    const title = share?.title || 'University Convocation Ceremony — Staff Invitation';
    const text = share?.text || 'You are cordially invited to the University Convocation Ceremony.';

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        showToast('Invitation shared successfully.');
      } catch (err) {
        if (err?.name !== 'AbortError') {
          handleCopy();
        }
      }
    } else {
      handleCopy();
    }
  };

  const currentUrl = encodeURIComponent(getShareUrl());
  const shareText = encodeURIComponent(
    `${share?.text || 'University Convocation Ceremony — Official Staff Invitation'} `
  );
  const emailSubject = encodeURIComponent(
    share?.title || 'University Convocation Ceremony — Official Staff Invitation'
  );

  return (
    <div className="share-panel">
      <div className="actions-row" style={{ marginTop: '0.25rem' }}>
        <button
          type="button"
          className="btn-royal-secondary"
          onClick={handleNativeShare}
        >
          <Share2 size={15} strokeWidth={1.6} color="#9e8145" aria-hidden="true" />
          <span>Share Invitation</span>
        </button>

        <button
          type="button"
          className="share-chip"
          onClick={handleCopy}
          aria-label="Copy invitation link"
        >
          {copied ? <Check size={14} color="#9e8145" /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy Link'}</span>
        </button>
      </div>

      <div className="share-quick-links" aria-label="Share via platform">
        <a
          className="share-chip"
          href={`https://wa.me/?text=${shareText}${currentUrl}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          className="share-chip"
          href={`https://t.me/share/url?url=${currentUrl}&text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>Telegram</span>
        </a>

        <a
          className="share-chip"
          href={`mailto:?subject=${emailSubject}&body=${shareText}${currentUrl}`}
        >
          <Mail size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>Email</span>
        </a>
      </div>

      <p className="share-toast" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
