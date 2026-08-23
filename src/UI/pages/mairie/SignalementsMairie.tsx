import React, { useState } from 'react';
import { Signalement, SignalementCategory } from '../../types';
import { SignalementCard } from '../../Composants/mairie/SignalementCard';
import { 
  Search, 
  Filter, 
  Waves, 
  Route, 
  Droplets, 
  Hospital, 
  RotateCcw,
  Sparkles,
  Layers
} from 'lucide-react';

interface SignalementsMairieProps {
  signalements: Signalement[];
  onSelectSignalement: (id: string) => void;
  onTreatSignalement?: (id: string, e: React.MouseEvent) => void;
  initialCategoryFilter?: string | null;
  onClearCategoryFilter?: () => void;
}

export const SignalementsMairie: React.FC<SignalementsMairieProps> = ({
  signalements,
  onSelectSignalement,
  onTreatSignalement,
  initialCategoryFilter,
  onClearCategoryFilter
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategoryFilter || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  // Counts by category
  const totalCount = signalements.length;
  const inondationsCount = signalements.filter(s => s.category === 'inondation').length;
  const routeBloqueeCount = signalements.filter(s => s.category === 'route_bloquee').length;
  const eauxStagnantesCount = signalements.filter(s => s.category === 'eau_stagnante').length;
  const alertesSanteCount = signalements.filter(s => s.category === 'alerte_sante').length;

  const filteredSignalements = signalements.filter(item => {
    // Category filter
    if (categoryFilter !== 'all' && item.category !== categoryFilter) {
      return false;
    }
    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchLoc = item.location.toLowerCase().includes(q);
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchPhone = item.reporterPhone.toLowerCase().includes(q);
      const matchRef = item.referenceNumber.toLowerCase().includes(q);
      return matchLoc || matchTitle || matchDesc || matchPhone || matchRef;
    }
    return true;
  });

  const handleFilterClick = (cat: string) => {
    setCategoryFilter(cat);
    if (cat === 'all' && onClearCategoryFilter) {
      onClearCategoryFilter();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Signalements Citoyens
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Surveillance et gestion des signalements terrain par typologie d'incident
          </p>
        </div>

        {/* Quick count indicator */}
        <div className="flex items-center space-x-2 self-start sm:self-auto bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs text-xs font-semibold text-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-600 animate-pulse" />
          <span>{filteredSignalements.length} signalement{filteredSignalements.length > 1 ? 's' : ''} affiché{filteredSignalements.length > 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* NOUVEAUX FILTRES PRINCIPAUX PAR TYPES DE SIGNALEMENTS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Main Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Tous */}
            <button
              id="filter-cat-all"
              type="button"
              onClick={() => handleFilterClick('all')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                categoryFilter === 'all'
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>Tous</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                categoryFilter === 'all' ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {totalCount}
              </span>
            </button>

            {/* Inondations */}
            <button
              id="filter-cat-inondations"
              type="button"
              onClick={() => handleFilterClick('inondation')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                categoryFilter === 'inondation'
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/20'
                  : 'bg-violet-50 text-violet-800 hover:bg-violet-100 border border-violet-200/60'
              }`}
            >
              <Waves className="w-4 h-4" />
              <span>Inondations</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                categoryFilter === 'inondation' ? 'bg-white/25 text-white' : 'bg-violet-200/80 text-violet-900'
              }`}>
                {inondationsCount}
              </span>
            </button>

            {/* Route bloquée */}
            <button
              id="filter-cat-route-bloquee"
              type="button"
              onClick={() => handleFilterClick('route_bloquee')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                categoryFilter === 'route_bloquee'
                  ? 'bg-amber-600 text-white shadow-sm shadow-amber-500/20'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/60'
              }`}
            >
              <Route className="w-4 h-4" />
              <span>Route bloquée</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                categoryFilter === 'route_bloquee' ? 'bg-white/25 text-white' : 'bg-amber-200/80 text-amber-900'
              }`}>
                {routeBloqueeCount}
              </span>
            </button>

            {/* Eaux stagnantes */}
            <button
              id="filter-cat-eaux-stagnantes"
              type="button"
              onClick={() => handleFilterClick('eau_stagnante')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                categoryFilter === 'eau_stagnante'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/60'
              }`}
            >
              <Droplets className="w-4 h-4" />
              <span>Eaux stagnantes</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                categoryFilter === 'eau_stagnante' ? 'bg-white/25 text-white' : 'bg-emerald-200/80 text-emerald-900'
              }`}>
                {eauxStagnantesCount}
              </span>
            </button>

            {/* Alertes santé */}
            <button
              id="filter-cat-alertes-sante"
              type="button"
              onClick={() => handleFilterClick('alerte_sante')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                categoryFilter === 'alerte_sante'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/20'
                  : 'bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200/60'
              }`}
            >
              <Hospital className="w-4 h-4" />
              <span>Alertes santé</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                categoryFilter === 'alerte_sante' ? 'bg-white/25 text-white' : 'bg-purple-200/80 text-purple-900'
              }`}>
                {alertesSanteCount}
              </span>
            </button>
          </div>

          {/* Search input */}
     
        </div>
      </div>

      {/* Signalements Cards Grid */}
      {filteredSignalements.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSignalements.map(sig => (
            <SignalementCard
              key={sig.id}
              signalement={sig}
              onSelect={onSelectSignalement}
              onTreat={onTreatSignalement}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Filter className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-slate-800 text-base">Aucun signalement trouvé</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Aucun signalement ne correspond à vos critères actuels. Cliquez ci-dessous pour réinitialiser les filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setSearchQuery('');
              if (onClearCategoryFilter) onClearCategoryFilter();
            }}
            className="px-4 py-2 bg-violet-600 text-white rounded-xl text-xs font-semibold hover:bg-violet-700 transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
};
