import React, { useState } from 'react';
import { ViewType } from '../../types';
import { 
  LayoutDashboard, 
  FileText, 
  MapPinned, 
  User, 
  Building2, 
  Radio, 
  Shield, 
  ChevronRight,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Activity
} from 'lucide-react';

interface MairieSidebarProps {
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
  newReportsCount: number;
  highRiskZonesCount: number;
  onLogout?: () => void;
}

export const MairieSidebar: React.FC<MairieSidebarProps> = ({
  activeView,
  onNavigate,
  newReportsCount,
  highRiskZonesCount,
  onLogout
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const menuItems: {
    id: ViewType;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
    badgeColor?: string;
  }[] = [
    {
      id: 'dashboard',
      label: 'Tableau de bord',
      icon: LayoutDashboard
    },
    {
      id: 'signalements',
      label: 'Signalements',
      icon: FileText,
      badge: newReportsCount,
      badgeColor: 'bg-violet-600 text-white'
    },
    {
      id: 'zones',
      label: 'Zones à risque',
      icon: MapPinned,
      badge: highRiskZonesCount,
      badgeColor: 'bg-rose-600 text-white'
    },
    {
      id: 'profile',
      label: 'Profil Agent',
      icon: User
    }
  ];

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      onNavigate('dashboard');
    }
  };

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-72'} bg-white border-r border-slate-200/90 h-full flex flex-col justify-between select-none shrink-0 shadow-lg shadow-slate-200/30 transition-all duration-300 ease-in-out relative z-20`}>
      <div>
        {/* Header Branding & Collapse Toggle Button */}
        <div className={`p-4 sm:p-6 border-b border-slate-100 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!isCollapsed && (
            <div className="flex items-center space-x-3.5 overflow-hidden">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-700 via-violet-800 to-indigo-950 text-white flex items-center justify-center shadow-lg shadow-violet-700/30 ring-1 ring-white/30 shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="overflow-hidden whitespace-nowrap">
                <h1 className="font-black text-slate-900 text-base tracking-tight leading-none truncate">
                  VILLE DE DAKAR
                </h1>
                <p className="text-[10px] font-black text-violet-700 mt-1 uppercase tracking-wider flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1.5 animate-pulse shrink-0" />
                  <span>PC Crise Municipale</span>
                </p>
              </div>
            </div>
          )}

          {/* Toggle Expand / Collapse Button */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Ouvrir le menu' : 'Fermer le menu'}
            className="p-2.5 rounded-2xl text-slate-500 hover:text-violet-900 hover:bg-violet-50 border border-slate-200/60 transition-all cursor-pointer shrink-0 shadow-2xs"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-5 h-5 text-violet-700" />
            ) : (
              <PanelLeftClose className="w-5 h-5 text-slate-600" />
            )}
          </button>
        </div>

        {/* System status pill */}
        {!isCollapsed ? (
          <div className="px-4 py-3 mx-4 my-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-violet-500/10 border border-emerald-500/30 text-xs text-slate-800 flex items-center justify-between shadow-2xs">
            <div className="flex items-center space-x-2 overflow-hidden">
              <Activity className="w-4 h-4 text-emerald-600 animate-pulse shrink-0" />
              <span className="font-black text-slate-900 truncate">Vigilance Active</span>
            </div>
            <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-xs shrink-0">
              24h/7
            </span>
          </div>
        ) : (
          <div className="flex justify-center my-4" title="Vigilance Active 24h/7">
            <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 shadow-2xs">
              <Activity className="w-4 h-4 animate-pulse" />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="px-3.5 space-y-2 mt-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id || 
              (activeView === 'detail-signalement' && item.id === 'signalements') ||
              (activeView === 'detail-zone' && item.id === 'zones');

            if (isCollapsed) {
              return (
                <button
                  key={item.id}
                  id={`sidebar-link-${item.id}`}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  title={item.label}
                  className={`w-full flex items-center justify-center p-3.5 rounded-2xl transition-all duration-200 cursor-pointer relative group ${
                    isActive
                      ? 'bg-gradient-to-br from-violet-700 via-violet-800 to-indigo-900 text-white shadow-lg shadow-violet-700/30 ring-1 ring-white/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-violet-50/80'
                  }`}
                >
                  <Icon className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform" />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-rose-600 ring-2 ring-white animate-pulse" />
                  )}
                </button>
              );
            }

            return (
              <button
                key={item.id}
                id={`sidebar-link-${item.id}`}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-700 via-violet-800 to-indigo-900 text-white shadow-xl shadow-violet-700/25 ring-1 ring-white/25 scale-[1.02]'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-violet-50/80 group'
                }`}
              >
                <div className="flex items-center space-x-3.5 overflow-hidden">
                  <div className={`p-1.5 rounded-xl transition-all ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-violet-100 group-hover:text-violet-700'
                  }`}>
                    <Icon className="w-5 h-5 shrink-0" />
                  </div>
                  <span className="tracking-tight truncate">{item.label}</span>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-xs font-black px-2.5 py-0.5 rounded-full shadow-xs ring-2 ${
                        isActive ? 'bg-white text-violet-900 ring-white/30' : `${item.badgeColor} ring-white`
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-5 h-5 text-violet-200" />}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Card & Logout Button */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/60 space-y-3">
        {!isCollapsed ? (
          <>
            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-800 flex items-center justify-center shrink-0 font-bold">
                <Shield className="w-5 h-5 text-violet-700" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-black text-slate-900 truncate">
                  Mairie de Dakar
                </div>
                <div className="text-[11px] font-semibold text-slate-500 truncate">
                  Cellule de surveillance
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              id="sidebar-btn-logout"
              type="button"
              onClick={handleLogoutClick}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-black text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition-all cursor-pointer group border border-transparent hover:border-rose-200/60 shadow-2xs"
            >
              <div className="flex items-center space-x-3">
                <LogOut className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform shrink-0" />
                <span>Déconnexion</span>
              </div>
            </button>
          </>
        ) : (
          <button
            id="sidebar-btn-logout-collapsed"
            type="button"
            onClick={handleLogoutClick}
            title="Déconnexion"
            className="w-full flex items-center justify-center p-3.5 rounded-2xl text-rose-600 hover:bg-rose-50 transition-all cursor-pointer shadow-2xs"
          >
            <LogOut className="w-5 h-5 text-rose-600" />
          </button>
        )}
      </div>
    </aside>
  );
};

