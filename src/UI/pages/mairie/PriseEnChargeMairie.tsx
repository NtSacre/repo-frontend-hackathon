import React, { useState } from 'react';
import { ZoneARisque, NeighborhoodBroadcast } from '../../types';
import { 
  Megaphone, 
  Send, 
  CheckCircle2, 
  Users, 
  Smartphone, 
  Bell, 
  Clock, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';

interface PriseEnChargeMairieProps {
  zones: ZoneARisque[];
  broadcasts: NeighborhoodBroadcast[];
  onSendBroadcast: (broadcast: NeighborhoodBroadcast) => void;
}

export const PriseEnChargeMairie: React.FC<PriseEnChargeMairieProps> = ({
  zones,
  broadcasts,
  onSendBroadcast
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('pikine-nord');
  const [interventionCategory, setInterventionCategory] = useState<string>('pompage');
  const [priority, setPriority] = useState<'haute' | 'normale' | 'info'>('haute');
  const [title, setTitle] = useState<string>('Déploiement motopompes et hydrocureurs');
  const [message, setMessage] = useState<string>(
    'La Mairie informe que des motopompes et hydrocureurs sont en cours de pompage pour dégager les voiries et concessions à Pikine Nord.'
  );

  // Canaux
  const [smsActive, setSmsActive] = useState(true);
  const [pushActive, setPushActive] = useState(true);
  const [delegatesActive, setDelegatesActive] = useState(true);

  // Status
  const [isSending, setIsSending] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{ zone: string; count: number } | null>(null);

  const selectedZone = zones.find(z => z.id === selectedZoneId);
  const zoneName = selectedZoneId === 'all' ? 'Tout Dakar (Toutes communes)' : (selectedZone?.name || 'Quartier');

  // Estimation destinataires
  const countRecipients = () => {
    if (selectedZoneId === 'all') {
      const totalPop = zones.reduce((acc, z) => acc + z.populationEstimate, 0);
      return Math.round(totalPop * 0.4);
    }
    const pop = selectedZone ? selectedZone.populationEstimate : 45000;
    return Math.round(pop * 0.35);
  };

  // Modèles directs et concis
  const quickActions = [
    {
      id: 'pompage',
      label: 'Pompage & Motopompes',
      title: 'Déploiement motopompes et hydrocureurs',
      priority: 'haute' as const,
      getText: (zn: string) => `Prise en charge Mairie : Déploiement de motopompes et d'hydrocureurs à ${zn} pour l'évacuation rapide des eaux.`
    },
    {
      id: 'voirie',
      label: 'Sécurisation Voirie',
      title: 'Sécurisation des axes inondés et déviations',
      priority: 'haute' as const,
      getText: (zn: string) => `Alerte Mairie : Axes inondés balisés à ${zn}. Déviations en place, évitez les points bas.`
    },
    {
      id: 'sanitaire',
      label: 'Brigade Sanitaire',
      title: 'Traitement larvicide et désinfection',
      priority: 'normale' as const,
      getText: (zn: string) => `Mairie : Passage de la brigade d'hygiène à ${zn} pour le traitement larvicide des eaux stagnantes.`
    },
    {
      id: 'resolu',
      label: 'Fin d’intervention',
      title: 'Fin des opérations - Voies dégagées',
      priority: 'info' as const,
      getText: (zn: string) => `Mairie : Opérations de pompage terminées à ${zn}. Circulation et niveau d'eau rétablis.`
    }
  ];

  const handleSelectQuick = (action: typeof quickActions[0]) => {
    setInterventionCategory(action.id);
    setTitle(action.title);
    setPriority(action.priority);
    setMessage(action.getText(zoneName));
  };

  const handleSelectZone = (zId: string) => {
    setSelectedZoneId(zId);
    const z = zones.find(item => item.id === zId);
    const name = zId === 'all' ? 'Tout Dakar' : (z?.name || 'ce quartier');
    const act = quickActions.find(a => a.id === interventionCategory) || quickActions[0];
    setMessage(act.getText(name));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);
    const recipients = countRecipients();

    setTimeout(() => {
      const newBroadcast: NeighborhoodBroadcast = {
        id: `broad-${Date.now()}`,
        zoneId: selectedZoneId,
        zoneName: zoneName,
        title: title || 'Avis de prise en charge municipale',
        message: message,
        timestamp: 'À l’instant',
        interventionType: quickActions.find(a => a.id === interventionCategory)?.label || 'Intervention communale',
        channels: {
          sms: smsActive,
          pushApp: pushActive,
          delegates: delegatesActive,
          megaphones: false
        },
        recipientsCount: recipients,
        priority: priority,
        status: 'envoye'
      };

      onSendBroadcast(newBroadcast);
      setIsSending(false);
      setSuccessInfo({ zone: zoneName, count: recipients });

      setTimeout(() => {
        setSuccessInfo(null);
      }, 5000);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      {/* Header simple & direct */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-violet-700 text-white shadow-md shadow-violet-700/20">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Prise en charge par quartier
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Envoyez une notification directe aux résidents et délégués d'un secteur
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
          <Users className="w-4 h-4 text-violet-600" />
          <span>Destinataires ciblés : <strong className="text-violet-700 font-black">~{countRecipients().toLocaleString()}</strong></span>
        </div>
      </div>

      {/* Confirmation d'envoi */}
      {successInfo && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between animate-in fade-in duration-150">
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-xs sm:text-sm font-bold">
              Notification envoyée avec succès à <strong className="text-emerald-950">{successInfo.zone}</strong> ({successInfo.count.toLocaleString()} personnes notifiées).
            </div>
          </div>
          <span className="text-[11px] font-black uppercase text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
            Envoyé
          </span>
        </div>
      )}

      {/* Formulaire direct */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        {/* 1. Choix du Quartier */}
        <div>
          <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">
            1. Quartier cible
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {zones.map((z) => {
              const isSelected = selectedZoneId === z.id;
              const isHigh = z.riskLevel === 'eleve';
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleSelectZone(z.id)}
                  className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-violet-700 text-white border-violet-700 shadow-xs'
                      : isHigh
                      ? 'bg-red-50 text-red-800 border-red-200 hover:border-red-400'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{z.name}</span>
                  {isHigh && (
                    <span className={`w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-red-300' : 'bg-red-600'}`} />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleSelectZone('all')}
              className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                selectedZoneId === 'all'
                  ? 'bg-violet-700 text-white border-violet-700 shadow-xs'
                  : 'bg-violet-50 text-violet-800 border-violet-200 hover:bg-violet-100'
              }`}
            >
              <span>🚨 Tout Dakar</span>
            </button>
          </div>
        </div>

        {/* 2. Type d'intervention en 1 clic */}
        <div>
          <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-600" />
            <span>2. Motif de l'intervention (remplit automatiquement le message)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {quickActions.map((act) => {
              const isAct = interventionCategory === act.id;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => handleSelectQuick(act)}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                    isAct
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {act.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Titre et Urgence */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Titre du message
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Priorité
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setPriority('haute')}
                className={`py-2 rounded-xl text-xs font-extrabold text-center border cursor-pointer ${
                  priority === 'haute' ? 'bg-red-600 text-white border-red-600' : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                Urgent
              </button>
              <button
                type="button"
                onClick={() => setPriority('normale')}
                className={`py-2 rounded-xl text-xs font-bold text-center border cursor-pointer ${
                  priority === 'normale' ? 'bg-violet-700 text-white border-violet-700' : 'bg-violet-50 text-violet-700 border-violet-200'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setPriority('info')}
                className={`py-2 rounded-xl text-xs font-bold text-center border cursor-pointer ${
                  priority === 'info' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                Info
              </button>
            </div>
          </div>
        </div>

        {/* 4. Texte du message */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Texte de la notification
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-white resize-none leading-relaxed"
          />
        </div>

        {/* 5. Canaux & Bouton d'action */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4 text-xs font-bold text-slate-700">
            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={smsActive}
                onChange={(e) => setSmsActive(e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded"
              />
              <Smartphone className="w-3.5 h-3.5 text-slate-500" />
              <span>SMS</span>
            </label>

            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={pushActive}
                onChange={(e) => setPushActive(e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded"
              />
              <Bell className="w-3.5 h-3.5 text-slate-500" />
              <span>Push App</span>
            </label>

            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={delegatesActive}
                onChange={(e) => setDelegatesActive(e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded"
              />
              <Users className="w-3.5 h-3.5 text-slate-500" />
              <span>Délégués</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSending || !message.trim()}
            className={`px-6 py-3 rounded-xl font-black text-xs sm:text-sm text-white shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              isSending ? 'bg-slate-400' : priority === 'haute' ? 'bg-red-600 hover:bg-red-700 shadow-red-600/25' : 'bg-violet-700 hover:bg-violet-800 shadow-violet-700/25'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Diffuser à {zoneName}</span>
          </button>
        </div>
      </form>

      {/* Historique simple */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Historique des diffusions</span>
          </h3>
          <span className="text-xs text-slate-400">{broadcasts.length} envoyées</span>
        </div>

        <div className="divide-y divide-slate-100">
          {broadcasts.map((item) => (
            <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                    item.priority === 'haute' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-violet-50 text-violet-700 border border-violet-200'
                  }`}>
                    {item.zoneName}
                  </span>
                  <span className="font-bold text-slate-900">{item.title}</span>
                </div>
                <p className="text-slate-600 line-clamp-1">{item.message}</p>
              </div>

              <div className="flex items-center space-x-3 text-slate-400 text-[11px] shrink-0">
                <span>{item.timestamp}</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{item.recipientsCount.toLocaleString()} notifiés</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
