import React, { useEffect } from 'react';

export type ScenarioId = '1' | '2' | '3' | '4';

interface ScenarioDrawerProps {
  open: boolean;
  activeScenario: ScenarioId;
  onClose: () => void;
  onSelectScenario: (id: ScenarioId) => void;
}

export const ScenarioDrawer: React.FC<ScenarioDrawerProps> = ({
  open,
  activeScenario,
  onClose,
  onSelectScenario,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="sim-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sim-drawer-title"
      onClick={onClose}
      className="fixed inset-0 z-40 bg-dark-scrim/80 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-xl md:rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-t md:border border-light-outline dark:border-dark-outline p-5 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="sim-drawer-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Simulateur de Scénarios
          </h2>
          <button
            id="btn-sim-close"
            type="button"
            onClick={onClose}
            aria-label="Fermer le simulateur"
            className="min-h-[48px] min-w-[48px] rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectScenario('1')}
          className={`min-h-[56px] px-4 py-2 rounded-DEFAULT border text-left font-label text-label-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
            activeScenario === '1'
              ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-light-primary dark:border-dark-primary text-light-on-surface dark:text-dark-on-surface'
              : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline'
          }`}
        >
          1. Conditions nominales au camp
        </button>

        <button
          type="button"
          onClick={() => onSelectScenario('2')}
          className={`min-h-[56px] px-4 py-2 rounded-DEFAULT border text-left font-label text-label-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
            activeScenario === '2'
              ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-light-primary dark:border-dark-primary text-light-on-surface dark:text-dark-on-surface'
              : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline'
          }`}
        >
          2. Alerte intrusion serpent (CH2019)
        </button>

        <button
          type="button"
          onClick={() => onSelectScenario('3')}
          className={`min-h-[56px] px-4 py-2 rounded-DEFAULT border text-left font-label text-label-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
            activeScenario === '3'
              ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-light-primary dark:border-dark-primary text-light-on-surface dark:text-dark-on-surface'
              : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline'
          }`}
        >
          3. Risque coup de chaleur (Raid 4j)
        </button>

        <button
          type="button"
          onClick={() => onSelectScenario('4')}
          className="min-h-[56px] px-4 py-2 rounded-DEFAULT bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container border border-light-error dark:border-dark-error text-left font-label text-label-lg hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error dark:focus-visible:outline-dark-error"
        >
          4. Perte de vigilance + Appel QrX16
        </button>
      </div>
    </div>
  );
};
