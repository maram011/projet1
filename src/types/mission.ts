export type TabId = 'cockpit' | 'paquetage' | 'protocoles' | 'starcmd';

export type RaidDuration = '4h' | '4d';

export type DecisionStatus = 'go' | 'vigilance' | 'blocked';

export interface WeatherForecastDay {
  day: string;
  icon: 'wb_sunny' | 'air' | 'thunderstorm';
  temps: string;
  tone: 'primary' | 'vigilance' | 'tertiary';
}

export interface CockpitTelemetry {
  decisionStatus: DecisionStatus;
  decisionBadgeText: string;
  decisionHeadline: string;
  decisionReason: string;
  tempSol: string;
  tempSolMax: string;
  tempAir: string;
  hygroWind: string;
  stormTag: string;
  stormTone: 'go' | 'vigilance' | 'error';
  qrx16FollowOn: boolean;
  qrx16EvacActive: boolean;
  qrx16Battery: number;
  qrx16Distance: number;
  ch2019Status: 'RONDE OK' | 'INTRUSION';
  ch2019Detail: string;
}

export interface PackItemState {
  id: 'water' | 'iridium' | 'vhf' | 'argos';
  title: string;
  subtitle4h: string;
  subtitle4d: string;
  presenceOk: boolean;
  presenceLabelOk: string;
  presenceLabelWarn: string;
  conditionOk: boolean;
  conditionLabelOk: string;
  conditionLabelFail: string;
  conditionIconOk: string;
  conditionIconFail: string;
  /** For VHF: battery % varies depending on conditionOk toggle */
  vhfBattery?: number;
}

export interface ProtocolItem {
  id: 'cognitive' | 'solar';
  section: 'med' | 'maint';
  title: string;
  pendingMeta: string;
  validatedMetaPrefix: string;
  icon: string;
  buttonLabel: string;
  validatedAt: string | null;
}

export interface TelemetryPacket {
  id: string;
  label: string;
  status: 'EN FILE' | 'TRANSMIS';
  timestamp: string;
}

export interface CriticalAlertState {
  open: boolean;
  title: string;
  body: string;
  source: 'ch2019' | 'qrx16' | 'vigilance' | 'sos';
}

export interface VitalsState {
  vigilanceStatus: 'ACTIF' | 'ALERTE';
  heartRate: string;
  speed: string;
  accelerometer: string;
  lastContact: string;
  cognitiveFatigue: 'Modérée' | 'Élevée';
}

export const INITIAL_FORECAST: WeatherForecastDay[] = [
  { day: 'J+47', icon: 'wb_sunny', temps: '42°/9°', tone: 'primary' },
  { day: 'J+48', icon: 'wb_sunny', temps: '45°/11°', tone: 'primary' },
  { day: 'J+49', icon: 'air', temps: '44°/12°', tone: 'vigilance' },
  { day: 'J+50', icon: 'thunderstorm', temps: '38°/10°', tone: 'tertiary' },
];

export const INITIAL_TELEMETRY: CockpitTelemetry = {
  decisionStatus: 'go',
  decisionBadgeText: 'GO',
  decisionHeadline: 'Sortie autorisée — Fenêtre 06h00–10h30',
  decisionReason:
    'Constantes stables (FC 68 bpm, hydratation OK). Pic thermique au sol prévu à 13h00 (+69 °C).',
  tempSol: '+58.2 °C',
  tempSolMax: 'Max 4j : +70.1 °C',
  tempAir: '+36.4 °C',
  hygroWind: 'Hygro 11% · Vent 18 km/h',
  stormTag: 'Ciel dégagé',
  stormTone: 'go',
  qrx16FollowOn: true,
  qrx16EvacActive: false,
  qrx16Battery: 78,
  qrx16Distance: 42,
  ch2019Status: 'RONDE OK',
  ch2019Detail: 'Périmètre 50 m sécurisé · Aucune intrusion thermique.',
};

