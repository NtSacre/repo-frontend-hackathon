// DetailSignalement component
import React, { useState } from 'react';
import { Signalement } from '../../types';
import { StatusBadge } from '../../Composants/mairie/StatusBadge';
import { 
  ArrowLeft, 
  Waves, 
  Route, 
  Droplets, 
  Hospital, 
  Bug, 
  MapPin, 
  Clock, 
  Phone, 
  Wrench, 
  Truck, 
  MessageSquare, 
  Send, 
  CheckCircle2,
  Check,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';

interface DetailSignalementProps {
  signalement: Signalement;
  onBack: () => void;
  onTreat?: (id: string) => void;
  onAddNote?: (id: string, note: string) => void;
  onAssignTeam?: (id: string, team: string) => void;
}

export const DetailSignalement: React.FC<DetailSignalementProps> = ({
  signalement,
  onBack,
  onTreat,
  onAddNote,
  onAssignTeam
}) => {
  const [newNote, setNewNote] = useState('');
  const [selectedTeam, setSelectedTeam] = useState(signalement.assignedTeam || '');
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const getCategoryIcon = () => {
    switch (signalement.category) {
      case 'inondation':
        return <Waves className="w-7 h-7 text-violet-600" />;
      case 'route_bloquee':
        return <Route className="w-7 h-7 text-amber-600" />;
      case 'eau_stagnante':
        return <Droplets className="w-7 h-7 text-emerald-600" />;
      case 'alerte_sante':
        return <Hospital className="w-7 h-7 text-purple-600" />;
      case 'moustique':
        return <Bug className="w-7 h-7 text-indigo-600" />;
      default:
        return <Waves className="w-7 h-7 text-violet-600" />;
    }
  };

  const handleTreatClick = () => {
    if (onTreat) {
      onTreat(signalement.id);
      setActionSuccessMessage('Signalement marqué comme résolu avec succès !');
      setTimeout(() => setActionSuccessMessage(null), 4000);
    }
  };

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.trim() && onAddNote) {
      onAddNote(signalement.id, newNote.trim());
      setNewNote('');
    }
  };

  const handleAssign = (team: string) => {
    setSelectedTeam(team);
    if (onAssignTeam) {
      onAssignTeam(signalement.id, team);
      setActionSuccessMessage(`Équipe affectée : ${team}`);
      setTimeout(() => setActionSuccessMessage(null), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          id="btn-back-from-detail"
          type="button"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-700 hover:text-violet-700 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux signalements</span>
        </button>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-slate-400">Réf: {signalement.referenceNumber}</span>
          <StatusBadge status={signalement.status} size="md" />
        </div>
      </div>

      {/* Success Notification Alert */}
      {actionSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center space-x-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{actionSuccessMessage}</span>
        </div>
      )}

      {/* MAIN CARD: Incident Header & Overview */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Header section */}
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-violet-50 border border-violet-100 shadow-2xs">
              {getCategoryIcon()}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  {signalement.title}
                </h1>
              </div>
              <div className="text-base font-bold text-violet-700 mt-0.5 flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-violet-600" />
                {signalement.location}
              </div>
              <div className="text-xs text-slate-500 flex items-center mt-1">
                <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {signalement.timestamp}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <StatusBadge category={signalement.category} size="md" />
          </div>
        </div>

        {/* Large photo of the signalement */}
        <div className="relative aspect-video sm:aspect-21/9 w-full bg-slate-900 overflow-hidden">
          <img
            src={signalement.imageUrl}
            alt={signalement.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-semibold flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-violet-400" />
            <span>Photo transmise par le citoyen • Géolocalisation certifiée</span>
          </div>
          {signalement.waterLevelCm && (
            <div className="absolute top-3 right-3 bg-violet-700 text-white px-3 py-1 rounded-lg text-xs font-extrabold shadow-md">
              Hauteur estimée : ~{signalement.waterLevelCm} cm d’eau
            </div>
          )}
        </div>

        {/* Content Details: Description & Reporter */}
        <div className="p-6 space-y-6">
          {/* Section Description */}
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-violet-600 inline-block" />
              <span>Description</span>
            </h3>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-800 text-sm leading-relaxed font-medium">
              "{signalement.description}"
            </div>
          </div>

          {/* Section Signalé par */}
          <div className="p-5 rounded-2xl bg-violet-50/50 border border-violet-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Signalé par
              </h4>
              <div className="text-xl font-extrabold text-slate-900 mt-1 flex items-center space-x-2">
                <Phone className="w-5 h-5 text-violet-600" />
                <span>{signalement.reporterPhone}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {signalement.reportedBy} • Numéro citoyen vérifié
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <a
                href={`tel:${signalement.reporterPhone.replace(/\s+/g, '')}`}
                className="px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center space-x-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Appeler le citoyen</span>
              </a>
            </div>
          </div>

          {/* SECTION GESTION & INTERVENTION SUR LE TERRAIN (Sans Accepter / Rejeter) */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
              Gestion de l'intervention municipale
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Affectation d'équipe */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center space-x-1.5">
                  <Truck className="w-4 h-4 text-violet-600" />
                  <span>Équipe technique d'intervention</span>
                </label>
                <select
                  value={selectedTeam}
                  onChange={(e) => handleAssign(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer"
                >
                  <option value="">Sélectionner une équipe...</option>
                  <option value="Hydrocureur N°1 (Pikine)">Hydrocureur N°1 (Pikine)</option>
                  <option value="Brigade Motopompe 150m3">Brigade Motopompe 150m3</option>
                  <option value="Service Voirie & Curage">Service Voirie & Curage</option>
                  <option value="Service d’Hygiène">Service d’Hygiène (Désinfection)</option>
                  <option value="Sapeurs-Pompiers BNSP">Sapeurs-Pompiers BNSP</option>
                </select>
                {selectedTeam && (
                  <p className="text-[11px] text-emerald-700 font-semibold mt-2 flex items-center">
                    <Check className="w-3.5 h-3.5 mr-1" />
                    Équipe déployée sur site
                  </p>
                )}
              </div>

              {/* Traitement / Résolution */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-700 mb-1 flex items-center space-x-1.5">
                    <Wrench className="w-4 h-4 text-violet-600" />
                    <span>Statut du traitement</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {signalement.status === 'resolu' 
                      ? 'L’incident a été résolu et les travaux sont achevés.' 
                      : 'Marquer l’intervention comme achevée une fois les eaux évacuées ou la voirie rétablie.'}
                  </p>
                </div>

                {signalement.status !== 'resolu' ? (
                  <button
                    id="btn-detail-treat"
                    type="button"
                    onClick={handleTreatClick}
                    className="mt-3 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs hover:shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Marquer comme traité / résolu</span>
                  </button>
                ) : (
                  <div className="mt-3 py-2 px-3 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5">
                    <Check className="w-4 h-4" />
                    <span>Signalement traité</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

     

    
      
    </div>
  );
};
