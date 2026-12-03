import React from 'react';
import { ProtocolItem, VitalsState } from '../types/mission';

interface ProtocolsViewProps {
  vitals: VitalsState;
  protocols: ProtocolItem[];
  onValidateProtocol: (id: ProtocolItem['id']) => void;
}

export const ProtocolsView: React.FC<ProtocolsViewProps> = ({
  vitals,
  protocols,
  onValidateProtocol,
}) => {
  const cognitive = protocols.find((p) => p.id === 'cognitive')!;
  const solar = protocols.find((p) => p.id === 'solar')!;

  return (
    <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:items-start">
      <section className="flex flex-col gap-2 md:col-span-2">
        <h1 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface">
          Protocoles &amp; Maintenance
        </h1>
        <div
          className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low p-3 flex items-center justify-between gap-2 ${
            vitals.cognitiveFatigue === 'Élevée'
              ? 'border-2 border-status-vigilance'
              : 'border border-light-outline-variant dark:border-dark-outline-variant'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-light-primary dark:text-dark-primary text-xl"
              aria-hidden="true"
            >
              psychology_alt
            </span>
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Fatigue cognitive : {vitals.cognitiveFatigue}
            </span>
          </div>
          <span className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {vitals.cognitiveFatigue === 'Élevée' ? 'Priorité repos' : 'Rappels allégés'}
          </span>
        </div>
      </section>

      {/* Bilans Médicophysiologiques */}
      <section aria-labelledby="med-title" className="flex flex-col gap-3">
        <h2
          id="med-title"
          className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
        >
          Bilans Médicophysiologiques
        </h2>

        <article className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Bilan Hydratation &amp; Poids
              </h3>
              <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-go text-on-status-go font-mono text-label-sm tabular-nums">
                VALIDÉ · 06:42 UTC+2
              </span>
            </div>
            <span
              className="material-symbols-outlined text-light-on-surface dark:text-dark-on-surface text-2xl shrink-0"
              aria-hidden="true"
            >
              task_alt
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Masse 71.4 kg (-0.2 kg), densité urinaire conforme. Paquet mis en file QG.
          </p>
        </article>

        <article
          className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 flex flex-col gap-3 ${
            cognitive.validatedAt
              ? 'border border-light-outline-variant dark:border-dark-outline-variant'
              : 'border-2 border-light-primary dark:border-dark-primary'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {cognitive.title}
              </h3>
              {cognitive.validatedAt ? (
                <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-go text-on-status-go font-mono text-label-sm tabular-nums">
                  {cognitive.validatedMetaPrefix} {cognitive.validatedAt} UTC+2
                </span>
              ) : (
                <p className="font-mono text-mono-data text-light-primary dark:text-dark-primary tabular-nums">
                  {cognitive.pendingMeta}
                </p>
              )}
            </div>
            <span
              className={`material-symbols-outlined text-2xl shrink-0 ${
                cognitive.validatedAt
                  ? 'text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-primary dark:text-dark-primary'
              }`}
              aria-hidden="true"
            >
              {cognitive.validatedAt ? 'task_alt' : cognitive.icon}
            </span>
          </div>

          {cognitive.validatedAt ? (
            <div className="min-h-[56px] w-full rounded-DEFAULT bg-status-go text-on-status-go font-label text-label-lg inline-flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                task_alt
              </span>
              <span>Validé · Mis en file QG</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onValidateProtocol(cognitive.id)}
              className="min-h-[56px] w-full rounded-DEFAULT bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                verified
              </span>
              <span>{cognitive.buttonLabel}</span>
            </button>
          )}
        </article>
      </section>

      {/* Maintenance Technique & Systèmes de Survie */}
      <section aria-labelledby="maint-title" className="flex flex-col gap-3">
        <h2
          id="maint-title"
          className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
        >
          Maintenance Technique
        </h2>

        <article className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {solar.title}
              </h3>
              {solar.validatedAt ? (
                <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-go text-on-status-go font-mono text-label-sm tabular-nums">
                  {solar.validatedMetaPrefix} {solar.validatedAt} UTC+2
                </span>
              ) : (
                <p className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {solar.pendingMeta}
                </p>
              )}
            </div>
            <span
              className="material-symbols-outlined text-light-tertiary dark:text-dark-tertiary text-2xl shrink-0"
              aria-hidden="true"
            >
              {solar.icon}
            </span>
          </div>

          {solar.validatedAt ? (
            <div className="min-h-[56px] w-full rounded-DEFAULT bg-status-go text-on-status-go font-label text-label-lg inline-flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                task_alt
              </span>
              <span>Validé · Mis en file QG</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onValidateProtocol(solar.id)}
              className="min-h-[56px] w-full rounded-DEFAULT bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-lg inline-flex items-center justify-center gap-2 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                build
              </span>
              <span>{solar.buttonLabel}</span>
            </button>
          )}
        </article>

        <article className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Contrôle QrX16 &amp; CH2019
              </h3>
              <span className="self-start inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-go text-on-status-go font-mono text-label-sm tabular-nums">
                VALIDÉ · 07:15 UTC+2
              </span>
            </div>
            <span
              className="material-symbols-outlined text-light-on-surface dark:text-dark-on-surface text-2xl shrink-0"
              aria-hidden="true"
            >
              task_alt
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Filtres à sable QrX16 soufflés. Capteurs IR CH2019 calibrés.
          </p>
        </article>
      </section>
    </div>
  );
};
