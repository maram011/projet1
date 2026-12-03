import React from 'react';
import { PackItemState, RaidDuration } from '../types/mission';

interface ChecklistViewProps {
  raidDuration: RaidDuration;
  onChangeDuration: (duration: RaidDuration) => void;
  packItems: PackItemState[];
  onTogglePresence: (id: PackItemState['id']) => void;
  onToggleCondition: (id: PackItemState['id']) => void;
  departureValidated: boolean;
  onValidateDeparture: () => void;
  onResetValidation: () => void;
}

export const ChecklistView: React.FC<ChecklistViewProps> = ({
  raidDuration,
  onChangeDuration,
  packItems,
  onTogglePresence,
  onToggleCondition,
  departureValidated,
  onValidateDeparture,
  onResetValidation,
}) => {
  const minVhfReq = raidDuration === '4d' ? 85 : 50;

  // Determine anomaly messages dynamically
  const anomalies: string[] = [];
  packItems.forEach((item) => {
    if (!item.presenceOk) {
      anomalies.push(`${item.title} : présence non confirmée.`);
    }
    if (!item.conditionOk) {
      if (item.id === 'vhf') {
        anomalies.push(
          `Radio VHF : batterie à ${item.vhfBattery ?? 34}% (minimum ${minVhfReq}% requis pour ${
            raidDuration === '4d' ? '4 jours' : '4 heures'
          }).`
        );
      } else {
        anomalies.push(`${item.title} : état matériel défaillant.`);
      }
    }
  });

  const anomalyCount = anomalies.length;
  const isBlocked = anomalyCount > 0;

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3">
        <h1 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface">
          Préparation de Sortie
        </h1>

        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:items-stretch">
          {/* Durée & Difficulté */}
          <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col justify-between gap-3">
            <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Paramètres du raid
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                id="dur-4h"
                type="button"
                onClick={() => onChangeDuration('4h')}
                aria-pressed={raidDuration === '4h'}
                className={`min-h-[56px] rounded-DEFAULT border font-label text-label-lg whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  raidDuration === '4h'
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline'
                }`}
              >
                Sortie 4h
              </button>
              <button
                id="dur-4d"
                type="button"
                onClick={() => onChangeDuration('4d')}
                aria-pressed={raidDuration === '4d'}
                className={`min-h-[56px] rounded-DEFAULT border font-label text-label-lg whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  raidDuration === '4d'
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline'
                }`}
              >
                Raid 4 jours
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Difficulté :
              </span>
              <span
                className={`shrink-0 whitespace-nowrap font-label text-label-sm px-2.5 py-1 rounded-full ${
                  raidDuration === '4d'
                    ? 'bg-status-vigilance text-on-status-vigilance'
                    : 'bg-status-go text-on-status-go'
                }`}
              >
                {raidDuration === '4d' ? 'EXTRÊME · +68°C' : 'MODÉRÉE · +48°C'}
              </span>
            </div>
          </div>

          {/* Blocage / Avertissement Critique ou Confirmation */}
          {isBlocked ? (
            <section
              id="pack-blocker"
              role="status"
              className="rounded-lg bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error p-4 flex items-start gap-3"
            >
              <span className="material-symbols-outlined text-2xl shrink-0" aria-hidden="true">
                block
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md">
                  Sortie bloquée — {anomalyCount}{' '}
                  {anomalyCount > 1 ? 'anomalies critiques' : 'anomalie critique'}
                </h2>
                <p id="blocker-detail" className="font-body text-body-md">
                  {anomalies.join(' ')}
                </p>
              </div>
            </section>
          ) : (
            <section
              id="pack-blocker"
              role="status"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-status-go p-4 flex items-start gap-3"
            >
              <span
                className="material-symbols-outlined text-2xl shrink-0 text-status-go dark:text-emerald-400"
                aria-hidden="true"
              >
                verified
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Paquetage conforme — Aucune anomalie
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Double vérification complète pour{' '}
                  {raidDuration === '4d' ? 'le raid 4 jours' : 'la sortie 4h'}. Départ prêt à être
                  validé.
                </p>
              </div>
            </section>
          )}
        </div>
      </section>

      {/* Double Vérification Paquetage */}
      <section aria-labelledby="pack-list-title" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="pack-list-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Double Vérification
          </h2>
          <span className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PRÉSENCE + ÉTAT
          </span>
        </div>

        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
          {packItems.map((item) => {
            const hasConditionErr = !item.conditionOk;
            const hasPresenceWarn = !item.presenceOk;

            let cardBorder =
              'border border-light-outline-variant dark:border-dark-outline-variant';
            let statusIcon = 'verified';
            let statusIconColor = 'text-light-on-surface dark:text-dark-on-surface';
            let subtitleColor =
              'text-light-on-surface-variant dark:text-dark-on-surface-variant';

            if (hasConditionErr) {
              cardBorder = 'border-2 border-light-error dark:border-dark-error';
              statusIcon = 'error';
              statusIconColor = 'text-light-error dark:text-dark-error';
              subtitleColor = 'text-light-error dark:text-dark-error';
            } else if (hasPresenceWarn) {
              cardBorder = 'border-2 border-status-vigilance';
              statusIcon = 'warning';
              statusIconColor = 'text-light-primary dark:text-dark-primary';
              subtitleColor = 'text-light-primary dark:text-dark-primary';
            }

            const title =
              item.id === 'water'
                ? raidDuration === '4d'
                  ? "Réserve d'eau (18 L)"
                  : "Réserve d'eau (3 L)"
                : item.title;

            let subtitle = raidDuration === '4d' ? item.subtitle4d : item.subtitle4h;
            if (item.id === 'vhf' && item.conditionOk) {
              subtitle = 'BAT 96% · MODULE SECOURS OK';
            } else if (item.id === 'argos' && item.presenceOk) {
              subtitle = 'Présence confirmée · BAT 100%';
            }

            return (
              <article
                key={item.id}
                className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low ${cardBorder} p-4 flex flex-col justify-between gap-3`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {title}
                    </h3>
                    <p className={`font-mono text-mono-data tabular-nums ${subtitleColor}`}>
                      {subtitle}
                    </p>
                  </div>
                  <span
                    className={`material-symbols-outlined text-2xl shrink-0 ${statusIconColor}`}
                    aria-hidden="true"
                  >
                    {statusIcon}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onTogglePresence(item.id)}
                    aria-pressed={item.presenceOk}
                    className={`min-h-[56px] px-3 rounded-DEFAULT font-label text-label-sm flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                      item.presenceOk
                        ? 'bg-status-go text-on-status-go'
                        : 'bg-status-vigilance text-on-status-vigilance'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      inventory_2
                    </span>
                    <span>{item.presenceOk ? item.presenceLabelOk : item.presenceLabelWarn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCondition(item.id)}
                    aria-pressed={item.conditionOk}
                    className={`min-h-[56px] px-3 rounded-DEFAULT font-label text-label-sm flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                      item.conditionOk
                        ? 'bg-status-go text-on-status-go'
                        : 'bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      {item.conditionOk ? item.conditionIconOk : item.conditionIconFail}
                    </span>
                    <span>{item.conditionOk ? item.conditionLabelOk : item.conditionLabelFail}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Primary Action */}
        {departureValidated && !isBlocked ? (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 min-h-[56px] px-4 rounded-DEFAULT bg-status-go text-on-status-go font-label text-label-lg flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                task_alt
              </span>
              <span>Départ validé · Journalisé QG</span>
            </div>
            <button
              type="button"
              onClick={onResetValidation}
              className="min-h-[56px] px-4 rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
            >
              Réinitialiser
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={isBlocked}
            onClick={onValidateDeparture}
            className={`min-h-[56px] w-full rounded-DEFAULT font-label text-label-lg flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
              isBlocked
                ? 'bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant cursor-not-allowed'
                : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90'
            }`}
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {isBlocked ? 'lock' : 'check_circle'}
            </span>
            <span>{isBlocked ? 'Valider le départ (bloqué)' : 'Valider le départ'}</span>
          </button>
        )}
      </section>
    </div>
  );
};
