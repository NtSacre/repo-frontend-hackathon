import React, { useState } from 'react';
import { ZoneARisque } from '../../types';
import { ZoneRisqueCard } from '../../Composants/mairie/ZoneRisqueCard';
import { 
  ShieldAlert, 
  Search, 
  AlertTriangle
} from 'lucide-react';

interface ZonesARisqueProps {
  zones: ZoneARisque[];
  onSelectZone: (zoneId: string) => void;
}

export const ZonesARisque: React.FC<ZonesARisqueProps> = ({
  zones,
  onSelectZone
}) => {
  const [riskFilter, setRiskFilter] = useState<'all' | 'eleve' | 'moyen' | 'faible'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const highRiskCount = zones.filter(z => z.riskLevel === 'eleve').length;
  const mediumRiskCount = zones.filter(z => z.riskLevel === 'moyen').length;
  const lowRiskCount = zones.filter(z => z.riskLevel === 'faible').length;

  const filteredZones = zones.filter(zone => {
    if (riskFilter !== 'all' && zone.riskLevel !== riskFilter) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        zone.name.toLowerCase().includes(q) ||
        zone.commune.toLowerCase().includes(q) ||
        zone.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2.5">
            <ShieldAlert className="w-7 h-7 text-red-600" />
            <span>Zones à risque</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Surveillance hydrologique, points bas et niveau de vulnérabilité par commune
          </p>
        </div>

        {/* Risk summary pills */}
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200/80 flex items-center space-x-1.5 font-extrabold shadow-2xs">
            <ShieldAlert className="w-3.5 h-3.5 text-red-600 shrink-0" />
            <span>{highRiskCount} Risque Élevé</span>
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200/80 flex items-center space-x-1.5 font-bold shadow-2xs">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{mediumRiskCount} Risque Moyen</span>
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Risk level tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="filter-risk-all"
            type="button"
            onClick={() => setRiskFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              riskFilter === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Toutes les zones ({zones.length})
          </button>

          <button
            id="filter-risk-eleve"
            type="button"
            onClick={() => setRiskFilter('eleve')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              riskFilter === 'eleve'
                ? 'bg-red-600 text-white shadow-sm shadow-red-500/20'
                : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/80'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Élevé ({highRiskCount})</span>
          </button>

          <button
            id="filter-risk-moyen"
            type="button"
            onClick={() => setRiskFilter('moyen')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              riskFilter === 'moyen'
                ? 'bg-amber-600 text-white shadow-sm shadow-amber-500/20'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/80'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Moyen ({mediumRiskCount})</span>
          </button>

          <button
            id="filter-risk-faible"
            type="button"
            onClick={() => setRiskFilter('faible')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center space-x-2 ${
              riskFilter === 'faible'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/80'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span>Faible ({lowRiskCount})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-zones"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une zone, commune..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Vertical list of zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredZones.map((zone) => (
          <ZoneRisqueCard
            key={zone.id}
            zone={zone}
            onSelect={onSelectZone}
            variant="detailed"
          />
        ))}
      </div>

      {filteredZones.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6">
          <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <h4 className="font-bold text-slate-800 text-sm">Aucune zone ne correspond à votre filtre</h4>
          <p className="text-xs text-slate-500 mt-1">Modifiez vos critères de recherche ou réinitialisez les filtres.</p>
        </div>
      )}
    </div>
  );
};
