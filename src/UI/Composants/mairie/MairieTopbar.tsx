import React, { useState } from 'react';
import { ViewType, AgentProfile, NotificationItem } from '../../types';
import { 
  Menu, 
  Bell, 
  User, 
  Shield, 
  Check, 
  AlertTriangle, 
  Clock, 
  ChevronDown,
  MapPin,
  ExternalLink
} from 'lucide-react';

interface MairieTopbarProps {
  activeView: ViewType;
  agent: AgentProfile;
  notifications: NotificationItem[];
  onOpenMobileMenu: () => void;
  onNavigate: (view: ViewType) => void;
  onSelectNotificationSignalement?: (sigId: string) => void;
}

export const MairieTopbar: React.FC<MairieTopbarProps> = ({
  activeView,
  agent,
  notifications,
  onOpenMobileMenu,
  onNavigate,
  onSelectNotificationSignalement
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getViewDetails = () => {
    switch (activeView) {
      case 'dashboard':
        return { title: 'Tableau de bord de crise', subtitle: 'Surveillance pluviale & coordination des secours' };
      case 'signalements':
        return { title: 'Gestion des Signalements', subtitle: 'Remontées citoyens et opérations de voirie' };
      case 'zones':
        return { title: 'Cartographie des Zones à risque', subtitle: 'Secteurs sous haute surveillance inondation' };
      case 'prise-en-charge':
        return { title: 'Centre de Prise en charge', subtitle: 'Diffusion d’alertes & pompes actives' };
      case 'detail-zone':
        return { title: 'Fiche Détaillée du Secteur', subtitle: 'Analyse d’impact et points critiques' };
      case 'detail-signalement':
        return { title: 'Détail de l’Intervention', subtitle: 'Historique, traitement et affectation d’équipes' };
      case 'profile':
        return { title: 'Profil & Permanence Agent', subtitle: 'Paramètres de compte et matricule d’intervention' };
      default:
        return { title: 'Tableau de bord', subtitle: 'Ville de Dakar' };
    }
  };

  const details = getViewDetails();

  return (
    <header className="h-20 bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-md shadow-slate-200/40 transition-all">
      {/* Left section: Mobile Hamburger + Stately Title & Subtitle */}
      <div className="flex items-center space-x-4">
        <button
          id="btn-mobile-menu-toggle"
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2.5 rounded-2xl text-slate-700 hover:text-violet-900 hover:bg-violet-50 transition-all cursor-pointer border border-slate-200/60 shadow-2xs"
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none bg-gradient-to-r from-slate-900 via-violet-950 to-slate-800 bg-clip-text text-transparent">
            {details.title}
          </h2>
          <p className="text-xs font-medium text-slate-500 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-violet-600" />
            <span>{details.subtitle}</span>
          </p>
        </div>
      </div>

      {/* Right section: Notifications & Stately Agent Pill */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            id="btn-notifications-dropdown"
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-3 rounded-2xl text-slate-700 hover:text-violet-900 hover:bg-violet-50 transition-all cursor-pointer border border-slate-200/70 shadow-2xs group"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-slate-700 group-hover:scale-110 transition-transform" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-[10px] font-black shadow-md ring-2 ring-white animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Flyout */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-900/15 py-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-5 pb-3 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-slate-900 text-sm">Centre de Notifications</span>
                  <span className="bg-violet-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-xs">
                    {unreadCount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-violet-700 hover:underline font-bold cursor-pointer"
                >
                  Fermer
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400 font-medium">
                    Aucune nouvelle notification pour le moment.
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        if (notif.signalementId && onSelectNotificationSignalement) {
                          onSelectNotificationSignalement(notif.signalementId);
                          setShowNotifications(false);
                        }
                      }}
                      className={`p-4 hover:bg-violet-50/60 transition-all cursor-pointer ${
                        !notif.read ? 'bg-violet-50/30' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-xl shrink-0 ${
                          notif.type === 'urgent' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {notif.type === 'urgent' ? (
                            <AlertTriangle className="w-4 h-4" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-black text-slate-900">{notif.title}</div>
                          <div className="text-xs text-slate-600 mt-1 leading-snug">{notif.message}</div>
                          <div className="text-[10px] text-slate-400 mt-1.5 font-semibold flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {notif.timestamp}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-slate-100 text-center bg-slate-50/50 rounded-b-3xl">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('signalements');
                    setShowNotifications(false);
                  }}
                  className="text-xs font-black text-violet-700 hover:text-violet-900 cursor-pointer inline-flex items-center space-x-1"
                >
                  <span>Voir tous les signalements récents</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-8 w-px bg-slate-200 hidden sm:block" />

        {/* Agent Profile Trigger Card */}
        <div className="relative">
          <button
            id="btn-profile-dropdown"
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-3 p-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-slate-100/70 hover:bg-violet-50 border border-slate-200/70 transition-all cursor-pointer group text-left shadow-2xs"
          >
            <div className="relative">
              {agent.avatarUrl ? (
                <img
                  src={agent.avatarUrl}
                  alt={agent.name}
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-violet-600 shadow-sm"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-700 to-indigo-900 text-white flex items-center justify-center font-black text-sm shadow-md ring-2 ring-violet-200">
                  {agent.name ? agent.name.charAt(0) : 'A'}
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>

            <div className="hidden sm:block">
              <div className="text-xs font-black text-slate-900 group-hover:text-violet-900 transition-colors truncate max-w-[140px]">
                {agent.name}
              </div>
              <div className="text-[10px] font-bold text-violet-700 uppercase tracking-wider truncate max-w-[140px]">
                {agent.role || 'Agent Mairie'}
              </div>
            </div>

            <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block group-hover:text-slate-700 transition-transform" />
          </button>

          {/* Quick Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-900/15 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/60 rounded-t-3xl">
                <div className="font-black text-slate-900 text-sm">{agent.name}</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">{agent.service}</div>
                <div className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-violet-100 text-violet-900 mt-2">
                  {agent.matricule || 'AGT-DKR-2026'}
                </div>
              </div>

              <div className="py-2 px-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('profile');
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-violet-50 hover:text-violet-900 flex items-center space-x-2.5 cursor-pointer transition-colors"
                >
                  <User className="w-4 h-4 text-violet-600" />
                  <span>Mon Profil & Paramètres</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('dashboard');
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-violet-50 hover:text-violet-900 flex items-center space-x-2.5 cursor-pointer transition-colors"
                >
                  <Shield className="w-4 h-4 text-violet-600" />
                  <span>Poste de surveillance</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

