// DetailZoneARisque component
import React, { useState } from 'react';
import { ZoneARisque, Signalement, NeighborhoodBroadcast } from '../../types'; // type definitions
import { StatusBadge } from '../../Composants/mairie/StatusBadge';
import { SignalementCard } from '../../Composants/mairie/SignalementCard';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Waves, 
  Route, 
  Droplets, 
  Bug, 
  Hospital, 
  Map, 
  CheckCircle2, 
  Radio,
  Send,
  Megaphone,
  Sparkles,
  X
} from 'lucide-react';

interface DetailZoneARisqueProps {
  zone: ZoneARisque;
  signalements: Signalement[];
  onBack: () => void;
  onSelectSignalement: (sigId: string) => void;
  onNavigateToMap: () => void;
  onTreatSignalement?: (id: string, e: React.MouseEvent) => void;
  onSendBroadcast?: (broadcast: NeighborhoodBroadcast) => void;
}

export const DetailZoneARisque: React.FC<DetailZoneARisqueProps> = ({
  zone,
  signalements,
  onBack,
  onSelectSignalement,
  onNavigateToMap,
  onTreatSignalement,
  onSendBroadcast
}) => {
  const [alertSent, setAlertSent] = useState(false);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState(`Prise en charge municipale : ${zone.name}`);
  const [broadcastMessage, setBroadcastMessage] = useState(
    `La Mairie informe les habitants de ${zone.name} que des équipes d'intervention et des motopompes sont actives sur les points bas pour assurer l'écoulement des eaux pluviales.`
  );

  // Filter signalements for this zone
  const zoneSignalements = signalements.filter(s => s.zoneId === zone.id);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;

    if (onSendBroadcast) {
      const rec = Math.round(zone.populationEstimate * 0.38);
      onSendBroadcast({
        id: `broad-${Date.now()}`,
        zoneId: zone.id,
        zoneName: zone.name,
        title: broadcastTitle,
        message: broadcastMessage,
        timestamp: 'À l’instant',
        interventionType: 'Prise en charge municipale globale',
        channels: { sms: true, pushApp: true, delegates: true, megaphones: false },
        recipientsCount: rec,
        priority: zone.riskLevel === 'eleve' ? 'haute' : 'normale',
        status: 'envoye'
      });
    }

    setShowBroadcastModal(false);
    setAlertSent(true);
    setTimeout(() => setAlertSent(false), 5000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          id="btn-back-from-zone"
          type="button"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-700 hover:text-violet-700 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux zones</span>
        </button>

        <span className="text-xs font-semibold text-slate-500">
          Fiche Territoriale • {zone.commune}
        </span>
      </div>

      {/* Emergency broadcast feedback */}
      {alertSent && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center space-x-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Alerte SMS & Notification diffusée aux délégués de quartier de {zone.name} !</span>
        </div>
      )}

      {/* HEADER CARD: Zone name, badge, and last update */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {zone.name}
              </h1>
              <StatusBadge riskLevel={zone.riskLevel} size="lg" />
            </div>

            <div className="flex items-center space-x-2 text-xs text-slate-500 mt-2">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Dernière mise à jour : <strong>{zone.lastUpdate}</strong></span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setShowBroadcastModal(true)}
              className="px-3.5 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-extrabold transition-all shadow-sm cursor-pointer flex items-center space-x-1.5"
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>Diffuser prise en charge</span>
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
          {zone.description}
        </p>

        {/* Demographics and Resources */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-400 block text-[11px]">Population estimée</span>
            <span className="font-extrabold text-slate-900 text-sm sm:text-base">
              {zone.populationEstimate.toLocaleString()} habitants
            </span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-slate-400 block text-[11px]">Motopompes en service</span>
            <span className="font-extrabold text-violet-700 text-sm sm:text-base">
              {zone.motopompesActive} unités déployées
            </span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl col-span-2 sm:col-span-1">
            <span className="text-slate-400 block text-[11px]">Niveau de saturation</span>
            <span className="font-extrabold text-red-600 text-sm sm:text-base">
              {zone.riskLevel === 'eleve' ? 'Critique (85%)' : zone.riskLevel === 'moyen' ? 'Modéré (55%)' : 'Normal (20%)'}
            </span>
          </div>
        </div>
      </div>

      {/* ACTIVE SIGNALEMENTS IN THIS ZONE */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
          Signalements enregistrés dans la zone ({zoneSignalements.length})
        </h3>

        {zoneSignalements.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {zoneSignalements.map(sig => (
              <SignalementCard
                key={sig.id}
                signalement={sig}
                onSelect={onSelectSignalement}
                onTreat={onTreatSignalement}
              />
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 italic bg-white p-4 rounded-xl border border-slate-200">
            Aucun signalement en attente dans cette zone actuellement.
          </p>
        )}
      </div>

      {/* BOUTON PRINCIPAL EN BAS : Voir sur la carte */}
      <div className="pt-2">
        <button
          id="btn-see-on-map"
          type="button"
          onClick={onNavigateToMap}
          className="w-full py-4 px-6 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-extrabold text-base shadow-md shadow-violet-600/25 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2"
        >
          <Map className="w-5 h-5" />
          <span>Voir sur la carte interactive</span>
        </button>
      </div>

      {/* QUICK BROADCAST MODAL */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-violet-100 text-violet-700">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Diffuser aux habitants de {zone.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Avis officiel de prise en charge et consignes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre de l’avis communal
                </label>
                <input
                  type="text"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Message officiel (SMS & Push)
                </label>
                <textarea
                  rows={3}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white resize-none"
                />
              </div>

              <div className="p-3 bg-violet-50 rounded-xl text-xs text-violet-900 flex items-center justify-between">
                <span>Audience estimée : <strong>~{Math.round(zone.populationEstimate * 0.38).toLocaleString()} habitants</strong></span>
                <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded text-violet-700 border border-violet-200">SMS + Push</span>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-extrabold shadow-md shadow-violet-700/25 cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer la notification</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailZoneARisque;
