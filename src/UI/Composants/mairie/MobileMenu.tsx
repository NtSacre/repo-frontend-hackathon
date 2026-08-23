import React from 'react';
import { ViewType, AgentProfile } from '../../types';
import { 
  X, 
  LayoutDashboard, 
  FileText, 
  MapPinned, 
  User, 
  Building2, 
  Radio, 
  ChevronRight,
  LogOut
} from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
  newReportsCount: number;
  highRiskZonesCount: number;
  agent: AgentProfile;
  onLogout?: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeView,
  onNavigate,
  newReportsCount,
  highRiskZonesCount,
  agent,
  onLogout
}) => {
  if (!isOpen) return null;

  const handleSelect = (view: ViewType) => {
    onNavigate(view);
    onClose();
  };

  const navItems: {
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
      badgeColor: 'bg-red-600 text-white'
    },
    {
      id: 'profile',
      label: 'Profil Agent',
      icon: User
    }
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-200">
        <div>
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-violet-700 text-white flex items-center justify-center shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base tracking-tight leading-none">
                  MAIRIE / AGENT
                </h2>
                <span className="text-[11px] font-semibold text-violet-700 mt-1 block">
                  Surveillance Inondations
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status pill */}
          <div className="p-4">
            <div className="px-3 py-2 rounded-xl bg-violet-50 border border-violet-100 text-xs text-violet-900 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Radio className="w-3.5 h-3.5 text-violet-700 animate-pulse" />
                <span className="font-bold">Cellule de Crise Active</span>
              </div>
              <span className="text-[10px] font-bold bg-violet-200 text-violet-900 px-1.5 py-0.5 rounded">
                24/7
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id ||
                (activeView === 'detail-signalement' && item.id === 'signalements') ||
                (activeView === 'detail-zone' && item.id === 'zones');

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-violet-700 text-white shadow-md shadow-violet-600/20'
                      : 'text-slate-700 hover:bg-violet-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white text-violet-800' : item.badgeColor
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-violet-200' : 'text-slate-400'}`} />
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer with agent info & Logout */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-violet-700 text-white flex items-center justify-center font-bold text-sm">
              <User className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-slate-900 truncate">
                {agent.name}
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {agent.role}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (onLogout) onLogout();
              onClose();
            }}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 text-xs font-extrabold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-red-600" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </div>
  );
};
