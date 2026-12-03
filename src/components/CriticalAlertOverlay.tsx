import React, { useEffect } from 'react';
import { CriticalAlertState } from '../types/mission';

interface CriticalAlertOverlayProps {
  alert: CriticalAlertState;
  onAcknowledge: () => void;
}

export const CriticalAlertOverlay: React.FC<CriticalAlertOverlayProps> = ({
  alert,
  onAcknowledge,
}) => {
  useEffect(() => {
    if (!alert.open) return;
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([300, 100, 300]);
      }
    } catch {
      // Ignore vibration errors on unsupported browsers
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onAcknowledge();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [alert.open, onAcknowledge]);

  if (!alert.open) return null;

  return (
    <div
      id="critical-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="alert-modal-title"
      aria-describedby="alert-modal-body"
      className="fixed inset-0 z-50 bg-light-error text-light-on-error p-6 flex flex-col justify-between max-w-md md:max-w-2xl mx-auto md:my-8 md:rounded-xl md:shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-mono-data uppercase tracking-wider">
          ALERTE CRITIQUE MULTIMODALE
        </span>
        <span className="material-symbols-outlined text-3xl" aria-hidden="true">
          notifications_active
        </span>
      </div>

      <div className="flex flex-col gap-4 my-auto py-6">
        <h2
          id="alert-modal-title"
          className="font-headline text-display-lg-mobile text-balance"
        >
          {alert.title}
        </h2>
        <p id="alert-modal-body" className="font-body text-title-md text-pretty">
          {alert.body}
        </p>
      </div>

      <button
        id="btn-ack-alert"
        type="button"
        onClick={onAcknowledge}
        className="min-h-[64px] w-full rounded-DEFAULT bg-light-surface text-light-on-surface font-label text-label-lg inline-flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
          done_all
        </span>
        <span>Acquitter l&apos;alerte</span>
      </button>
    </div>
  );
};
