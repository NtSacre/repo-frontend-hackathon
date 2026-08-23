import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  id?: string;
  title: string;
  value: number | string;
  icon: LucideIcon;
  colorType: 'violet' | 'purple' | 'indigo' | 'rose' | 'amber' | 'emerald' | 'red';
  badgeLabel?: string;
  sublabel?: string;
  trend?: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  id,
  title,
  value,
  icon: Icon,
  colorType,
  badgeLabel,
  sublabel,
  trend,
  isActive = false,
  onClick
}) => {
  // Sophisticated visual color mapping with red, violet, and municipal accents
  const colorMap = {
    red: {
      bg: 'bg-white hover:bg-red-50/60',
      border: 'border-red-200',
      activeBorder: 'ring-2 ring-red-600 border-red-500 shadow-red-100',
      iconBg: 'bg-red-100 text-red-700',
      badgeBg: 'bg-red-50 text-red-700 border-red-200 font-bold',
      indicatorBg: 'bg-red-600',
      textColor: 'text-slate-900',
      valueColor: 'text-red-700 font-black',
      footerLink: 'text-red-600 group-hover:text-red-800'
    },
    rose: {
      bg: 'bg-white hover:bg-red-50/60',
      border: 'border-red-200',
      activeBorder: 'ring-2 ring-red-600 border-red-500 shadow-red-100',
      iconBg: 'bg-red-100 text-red-700',
      badgeBg: 'bg-red-50 text-red-700 border-red-200 font-bold',
      indicatorBg: 'bg-red-600',
      textColor: 'text-slate-900',
      valueColor: 'text-red-700 font-black',
      footerLink: 'text-red-600 group-hover:text-red-800'
    },
    violet: {
      bg: 'bg-white hover:bg-violet-50/50',
      border: 'border-violet-200/80',
      activeBorder: 'ring-2 ring-violet-600 border-violet-400 shadow-violet-100',
      iconBg: 'bg-violet-100 text-violet-700',
      badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
      indicatorBg: 'bg-violet-600',
      textColor: 'text-slate-900',
      valueColor: 'text-violet-700',
      footerLink: 'text-violet-600 group-hover:text-violet-800'
    },
    purple: {
      bg: 'bg-white hover:bg-purple-50/50',
      border: 'border-purple-200/80',
      activeBorder: 'ring-2 ring-purple-600 border-purple-400 shadow-purple-100',
      iconBg: 'bg-purple-100 text-purple-700',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
      indicatorBg: 'bg-purple-600',
      textColor: 'text-slate-900',
      valueColor: 'text-purple-700',
      footerLink: 'text-purple-600 group-hover:text-purple-800'
    },
    indigo: {
      bg: 'bg-white hover:bg-indigo-50/50',
      border: 'border-indigo-200/80',
      activeBorder: 'ring-2 ring-indigo-600 border-indigo-400 shadow-indigo-100',
      iconBg: 'bg-indigo-100 text-indigo-700',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      indicatorBg: 'bg-indigo-600',
      textColor: 'text-slate-900',
      valueColor: 'text-indigo-700',
      footerLink: 'text-indigo-600 group-hover:text-indigo-800'
    },
    amber: {
      bg: 'bg-white hover:bg-amber-50/50',
      border: 'border-amber-200/80',
      activeBorder: 'ring-2 ring-amber-600 border-amber-400 shadow-amber-100',
      iconBg: 'bg-amber-100 text-amber-700',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      indicatorBg: 'bg-amber-600',
      textColor: 'text-slate-900',
      valueColor: 'text-amber-700',
      footerLink: 'text-amber-600 group-hover:text-amber-800'
    },
    emerald: {
      bg: 'bg-white hover:bg-emerald-50/50',
      border: 'border-emerald-200/80',
      activeBorder: 'ring-2 ring-emerald-600 border-emerald-400 shadow-emerald-100',
      iconBg: 'bg-emerald-100 text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      indicatorBg: 'bg-emerald-600',
      textColor: 'text-slate-900',
      valueColor: 'text-emerald-700',
      footerLink: 'text-emerald-600 group-hover:text-emerald-800'
    }
  }[colorType];

  return (
    <button
      id={id || `stat-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
      type="button"
      onClick={onClick}
      className={`relative w-full text-left p-5 rounded-2xl border transition-all duration-200 shadow-2xs group cursor-pointer ${
        colorMap.bg
      } ${
        isActive ? colorMap.activeBorder : colorMap.border
      } hover:shadow-md hover:-translate-y-0.5`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <span className={`w-2.5 h-2.5 rounded-full ${colorMap.indicatorBg} inline-block animate-pulse`} />
          {badgeLabel && (
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${colorMap.badgeBg}`}>
              {badgeLabel}
            </span>
          )}
        </div>
        <div className={`p-2.5 rounded-xl ${colorMap.iconBg} transition-transform group-hover:scale-110 shadow-2xs`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4">
        <div className={`text-3xl sm:text-4xl font-black tracking-tight ${colorMap.valueColor}`}>
          {value}
        </div>
        <div className={`mt-1 font-extrabold text-base tracking-tight ${colorMap.textColor}`}>
          {title}
        </div>
        {sublabel && (
          <div className="mt-1 text-xs text-slate-500 font-medium">
            {sublabel}
          </div>
        )}
      </div>

      <div className={`mt-4 pt-3 border-t border-slate-100 flex items-center justify-end text-xs font-semibold ${colorMap.footerLink}`}>
        <span className="font-extrabold text-sm transition-transform group-hover:translate-x-1.5 flex items-center">→</span>
      </div>
    </button>
  );
};
