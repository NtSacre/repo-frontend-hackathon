import React from 'react';
import { SignalementStatus, RiskLevel, SignalementCategory } from '../../types';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Waves, 
  Route, 
  Droplets, 
  Hospital, 
  Bug,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';

interface StatusBadgeProps {
  status?: SignalementStatus;
  riskLevel?: RiskLevel;
  category?: SignalementCategory;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  riskLevel,
  category,
  size = 'md',
  showIcon = true
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs font-semibold px-2.5 py-1 gap-1.5',
    lg: 'text-sm font-bold px-3.5 py-1.5 gap-2'
  }[size];

  if (status) {
    switch (status) {
      case 'nouveau':
        return (
          <span 
            id={`badge-status-${status}`}
            className={`inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 ${sizeClasses}`}
          >
            {showIcon && <Clock className="w-3.5 h-3.5 text-blue-600" />}
            <span>Nouveau</span>
          </span>
        );
      case 'en_cours':
        return (
          <span 
            id={`badge-status-${status}`}
            className={`inline-flex items-center rounded-full bg-amber-50 text-amber-700 border border-amber-200 ${sizeClasses}`}
          >
            {showIcon && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
            <span>En cours</span>
          </span>
        );
      case 'resolu':
        return (
          <span 
            id={`badge-status-${status}`}
            className={`inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 ${sizeClasses}`}
          >
            {showIcon && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            <span>Résolu</span>
          </span>
        );
      case 'rejete':
        return (
          <span 
            id={`badge-status-${status}`}
            className={`inline-flex items-center rounded-full bg-slate-100 text-slate-600 border border-slate-200 ${sizeClasses}`}
          >
            {showIcon && <XCircle className="w-3.5 h-3.5 text-slate-500" />}
            <span>Rejeté</span>
          </span>
        );
    }
  }

  if (riskLevel) {
    switch (riskLevel) {
      case 'eleve':
        return (
          <span 
            id={`badge-risk-${riskLevel}`}
            className={`inline-flex items-center rounded-full bg-red-50 text-red-700 border border-red-200/80 font-bold ${sizeClasses}`}
          >
            {showIcon && <ShieldAlert className="w-3.5 h-3.5 text-red-600" />}
            <span>Risque élevé</span>
          </span>
        );
      case 'moyen':
        return (
          <span 
            id={`badge-risk-${riskLevel}`}
            className={`inline-flex items-center rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 font-semibold ${sizeClasses}`}
          >
            {showIcon && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
            <span>Risque moyen</span>
          </span>
        );
      case 'faible':
        return (
          <span 
            id={`badge-risk-${riskLevel}`}
            className={`inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-semibold ${sizeClasses}`}
          >
            {showIcon && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
            <span>Risque faible</span>
          </span>
        );
    }
  }

  if (category) {
    switch (category) {
      case 'inondation':
        return (
          <span className={`inline-flex items-center rounded-lg bg-rose-50 text-rose-700 border border-rose-100 ${sizeClasses}`}>
            {showIcon && <Waves className="w-3.5 h-3.5 text-rose-600" />}
            <span>Inondation</span>
          </span>
        );
      case 'route_bloquee':
        return (
          <span className={`inline-flex items-center rounded-lg bg-amber-50 text-amber-700 border border-amber-100 ${sizeClasses}`}>
            {showIcon && <Route className="w-3.5 h-3.5 text-amber-600" />}
            <span>Route bloquée</span>
          </span>
        );
      case 'eau_stagnante':
        return (
          <span className={`inline-flex items-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 ${sizeClasses}`}>
            {showIcon && <Droplets className="w-3.5 h-3.5 text-emerald-600" />}
            <span>Eau stagnante</span>
          </span>
        );
      case 'alerte_sante':
        return (
          <span className={`inline-flex items-center rounded-lg bg-purple-50 text-purple-700 border border-purple-100 ${sizeClasses}`}>
            {showIcon && <Hospital className="w-3.5 h-3.5 text-purple-600" />}
            <span>Alerte santé</span>
          </span>
        );
      case 'moustique':
        return (
          <span className={`inline-flex items-center rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 ${sizeClasses}`}>
            {showIcon && <Bug className="w-3.5 h-3.5 text-indigo-600" />}
            <span>Moustiques</span>
          </span>
        );
    }
  }

  return null;
};
