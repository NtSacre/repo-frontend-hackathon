import React from 'react';
import { ZoneARisque } from '../../types';
import { StatusBadge } from './StatusBadge';
import { 
  ChevronRight, 
  Waves, 
  Route, 
  Droplets, 
  ShieldAlert, 
  AlertTriangle, 
  ShieldCheck, 
  MapPin, 
  Users, 
  Activity 
} from 'lucide-react';

interface ZoneRisqueCardProps {
  zone: ZoneARisque;
  onSelect: (zoneId: string) => void;
  variant?: 'compact' | 'detailed';
}

export const ZoneRisqueCard: React.FC<ZoneRisqueCardProps> = ({
  zone,
  onSelect,
  variant = 'detailed'
}) => {
  const getRiskDot = () => {
    switch (zone.riskLevel) {
      case 'eleve':
        return <span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-700 ring-2 ring-violet-200 shrink-0" />;
      case 'moyen':
        return <span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-500 ring-2 ring-violet-100 shrink-0" />;
      case 'faible':
        return <span className="inline-block h-2.5 w-2.5 rounded-full bg-violet-400 ring-2 ring-violet-100 shrink-0" />;
    }
  };

  const getRiskIcon = () => {
    switch (zone.riskLevel) {
      case 'eleve':
        return <ShieldAlert className="w-5 h-5 text-violet-700" />;
      case 'moyen':
        return <AlertTriangle className="w-5 h-5 text-violet-600" />;
      case 'faible':
        return <ShieldCheck className="w-5 h-5 text-violet-500" />;
    }
  };

  if (variant === 'compact') {
    return (
      <button
        id={`zone-card-compact-${zone.id}`}
        type="button"
        onClick={() => onSelect(zone.id)}
        className="w-full flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 border-l-4 border-l-violet-600 shadow-2xs hover:shadow-md hover:border-violet-300 transition-all duration-200 cursor-pointer group text-left"
      >
        <div className="flex items-center space-x-3">
          {getRiskDot()}
          <div>
            <h4 className="font-bold text-slate-900 group-hover:text-violet-700 transition-colors text-sm">
              {zone.name}
            </h4>
            <div className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>{zone.commune}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <StatusBadge riskLevel={zone.riskLevel} size="sm" />
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-700 group-hover:translate-x-1 transition-transform" />
        </div>
      </button>
    );
  }

  return (
    <div
      id={`zone-card-${zone.id}`}
      onClick={() => onSelect(zone.id)}
      className="bg-white rounded-2xl border border-slate-200 border-l-4 border-l-violet-600 p-5 shadow-2xs hover:shadow-xl hover:border-violet-400 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
    >
      <div>
        {/* Header: Icon, Name, Risk badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start space-x-3">
            <div className="p-3 rounded-xl border border-violet-100 bg-violet-50 text-violet-700 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
              {getRiskIcon()}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                {getRiskDot()}
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-violet-700 transition-colors leading-snug">
                  {zone.name}
                </h3>
              </div>
              <div className="flex items-center space-x-1 text-xs text-slate-500 font-medium mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{zone.commune}</span>
              </div>
            </div>
          </div>

          <StatusBadge riskLevel={zone.riskLevel} size="md" />
        </div>

        {/* Description box */}
        <div className="mt-3.5 bg-slate-50 rounded-xl p-3 border border-slate-100">
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
            {zone.description}
          </p>
        </div>

        {/* Quick incident counters (Uniform 2-color palette: Slate + Violet) */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-violet-50/80 border border-violet-100 text-center">
            <div className="flex items-center justify-center space-x-1 text-violet-700 text-xs font-bold">
              <Waves className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-sm font-extrabold">{zone.stats.inondations}</span>
            </div>
            <div className="text-[10px] text-slate-500 font-semibold mt-0.5 uppercase tracking-wider">Inondations</div>
          </div>

          <div className="p-2.5 rounded-xl bg-violet-50/80 border border-violet-100 text-center">
            <div className="flex items-center justify-center space-x-1 text-violet-700 text-xs font-bold">
              <Route className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-sm font-extrabold">{zone.stats.routesBloquees}</span>
            </div>
            <div className="text-[10px] text-slate-500 font-semibold mt-0.5 uppercase tracking-wider">Routes bloq.</div>
          </div>

          <div className="p-2.5 rounded-xl bg-violet-50/80 border border-violet-100 text-center">
            <div className="flex items-center justify-center space-x-1 text-violet-700 text-xs font-bold">
              <Droplets className="w-3.5 h-3.5 text-violet-600" />
              <span className="text-sm font-extrabold">{zone.stats.eauxStagnantes}</span>
            </div>
            <div className="text-[10px] text-slate-500 font-semibold mt-0.5 uppercase tracking-wider">Eaux stagn.</div>
          </div>
        </div>
      </div>

      {/* Footer Meta & Action Button */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3 text-slate-500 font-medium">
          <span className="flex items-center space-x-1">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>{zone.populationEstimate.toLocaleString()} hab.</span>
          </span>
          {zone.motopompesActive > 0 && (
            <span className="hidden sm:flex items-center space-x-1 text-violet-700 font-semibold bg-violet-50 px-2 py-0.5 rounded-md border border-violet-100">
              <Activity className="w-3 h-3 text-violet-600" />
              <span>{zone.motopompesActive} pompes</span>
            </span>
          )}
        </div>

        <span className="font-extrabold text-violet-700 group-hover:text-violet-900 transition-colors inline-flex items-center">
          <ChevronRight className="w-5 h-5 text-violet-600 group-hover:translate-x-1.5 transition-transform" />
        </span>
      </div>
    </div>
  );
};
