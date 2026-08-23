import React from 'react';
import { Signalement } from '../../types';
import { 
  Waves, 
  Route, 
  Droplets, 
  Hospital, 
  Bug, 
  MapPin, 
  ChevronRight,
  Phone,
  ArrowUpRight,
  Layers
} from 'lucide-react';

interface SignalementCardProps {
  signalement: Signalement;
  onSelect: (id: string) => void;
  onTreat?: (id: string, e: React.MouseEvent) => void;
}

export const SignalementCard: React.FC<SignalementCardProps> = ({
  signalement,
  onSelect,
  onTreat
}) => {
  const getCategoryIcon = () => {
    switch (signalement.category) {
      case 'inondation':
        return <Waves className="w-5 h-5 text-violet-600" />;
      case 'route_bloquee':
        return <Route className="w-5 h-5 text-amber-600" />;
      case 'eau_stagnante':
        return <Droplets className="w-5 h-5 text-emerald-600" />;
      case 'alerte_sante':
        return <Hospital className="w-5 h-5 text-purple-600" />;
      case 'moustique':
        return <Bug className="w-5 h-5 text-indigo-600" />;
      default:
        return <Waves className="w-5 h-5 text-violet-600" />;
    }
  };

  const getCategoryBg = () => {
    switch (signalement.category) {
      case 'inondation':
        return 'bg-violet-100/80 border-violet-200 text-violet-700';
      case 'route_bloquee':
        return 'bg-amber-100/80 border-amber-200 text-amber-700';
      case 'eau_stagnante':
        return 'bg-emerald-100/80 border-emerald-200 text-emerald-700';
      case 'alerte_sante':
        return 'bg-purple-100/80 border-purple-200 text-purple-700';
      case 'moustique':
        return 'bg-indigo-100/80 border-indigo-200 text-indigo-700';
      default:
        return 'bg-violet-100/80 border-violet-200 text-violet-700';
    }
  };

  const getCategoryLabel = () => {
    switch (signalement.category) {
      case 'inondation':
        return 'Inondation';
      case 'route_bloquee':
        return 'Route bloquée';
      case 'eau_stagnante':
        return 'Eaux stagnantes';
      case 'alerte_sante':
        return 'Alerte santé';
      case 'moustique':
        return 'Moustiques';
      default:
        return 'Signalement';
    }
  };

  return (
    <div
      id={`signalement-card-${signalement.id}`}
      onClick={() => onSelect(signalement.id)}
      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-violet-300 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Header: Category Icon & Title */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl border ${getCategoryBg()} transition-transform group-hover:scale-105 shadow-2xs`}>
              {getCategoryIcon()}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-violet-700 transition-colors">
                  {signalement.title}
                </h4>
                <span className="text-xs font-mono text-slate-400">
                  #{signalement.referenceNumber}
                </span>
              </div>
              <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                <span>{signalement.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Pill */}
        <div className="mt-3.5 flex items-center">
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${getCategoryBg()}`}>
            {getCategoryLabel()}
          </span>
        </div>

        {/* Short description */}
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-2.5">
          {signalement.description}
        </p>

        {/* Reporter info quick preview */}
        <div className="mt-3.5 py-2 px-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs text-slate-600 border border-slate-100">
          <span className="text-slate-400 font-medium">Signalé par :</span>
          <span className="font-semibold text-slate-700 flex items-center space-x-1">
            <Phone className="w-3 h-3 text-slate-400" />
            <span>{signalement.reporterPhone}</span>
          </span>
        </div>
      </div>

      {/* Footer: Details link and status tag */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-xs text-violet-700 font-bold group-hover:translate-x-1 transition-transform flex items-center">
          <ChevronRight className="w-4 h-4" />
        </span>

        <div className="flex items-center space-x-2">
          {signalement.assignedTeam && (
            <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md flex items-center">
              <Layers className="w-3 h-3 text-violet-600 mr-1" />
              {signalement.assignedTeam.split(' ')[0]}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
