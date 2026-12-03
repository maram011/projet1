import React from 'react';

interface TopMissionBarProps {
  queuedCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSimulator: () => void;
  onOpenQueue: () => void;
}

export const TopMissionBar: React.FC<TopMissionBarProps> = ({
  queuedCount,
  isDark,
  onToggleTheme,
  onOpenSimulator,
  onOpenQueue,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-low/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="material-symbols-outlined text-light-primary dark:text-dark-primary text-2xl shrink-0"
          aria-hidden="true"
        >
          explore
        </span>
        <div className="min-w-0">
          <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
            NAMIB-ASSIST
          </p>
          <p className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
            J+47/121 · S. LÉVIN
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenQueue}
          aria-label={`File d'attente Star Command : ${queuedCount} paquets en attente`}
          className="min-h-[44px] px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:border-light-outline dark:hover:border-dark-outline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              queuedCount > 0 ? 'bg-status-vigilance' : 'bg-status-go'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-label-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">
            {queuedCount} QG
          </span>
        </button>

        <button
          id="btn-sim-open"
          type="button"
          onClick={onOpenSimulator}
          aria-label="Ouvrir le simulateur de scénarios"
          title="Simulateur de scénarios"
          className="min-h-[44px] min-w-[44px] px-2.5 rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline inline-flex items-center justify-center gap-1 text-light-primary dark:text-dark-primary hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            science
          </span>
        </button>

        <button
          id="btn-theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label="Basculer Plein Soleil ou Nuit OLED"
          title={isDark ? 'Passer en mode Plein Soleil' : 'Passer en mode Nuit OLED'}
          className="min-h-[44px] min-w-[44px] rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            {isDark ? 'wb_sunny' : 'dark_mode'}
          </span>
        </button>
      </div>
    </header>
  );
};
