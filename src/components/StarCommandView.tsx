import React from 'react';
import { TelemetryPacket, VitalsState } from '../types/mission';

interface StarCommandViewProps {
  vitals: VitalsState;
  packets: TelemetryPacket[];
  queuedCount: number;
  lastSyncedCount: number | null;
  isSyncing: boolean;
  onSyncPackets: () => void;
  onTriggerSos: () => void;
}

export const StarCommandView: React.FC<StarCommandViewProps> = ({
  vitals,
  packets,
  queuedCount,
  lastSyncedCount,
  isSyncing,
  onSyncPackets,
  onTriggerSos,
}) => {
  const isVigilanceAlert = vitals.vigilanceStatus === 'ALERTE';

  return (
    <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:items-start">
      <section className="flex flex-col gap-3">
        <h1 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface">
          Télé-assistance &amp; Star Command
        </h1>

        {/* Surveillance Automatique Zéro Friction */}
        <article
          className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 flex flex-col gap-3 ${
            isVigilanceAlert
              ? 'border-2 border-light-error dark:border-dark-error'
              : 'border-2 border-status-go'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Veille Vigilance
            </h2>
            <span
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ${
                isVigilanceAlert
                  ? 'bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error'
                  : 'bg-status-go text-on-status-go'
              }`}
            >
              {vitals.vigilanceStatus}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Analyse continue en arrière-plan. En cas d&apos;immobilité anormale (&gt;10 min), un
            contrôle discret précède l&apos;alerte QG automatique.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-3">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Fréquence Card.
              </p>
              <p className="font-mono text-mono-metric tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {vitals.heartRate}
              </p>
            </div>
            <div className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-3">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Vitesse / Pas
              </p>
              <p className="font-mono text-mono-metric tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {vitals.speed}
              </p>
            </div>
            <div className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-3">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Accéléromètre
              </p>
              <p className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {vitals.accelerometer}
              </p>
            </div>
            <div className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-3">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Dernier contact
              </p>
              <p className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {vitals.lastContact}
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* Flux Télémétrique vers QG */}
      <section aria-labelledby="telemetry-title" className="flex flex-col gap-3 md:pt-10">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="telemetry-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Liaison QG « Star Command »
          </h2>
          <span className="font-mono text-mono-data text-light-tertiary dark:text-dark-tertiary whitespace-nowrap">
            {isSyncing ? 'IRIDIUM · ÉMISSION' : 'IRIDIUM · VEILLE'}
          </span>
        </div>

        <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            File d&apos;attente hors-ligne ({queuedCount}{' '}
            {queuedCount > 1 ? 'paquets' : 'paquet'})
          </p>

          <div className="flex flex-col gap-2">
            {packets.map((pkt) => (
              <div
                key={pkt.id}
                className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-2.5 flex items-center justify-between gap-2"
              >
                <span className="font-mono text-mono-data text-light-on-surface dark:text-dark-on-surface truncate">
                  {pkt.label}
                </span>
                <span
                  className={`shrink-0 whitespace-nowrap px-2 py-0.5 rounded-full font-label text-label-sm ${
                    pkt.status === 'EN FILE'
                      ? 'bg-status-vigilance text-on-status-vigilance'
                      : 'bg-status-go text-on-status-go'
                  }`}
                >
                  {pkt.status}
                </span>
              </div>
            ))}
          </div>

          <button
            id="btn-sync-qg"
            type="button"
            disabled={isSyncing || queuedCount === 0}
            onClick={onSyncPackets}
            className={`min-h-[56px] w-full rounded-DEFAULT font-label text-label-lg inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary dark:focus-visible:outline-dark-tertiary ${
              queuedCount === 0
                ? 'bg-status-go text-on-status-go'
                : 'bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary hover:opacity-90'
            }`}
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {queuedCount === 0 ? 'task_alt' : 'satellite_alt'}
            </span>
            <span id="sync-label">
              {isSyncing
                ? 'Transmission Iridium en cours...'
                : queuedCount === 0
                ? `${lastSyncedCount ?? packets.length} paquets transmis à Star Command`
                : 'Forcer synchro Star Command'}
            </span>
          </button>
        </div>

        {/* Bouton SOS Manuel */}
        <button
          id="btn-sos-qg"
          type="button"
          onClick={onTriggerSos}
          className="min-h-[56px] w-full rounded-DEFAULT bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error font-label text-label-lg inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error dark:focus-visible:outline-dark-error"
        >
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
            sos
          </span>
          <span>Déclencher Alerte Vie QG</span>
        </button>
      </section>
    </div>
  );
};
