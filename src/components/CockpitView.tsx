import React, { useState } from 'react';
import { CockpitTelemetry, WeatherForecastDay } from '../types/mission';

interface CockpitViewProps {
  telemetry: CockpitTelemetry;
  forecast: WeatherForecastDay[];
  onToggleFollow: () => void;
  onTriggerEvac: () => void;
}

type WaypointKey = 'camp' | 'heli' | 'pos';

export const CockpitView: React.FC<CockpitViewProps> = ({
  telemetry,
  forecast,
  onToggleFollow,
  onTriggerEvac,
}) => {
  const [selectedWaypoint, setSelectedWaypoint] = useState<WaypointKey>('pos');

  const bannerBorderClass =
    telemetry.decisionStatus === 'blocked'
      ? 'border-2 border-light-error dark:border-dark-error'
      : telemetry.decisionStatus === 'vigilance'
      ? 'border-2 border-status-vigilance'
      : 'border-2 border-status-go';

  const badgeBgClass =
    telemetry.decisionStatus === 'blocked'
      ? 'bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error'
      : telemetry.decisionStatus === 'vigilance'
      ? 'bg-status-vigilance text-on-status-vigilance'
      : 'bg-status-go text-on-status-go';

  const badgeIcon =
    telemetry.decisionStatus === 'blocked'
      ? 'warning'
      : telemetry.decisionStatus === 'vigilance'
      ? 'schedule'
      : 'check_circle';

  const stormBadgeClass =
    telemetry.stormTone === 'error'
      ? 'bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error'
      : telemetry.stormTone === 'vigilance'
      ? 'bg-status-vigilance text-on-status-vigilance'
      : 'bg-status-go text-on-status-go';

  return (
    <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:items-start">
      {/* 1. Statut Global & Aide à la Décision */}
      <section aria-labelledby="decision-title" className="md:col-span-2">
        <div
          id="decision-banner"
          className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low ${bannerBorderClass} p-4 flex flex-col gap-3`}
        >
          <div className="flex items-center justify-between gap-2">
            <h1
              id="decision-title"
              className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Statut opérationnel
            </h1>
            <span
              id="decision-badge"
              role="status"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full whitespace-nowrap shrink-0 ${badgeBgClass}`}
            >
              <span
                id="decision-badge-icon"
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                {badgeIcon}
              </span>
              <span id="decision-badge-text" className="font-label text-label-sm">
                {telemetry.decisionBadgeText}
              </span>
            </span>
          </div>
          <p
            id="decision-headline"
            className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance"
          >
            {telemetry.decisionHeadline}
          </p>
          <p
            id="decision-reason"
            className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty"
          >
            {telemetry.decisionReason}
          </p>
        </div>
      </section>

      {/* 2. Environnement & Météo */}
      <section aria-labelledby="meteo-title" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="meteo-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Environnement &amp; Météo
          </h2>
          <span className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Sossusvlei · 10:14
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 items-stretch">
          <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Temp. Sol
              </h3>
              <span
                className="material-symbols-outlined text-light-primary dark:text-dark-primary text-xl"
                aria-hidden="true"
              >
                thermostat
              </span>
            </header>
            <p
              id="val-temp-sol"
              className="font-mono text-mono-metric tabular-nums text-light-on-surface dark:text-dark-on-surface"
            >
              {telemetry.tempSol}
            </p>
            <p className="font-mono text-mono-data tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {telemetry.tempSolMax}
            </p>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Air / Hygro
              </h3>
              <span
                className="material-symbols-outlined text-light-tertiary dark:text-dark-tertiary text-xl"
                aria-hidden="true"
              >
                water_drop
              </span>
            </header>
            <p
              id="val-temp-air"
              className="font-mono text-mono-metric tabular-nums text-light-on-surface dark:text-dark-on-surface"
            >
              {telemetry.tempAir}
            </p>
            <p
              id="val-hygro"
              className="font-mono text-mono-data tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {telemetry.hygroWind}
            </p>
          </article>
        </div>

        {/* Prévisions 4 jours */}
        <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Tendance 4 jours
            </span>
            <span
              id="storm-tag"
              className={`shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full font-label text-label-sm ${stormBadgeClass}`}
            >
              {telemetry.stormTag}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center">
            {forecast.map((item) => {
              const iconColor =
                item.tone === 'vigilance'
                  ? 'text-status-vigilance'
                  : item.tone === 'tertiary'
                  ? 'text-light-tertiary dark:text-dark-tertiary'
                  : 'text-light-primary dark:text-dark-primary';

              return (
                <div
                  key={item.day}
                  className="rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-2 flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.day}
                  </span>
                  <span
                    className={`material-symbols-outlined text-lg mx-auto ${iconColor}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {item.temps}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Navigation GPS Hors-Ligne */}
      <section aria-labelledby="gps-title" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="gps-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Carte GPS Hors-Ligne
          </h2>
          <span className="font-mono text-mono-data text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            24°44&apos;S 15°22&apos;E
          </span>
        </div>

        <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
          {/* Tactical Vector Map SVG */}
          <div className="rounded-DEFAULT bg-dark-background border border-dark-outline-variant p-3 relative overflow-hidden">
            <svg
              viewBox="0 0 320 140"
              className="w-full h-36 md:h-44"
              role="img"
              aria-label="Carte tactique du camp de base, itinéraire de raid et hélisurface"
            >
              {/* Topo contour lines */}
              <path
                d="M10 110 Q90 80 170 105 T310 90"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <path
                d="M10 70 Q110 40 200 65 T310 50"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <path
                d="M10 30 Q100 15 190 35 T310 20"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1"
              />
              {/* Raid route */}
              <path
                d="M55 100 L145 72 L245 42"
                fill="none"
                stroke={telemetry.qrx16EvacActive ? '#FF897D' : '#FF8C56'}
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              {/* Active return path highlight when evac active */}
              {telemetry.qrx16EvacActive && (
                <path
                  d="M145 72 L55 100"
                  fill="none"
                  stroke="#FF897D"
                  strokeWidth="3.5"
                />
              )}
              {/* Camp de base */}
              <g
                onClick={() => setSelectedWaypoint('camp')}
                className="cursor-pointer"
              >
                <circle
                  cx="55"
                  cy="100"
                  r={selectedWaypoint === 'camp' ? 9 : 7}
                  fill="#166534"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x="38"
                  y="124"
                  fill="#F8FAFC"
                  fontSize="10"
                  fontFamily="Chivo Mono"
                >
                  CAMP (1.4 km)
                </text>
              </g>
              {/* Position actuelle */}
              <g
                onClick={() => setSelectedWaypoint('pos')}
                className="cursor-pointer"
              >
                <circle
                  cx="145"
                  cy="72"
                  r={selectedWaypoint === 'pos' ? 10 : 8}
                  fill="#FF8C56"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x="116"
                  y="55"
                  fill="#FF8C56"
                  fontSize="10"
                  fontFamily="Chivo Mono"
                  fontWeight="bold"
                >
                  VOUS · QrX16
                </text>
              </g>
              {/* Hélisurface */}
              <g
                onClick={() => setSelectedWaypoint('heli')}
                className="cursor-pointer"
              >
                <rect
                  x="237"
                  y="34"
                  width="16"
                  height="16"
                  rx="3"
                  fill="#005CAD"
                  stroke="#FFFFFF"
                  strokeWidth={selectedWaypoint === 'heli' ? 2.5 : 1.5}
                />
                <text
                  x="242"
                  y="46"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontFamily="Chivo Mono"
                  fontWeight="bold"
                >
                  H
                </text>
                <text
                  x="208"
                  y="66"
                  fill="#74ADFF"
                  fontSize="10"
                  fontFamily="Chivo Mono"
                >
                  HÉLI (3.8 km)
                </text>
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <button
              type="button"
              onClick={() => setSelectedWaypoint('camp')}
              className={`rounded-sm p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                selectedWaypoint === 'camp'
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high ring-1 ring-status-go'
                  : 'bg-light-surface-container dark:bg-dark-surface-container'
              }`}
            >
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Camp
              </p>
              <p className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                1.42 km
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSelectedWaypoint('heli')}
              className={`rounded-sm p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                selectedWaypoint === 'heli'
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high ring-1 ring-light-tertiary dark:ring-dark-tertiary'
                  : 'bg-light-surface-container dark:bg-dark-surface-container'
              }`}
            >
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Hélisurface
              </p>
              <p className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                3.85 km
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSelectedWaypoint('pos')}
              className={`rounded-sm p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                selectedWaypoint === 'pos'
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high ring-1 ring-light-primary dark:ring-dark-primary'
                  : 'bg-light-surface-container dark:bg-dark-surface-container'
              }`}
            >
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Cap retour
              </p>
              <p className="font-mono text-mono-data tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {selectedWaypoint === 'heli' ? '064° ENE' : '248° WSW'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Robots Connectés (QrX16 & CH2019) */}
      <section aria-labelledby="robots-title" className="flex flex-col gap-3 md:col-span-2">
        <h2
          id="robots-title"
          className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
        >
          Robots Connectés
        </h2>

        <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:items-stretch">
          {/* QrX16 */}
          <article className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  QrX16 — Mule 4x4 Tropicalisée
                </h3>
                <p
                  id="qrx16-meta"
                  className="font-mono text-mono-data tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  BAT {telemetry.qrx16Battery}% · DIST {telemetry.qrx16Distance} m ·{' '}
                  {telemetry.qrx16EvacActive ? 'CAP RETOUR ACTIF' : 'UWB OK'}
                </p>
              </div>
              <span
                className="material-symbols-outlined text-light-tertiary dark:text-dark-tertiary text-2xl shrink-0"
                aria-hidden="true"
              >
                smart_toy
              </span>
            </header>
            <footer className="grid grid-cols-2 gap-3">
              <button
                id="btn-qrx16-follow"
                type="button"
                onClick={onToggleFollow}
                aria-pressed={telemetry.qrx16FollowOn}
                className={`min-h-[56px] px-3 rounded-DEFAULT font-label text-label-lg inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary dark:focus-visible:outline-dark-tertiary ${
                  telemetry.qrx16FollowOn
                    ? 'bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary'
                    : 'bg-light-surface-container text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                }`}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  follow_the_signs
                </span>
                <span id="qrx16-follow-label">
                  {telemetry.qrx16FollowOn ? 'Suivi : ON' : 'Suivi : PAUSE'}
                </span>
              </button>
              <button
                id="btn-qrx16-evac"
                type="button"
                onClick={onTriggerEvac}
                className="min-h-[56px] px-3 rounded-DEFAULT bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error font-label text-label-lg inline-flex items-center justify-center gap-2 whitespace-nowrap hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error dark:focus-visible:outline-dark-error"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  emergency
                </span>
                <span>Évacuation</span>
              </button>
            </footer>
          </article>

          {/* CH2019 */}
          <article
            id="ch2019-card"
            className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low p-4 flex items-center justify-between gap-3 ${
              telemetry.ch2019Status === 'INTRUSION'
                ? 'border-2 border-light-error dark:border-dark-error'
                : 'border border-light-outline-variant dark:border-dark-outline-variant'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  CH2019 — Sentinelle Camp
                </h3>
                <span
                  id="ch2019-badge"
                  className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                    telemetry.ch2019Status === 'INTRUSION'
                      ? 'bg-light-error text-light-on-error dark:bg-dark-error dark:text-dark-on-error'
                      : 'bg-status-go text-on-status-go'
                  }`}
                >
                  {telemetry.ch2019Status}
                </span>
              </div>
              <p
                id="ch2019-detail"
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {telemetry.ch2019Detail}
              </p>
            </div>
            <span
              className={`material-symbols-outlined text-2xl shrink-0 ${
                telemetry.ch2019Status === 'INTRUSION'
                  ? 'text-light-error dark:text-dark-error'
                  : 'text-light-tertiary dark:text-dark-tertiary'
              }`}
              aria-hidden="true"
            >
              radar
            </span>
          </article>
        </div>
      </section>
    </div>
  );
};