export const INITIAL_PACK_ITEMS: PackItemState[] = [
  {
    id: 'water',
    title: "Réserve d'eau",
    subtitle4h: '3 L · Gourde isotherme',
    subtitle4d: '18 L · 4.5 L/jour · Poches isothermes',
    presenceOk: true,
    presenceLabelOk: 'Présence : OK',
    presenceLabelWarn: 'Présence : À VÉRIF',
    conditionOk: true,
    conditionLabelOk: 'Étanchéité : OK',
    conditionLabelFail: 'Fuite : KO',
    conditionIconOk: 'fact_check',
    conditionIconFail: 'warning',
  },
  {
    id: 'iridium',
    title: 'Téléphone Satellite Iridium',
    subtitle4h: 'BAT 92% · Test signal QG OK',
    subtitle4d: 'BAT 92% · Test signal QG OK',
    presenceOk: true,
    presenceLabelOk: 'Présence : OK',
    presenceLabelWarn: 'Présence : À VÉRIF',
    conditionOk: true,
    conditionLabelOk: 'État : 92% OK',
    conditionLabelFail: 'Signal : KO',
    conditionIconOk: 'battery_charging_full',
    conditionIconFail: 'battery_alert',
  },
  {
    id: 'vhf',
    title: 'Radio VHF Tactique',
    subtitle4h: 'BAT 34% · INSUFFISANT (50% req.)',
    subtitle4d: 'BAT 34% · INSUFFISANT (85% req.)',
    presenceOk: true,
    presenceLabelOk: 'Présence : OK',
    presenceLabelWarn: 'Présence : À VÉRIF',
    conditionOk: false,
    conditionLabelOk: 'État : 96% OK',
    conditionLabelFail: 'État : 34% KO',
    conditionIconOk: 'battery_charging_full',
    conditionIconFail: 'battery_alert',
    vhfBattery: 34,
  },
  {
    id: 'argos',
    title: 'Balise Détresse Argos',
    subtitle4h: 'Présence à confirmer · BAT 100%',
    subtitle4d: 'Présence à confirmer · BAT 100%',
    presenceOk: false,
    presenceLabelOk: 'Présence : OK',
    presenceLabelWarn: 'Présence : À VÉRIF',
    conditionOk: true,
    conditionLabelOk: 'Test : OK',
    conditionLabelFail: 'Test : KO',
    conditionIconOk: 'fact_check',
    conditionIconFail: 'error',
  },
];

export const INITIAL_PROTOCOLS: ProtocolItem[] = [
  {
    id: 'cognitive',
    section: 'med',
    title: 'Test Cognitif & Glycémie (18h00)',
    pendingMeta: 'EN ATTENTE · ÉCHÉANCE 18:00',
    validatedMetaPrefix: 'VALIDÉ ·',
    icon: 'schedule',
    buttonLabel: 'Valider & Horodater',
    validatedAt: null,
  },
  {
    id: 'solar',
    section: 'maint',
    title: 'Panneaux Solaires & Éolienne',
    pendingMeta: 'RENDEMENT 94% · DÉPOUSSIÉRAGE',
    validatedMetaPrefix: 'RENDEMENT 99% · NETTOYÉ À',
    icon: 'solar_power',
    buttonLabel: 'Confirmer nettoyage panneaux',
    validatedAt: null,
  },
];

export const INITIAL_PACKETS: TelemetryPacket[] = [
  {
    id: 'PKT #471',
    label: 'PKT #471 · VITALS + GPS',
    status: 'EN FILE',
    timestamp: '09:58',
  },
  {
    id: 'PKT #472',
    label: 'PKT #472 · BILAN HYDRATATION',
    status: 'EN FILE',
    timestamp: '10:04',
  },
  {
    id: 'PKT #473',
    label: 'PKT #473 · MAINT. ROBOTS',
    status: 'EN FILE',
    timestamp: '10:11',
  },
];

export const INITIAL_VITALS: VitalsState = {
  vigilanceStatus: 'ACTIF',
  heartRate: '68 bpm',
  speed: '3.8 km/h',
  accelerometer: 'Marche régulière',
  lastContact: 'Il y a 2 min',
  cognitiveFatigue: 'Modérée',
};
