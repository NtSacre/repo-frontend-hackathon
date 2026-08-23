import React, { useState } from 'react';
import { AgentProfile } from '../../types';
import { 
  User, 
  Phone, 
  Mail, 
  Shield, 
  Bell, 
  Lock, 
  Sliders, 
  HelpCircle, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  BadgeCheck
} from 'lucide-react';

interface ProfileMairieProps {
  agent: AgentProfile;
  onUpdateProfile?: (updated: AgentProfile) => void;
}

export const ProfileMairie: React.FC<ProfileMairieProps> = ({
  agent,
  onUpdateProfile
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'notifications' | 'securite' | 'preferences' | 'aide'>('info');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [smsUrgentEnabled, setSmsUrgentEnabled] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      {/* HEADER CARD: Avatar & Role */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
        {/* Avatar */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-700 to-indigo-800 text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-violet-600/20 ring-4 ring-violet-50">
            <User className="w-12 h-12" />
          </div>
          <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {agent.name}
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
              <BadgeCheck className="w-3.5 h-3.5 mr-1" />
              Agent certifié
            </span>
          </div>

          <p className="text-sm font-bold text-violet-700 mt-1">
            Agent municipal • {agent.commune}
          </p>

          <p className="text-xs text-slate-500 mt-1">
            {agent.service} — Matricule : <span className="font-mono font-bold text-slate-700">{agent.matricule}</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-600">
            <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{agent.shift}</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>Poste opérationnel connecté</span>
            </div>
          </div>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center space-x-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Vos modifications ont été enregistrées avec succès.</span>
        </div>
      )}

      {/* TABS & SETTINGS SECTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Tab Menu */}
        <div className="space-y-1.5 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs h-fit">
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer text-left ${
              activeTab === 'info' ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Informations personnelles</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer text-left ${
              activeTab === 'notifications' ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notifications & Alertes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('securite')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer text-left ${
              activeTab === 'securite' ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Sécurité & Accès</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('preferences')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer text-left ${
              activeTab === 'preferences' ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Préférences</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('aide')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer text-left ${
              activeTab === 'aide' ? 'bg-violet-700 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Aide & Procédures</span>
          </button>

          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => alert('Session agent réinitialisée.')}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>

        {/* Tab Content Panel */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {activeTab === 'info' && (
            <form onSubmit={handleSave} className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Informations administratives
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Nom complet</label>
                  <input
                    type="text"
                    defaultValue={agent.name}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-bold mb-1">Rôle / Statut</label>
                  <input
                    type="text"
                    defaultValue={agent.role}
                    disabled
                    className="w-full px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-bold mb-1">Téléphone de service</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      defaultValue={agent.phone}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 font-bold mb-1">Email professionnel</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      defaultValue={agent.email}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 font-bold mb-1">Commune / Mairie</label>
                  <input
                    type="text"
                    defaultValue={agent.commune}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-bold mb-1">Matricule agent</label>
                  <input
                    type="text"
                    defaultValue={agent.matricule}
                    disabled
                    className="w-full px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-mono text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-violet-700 hover:bg-violet-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Canaux d’alerte et de notification
              </h3>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900">Alertes sonores en direct</div>
                    <div className="text-slate-500">Signaler immédiatement l'arrivée d'un nouveau cas critique</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={(e) => setNotificationsEnabled(e.target.checked)}
                    className="w-5 h-5 accent-violet-600 rounded cursor-pointer"
                  />
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900">Notifications SMS d'urgence</div>
                    <div className="text-slate-500">Recevoir un SMS lors d'un passage en Risque Élevé</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={smsUrgentEnabled}
                    onChange={(e) => setSmsUrgentEnabled(e.target.checked)}
                    className="w-5 h-5 accent-violet-600 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'securite' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Sécurité et authentification
              </h3>
              <p className="text-slate-600">
                Votre compte est protégé par l'authentification à deux facteurs municipale.
              </p>
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 font-semibold flex items-center space-x-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span>Niveau de sécurité : ÉLEVÉ • Session sécurisée SSL</span>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Préférences d’affichage
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <span>Actualisation automatique des cartes (30s)</span>
                  <span className="font-bold text-violet-700">Activée</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <span>Format d'heure</span>
                  <span className="font-bold text-slate-700">24 Heures (UTC/GMT)</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'aide' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Guide des procédures d'intervention
              </h3>
              <div className="space-y-2 text-slate-700 leading-relaxed">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 mb-1">1. Réception et consultation</div>
                  <span>Vérifiez la localisation et la photo géocodée transmise par le citoyen.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 mb-1">2. Déploiement des équipes</div>
                  <span>Affectez une équipe technique (motopompe, hydrocureur, voirie) selon la catégorie.</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 mb-1">3. Clôture du traitement</div>
                  <span>Marquez comme 'Traité / Résolu' une fois les opérations achevées sur site.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
