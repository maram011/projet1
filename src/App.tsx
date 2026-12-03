import { useCallback, useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { ChecklistView } from './components/ChecklistView';
import { CockpitView } from './components/CockpitView';
import { CriticalAlertOverlay } from './components/CriticalAlertOverlay';
import { ProtocolsView } from './components/ProtocolsView';
import { ScenarioDrawer, ScenarioId } from './components/ScenarioDrawer';
import { StarCommandView } from './components/StarCommandView';
import { TopMissionBar } from './components/TopMissionBar';
import {
  CockpitTelemetry,
  CriticalAlertState,
  INITIAL_FORECAST,
  INITIAL_PACKETS,
  INITIAL_PACK_ITEMS,
  INITIAL_PROTOCOLS,
  INITIAL_TELEMETRY,
  INITIAL_VITALS,
  PackItemState,
  ProtocolItem,
  RaidDuration,
  TabId,
  TelemetryPacket,
  VitalsState,
} from './types/mission';

function formatCurrentTime(): string {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('namib_theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState<TabId>('cockpit');
  const [simOpen, setSimOpen] = useState<boolean>(false);
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('1');

  const [telemetry, setTelemetry] = useState<CockpitTelemetry>(INITIAL_TELEMETRY);
  const [vitals, setVitals] = useState<VitalsState>(INITIAL_VITALS);

  const [raidDuration, setRaidDuration] = useState<RaidDuration>('4d');
  const [packItems, setPackItems] = useState<PackItemState[]>(INITIAL_PACK_ITEMS);
  const [departureValidated, setDepartureValidated] = useState<boolean>(false);

  const [protocols, setProtocols] = useState<ProtocolItem[]>(INITIAL_PROTOCOLS);
  const [packets, setPackets] = useState<TelemetryPacket[]>(INITIAL_PACKETS);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedCount, setLastSyncedCount] = useState<number | null>(null);

  const [criticalAlert, setCriticalAlert] = useState<CriticalAlertState>({
    open: false,
    title: '',
    body: '',
    source: 'ch2019',
  });

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      localStorage.setItem('namib_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  const queuedCount = useMemo(
    () => packets.filter((p) => p.status === 'EN FILE').length,
    [packets]
  );

  const packAnomaliesCount = useMemo(
    () => packItems.filter((item) => !item.presenceOk || !item.conditionOk).length,
    [packItems]
  );

  const enqueuePacket = useCallback((labelSuffix: string) => {
    setPackets((prev) => {
      const nextNum = 471 + prev.length;
      const newPkt: TelemetryPacket = {
        id: `PKT #${nextNum}`,
        label: `PKT #${nextNum} · ${labelSuffix}`,
        status: 'EN FILE',
        timestamp: formatCurrentTime(),
      };
      return [...prev, newPkt];
    });
    setLastSyncedCount(null);
  }, []);

  const handleToggleFollow = useCallback(() => {
    setTelemetry((prev) => ({
      ...prev,
      qrx16FollowOn: !prev.qrx16FollowOn,
      qrx16Distance: !prev.qrx16FollowOn ? 42 : 48,
    }));
  }, []);

  const handleTriggerEvac = useCallback(() => {
    setTelemetry((prev) => ({
      ...prev,
      qrx16EvacActive: true,
      qrx16FollowOn: true,
    }));
    setCriticalAlert({
      open: true,
      title: 'ÉVACUATION QrX16 ENGAGÉE',
      body: "QrX16 verrouille le cap retour vers le Camp de Base (1.42 km). Trajectoire d'urgence active.",
      source: 'qrx16',
    });
    enqueuePacket('ÉVACUATION QrX16');
  }, [enqueuePacket]);

  const handleSelectScenario = useCallback(
    (scenario: ScenarioId) => {
      setActiveScenario(scenario);
      setSimOpen(false);

      if (scenario === '1') {
        setTelemetry(INITIAL_TELEMETRY);
        setVitals(INITIAL_VITALS);
      } else if (scenario === '2') {
        setTelemetry((prev) => ({
          ...prev,
          ch2019Status: 'INTRUSION',
          ch2019Detail: 'Signature thermique ophidienne détectée à 6 m secteur Nord-Est.',
        }));
        setCriticalAlert({
          open: true,
          title: 'INTRUSION SERPENT — CH2019',
          body: "CH2019 signale une vipère à cornes à 6 m de l'abri. Répulsif ultrasonique activé.",
          source: 'ch2019',
        });
      } else if (scenario === '3') {
        setTelemetry((prev) => ({
          ...prev,
          decisionStatus: 'blocked',
          decisionBadgeText: 'REPORT CONSEILLÉ',
          decisionHeadline: 'Risque coup de chaleur — Raid 4j suspendu',
          decisionReason:
            'Sol +70.4 °C, air +47.8 °C, hygro 6%, fatigue cognitive élevée. Départ déconseillé avant 17h30.',
          tempSol: '+70.4 °C',
          tempAir: '+47.8 °C',
          hygroWind: 'Hygro 6% · Vent 29 km/h',
          stormTag: 'Alerte thermique',
          stormTone: 'error',
        }));
        setVitals((prev) => ({
          ...prev,
          cognitiveFatigue: 'Élevée',
          heartRate: '94 bpm',
        }));
        setActiveTab('cockpit');
      } else if (scenario === '4') {
        setVitals({
          vigilanceStatus: 'ALERTE',
          heartRate: '54 bpm',
          speed: '0.0 km/h',
          accelerometer: 'Immobilité >12 min',
          lastContact: 'Alarme active',
          cognitiveFatigue: 'Élevée',
        });
        setTelemetry((prev) => ({
          ...prev,
          qrx16FollowOn: true,
          qrx16Distance: 6,
        }));
        setCriticalAlert({
          open: true,
          title: 'IMMOBILITÉ PROLONGÉE — ALERTE QG',
          body: 'Aucune micro-activité depuis 12 min. Télé-assistance Star Command déclenchée et QrX16 rappelé sur votre position.',
          source: 'vigilance',
        });
        enqueuePacket('ALERTE IMMOBILITÉ QG');
      }
    },
    [enqueuePacket]
  );

  const handleTogglePresence = useCallback((id: PackItemState['id']) => {
    setPackItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, presenceOk: !item.presenceOk } : item))
    );
    setDepartureValidated(false);
  }, []);

  const handleToggleCondition = useCallback((id: PackItemState['id']) => {
    setPackItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextCondition = !item.conditionOk;
        return {
          ...item,
          conditionOk: nextCondition,
          vhfBattery: item.id === 'vhf' ? (nextCondition ? 96 : 34) : item.vhfBattery,
        };
      })
    );
    setDepartureValidated(false);
  }, []);

  const handleValidateDeparture = useCallback(() => {
    setDepartureValidated(true);
    enqueuePacket(`VALIDATION SORTIE ${raidDuration === '4d' ? 'RAID 4J' : '4H'}`);
  }, [enqueuePacket, raidDuration]);

  const handleValidateProtocol = useCallback(
    (id: ProtocolItem['id']) => {
      const nowTime = formatCurrentTime();
      setProtocols((prev) =>
        prev.map((p) => (p.id === id ? { ...p, validatedAt: nowTime } : p))
      );
      if (id === 'cognitive') {
        enqueuePacket('TEST COGNITIF + GLYCÉMIE');
      } else {
        enqueuePacket('NETTOYAGE PANNEAUX SOLAIRES');
      }
    },
    [enqueuePacket]
  );

  const handleSyncPackets = useCallback(() => {
    if (queuedCount === 0 || isSyncing) return;
    const toSync = queuedCount;
    setIsSyncing(true);
    window.setTimeout(() => {
      setPackets((prev) => prev.map((pkt) => ({ ...pkt, status: 'TRANSMIS' })));
      setLastSyncedCount(toSync);
      setIsSyncing(false);
    }, 550);
  }, [queuedCount, isSyncing]);

  const handleTriggerSos = useCallback(() => {
    enqueuePacket('SOS PRIORITAIRE VIE QG');
    setCriticalAlert({
      open: true,
      title: 'ALERTE VIE QG DÉCLENCHÉE — SOS MANUEL',
      body: 'Balise Iridium SOS activée. Coordonnées 24°44\'S 15°22\'E et constantes vitales transmises en priorité absolue à Star Command.',
      source: 'sos',
    });
  }, [enqueuePacket]);

  return (
    <div className="min-h-screen max-w-md md:max-w-3xl lg:max-w-5xl mx-auto flex flex-col pb-24">
      <TopMissionBar
        queuedCount={queuedCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenSimulator={() => setSimOpen(true)}
        onOpenQueue={() => setActiveTab('starcmd')}
      />

      <main className="flex-1 px-4 pt-4">
        {activeTab === 'cockpit' && (
          <CockpitView
            telemetry={telemetry}
            forecast={INITIAL_FORECAST}
            onToggleFollow={handleToggleFollow}
            onTriggerEvac={handleTriggerEvac}
          />
        )}

        {activeTab === 'paquetage' && (
          <ChecklistView
            raidDuration={raidDuration}
            onChangeDuration={(dur) => {
              setRaidDuration(dur);
              setDepartureValidated(false);
            }}
            packItems={packItems}
            onTogglePresence={handleTogglePresence}
            onToggleCondition={handleToggleCondition}
            departureValidated={departureValidated}
            onValidateDeparture={handleValidateDeparture}
            onResetValidation={() => setDepartureValidated(false)}
          />
        )}

        {activeTab === 'protocoles' && (
          <ProtocolsView
            vitals={vitals}
            protocols={protocols}
            onValidateProtocol={handleValidateProtocol}
          />
        )}

        {activeTab === 'starcmd' && (
          <StarCommandView
            vitals={vitals}
            packets={packets}
            queuedCount={queuedCount}
            lastSyncedCount={lastSyncedCount}
            isSyncing={isSyncing}
            onSyncPackets={handleSyncPackets}
            onTriggerSos={handleTriggerSos}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        packAnomaliesCount={packAnomaliesCount}
        queuedCount={queuedCount}
      />

      <ScenarioDrawer
        open={simOpen}
        activeScenario={activeScenario}
        onClose={() => setSimOpen(false)}
        onSelectScenario={handleSelectScenario}
      />

      <CriticalAlertOverlay
        alert={criticalAlert}
        onAcknowledge={() => setCriticalAlert((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
