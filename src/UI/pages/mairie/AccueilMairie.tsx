// AccueilMairie component
import React from 'react';
import { ViewType, Signalement, ZoneARisque, StatSummary } from '../../types'; // type definitions
import { StatCard } from '../../Composants/mairie/StatCard';
import { InteractiveZoneMap } from '../../Composants/mairie/InteractiveZoneMap';
import { SignalementCard } from '../../Composants/mairie/SignalementCard';
import { ZoneRisqueCard } from '../../Composants/mairie/ZoneRisqueCard';
import { 
  FileText, 
  ShieldAlert, 
  Wrench, 
  ArrowRight, 
  MapPin, 
  Radio, 
  ChevronRight,
  Activity
} from 'lucide-react';

interface AccueilMairieProps {
  stats: StatSummary;
  signalements: Signalement[];
  zones: ZoneARisque[];
  onNavigate: (view: ViewType) => void;
  onSelectSignalement: (id: string) => void;
  onSelectZone: (id: string) => void;
  onTreatSignalement?: (id: string, e: React.MouseEvent) => void;
  onFilterByCategory: (cat: string) => void;
  isBackendConnected?: boolean;
}

export const AccueilMairie: React.FC<AccueilMairieProps> = ({
  stats,
  signalements,
  zones,
  onNavigate,
  onSelectSignalement,
  onSelectZone,
  onTreatSignalement,
  onFilterByCategory,
  isBackendConnected = true
}) => {
  // Recent reports for the quick overview
  const recentSignalements = signalements.slice(0, 3);
  const inProgressCount = signalements.filter(s => s.status === 'en_cours').length;
  const highRiskCount = zones.filter(z => z.riskLevel === 'eleve').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Municipal Crisis & Weather Alert Banner - IN RED */}
      <div 
        id="card-surveillance-pluviale-en-direct"
        className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-red-700 via-red-800 to-rose-900 text-white shadow-xl shadow-red-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-red-600/60"
      >
        <div className="flex items-start sm:items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-white/20 backdrop-blur-md shrink-0 border border-white/30 text-white shadow-inner">
            <Radio className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
              <span className="font-black text-sm sm:text-base uppercase tracking-wider text-white">
                Centre de Suivi Municipal
              </span>
            </div>
            <p className="text-xl sm:text-sm text-red-50 mt-1.8 font-medium leading-relaxed max-w-2xl">
                Suivi en temps réel des signalements et des zones à risque dans la commune de DAKAR.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 self-end sm:self-auto shrink-0">
    
          <button
            type="button"
            onClick={() => onNavigate('signalements')}
            className="px-4 py-2.5 rounded-xl bg-white text-red-900 hover:bg-red-50 text-xs sm:text-sm font-black transition-all shadow-md cursor-pointer flex items-center space-x-1.5"
          >
            <span>Accéder aux signalements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 1. CARTES DE LA PAGE ACCUEIL */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
              <Activity className="w-5 h-5 text-violet-600" />
              <span>Indicateurs Clés de Surveillance</span>
            </h3>
            <p className="text-xs text-slate-500">
              Synthèse globale des opérations municipales et des alertes enregistrées
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Carte 1 : Signalements récents */}
          <StatCard
            id="stat-signalements-recents"
            title="Signalements récents"
            value={stats.signalementsRecents}
            icon={FileText}
            colorType="violet"
            badgeLabel="Dernières 24h"
            sublabel="Remontées terrain des citoyens"
            onClick={() => onNavigate('signalements')}
          />

          {/* Carte 2 : Zones à risque - EN ROUGE VIF */}
          <StatCard
            id="stat-zones-a-risque"
            title="Zones à risque"
            value={stats.zonesARisque}
            icon={ShieldAlert}
            colorType="red"
            badgeLabel="Haute vigilance"
            sublabel={`${highRiskCount} secteurs en alerte maximale`}
            onClick={() => onNavigate('zones')}
          />

          {/* Carte 3 : Interventions en cours */}
          <StatCard
            id="stat-interventions-en-cours"
            title="Interventions en cours"
            value={stats.interventionsEnCours !== undefined && stats.interventionsEnCours !== null ? stats.interventionsEnCours : inProgressCount}
            icon={Wrench}
            colorType="amber"
            badgeLabel="Équipes actives"
            sublabel="Pompages et curages de voirie"
            onClick={() => onNavigate('signalements')}
          />
        </div>
      </section>

      {/* 2. CARTE GÉOGRAPHIQUE RÉELLE (Maps interactive Leaflet avec marqueurs) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-violet-600" />
              <span>Cartographie Interactive du Territoire</span>
            </h3>
            <p className="text-xs text-slate-500">
              Visualisation en temps réel des zones inondables, repères d'incidents et secteurs sous surveillance
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('zones')}
            className="inline-flex items-center text-xs font-bold text-violet-700 hover:text-violet-900 cursor-pointer self-start sm:self-auto"
          >
            <span>Explorer toutes les zones ({zones.length})</span>
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        {/* Real Leaflet Maps Component */}
        <InteractiveZoneMap
          zones={zones}
          signalements={signalements}
          onSelectZone={onSelectZone}
          onSelectSignalement={onSelectSignalement}
        />

        {/* Quick Horizontal Preview Cards of Risk Zones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {zones.slice(0, 3).map(zone => (
            <ZoneRisqueCard
              key={zone.id}
              zone={zone}
              onSelect={onSelectZone}
              variant="compact"
            />
          ))}
        </div>
      </section>

     
    </div>
  );
};
