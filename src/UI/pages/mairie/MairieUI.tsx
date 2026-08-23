// Main Mairie UI Page Component
import React, { useState, useEffect } from 'react';
import { 
  ViewType, 
  Signalement, 
  ZoneARisque, 
  AgentProfile, 
  NotificationItem, 
  StatSummary,
  NeighborhoodBroadcast
} from '../../types';
import { 
  fetchDashboardStats, 
  fetchReports, 
  fetchZones, 
  fetchAgentProfile,
  updateAgentProfile,
  fetchBroadcasts,
  sendNeighborhoodBroadcast,
  fetchNotifications,
  updateReportStatus 
} from '../../../services/api';

import { MairieSidebar } from '../../Composants/mairie/MairieSidebar';
import { MairieTopbar } from '../../Composants/mairie/MairieTopbar';
import { MobileMenu } from '../../Composants/mairie/MobileMenu';

import { AccueilMairie } from './AccueilMairie';
import { SignalementsMairie } from './SignalementsMairie';
import { DetailSignalement } from './DetailSignalement';
import { ZonesARisque } from './ZonesARisque';
import { DetailZoneARisque } from './DetailZoneARisque';
import { PriseEnChargeMairie } from './PriseEnChargeMairie';
import { ProfileMairie } from './ProfileMairie';

export const MairieUI: React.FC = () => {
  // Navigation View State
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [selectedSignalementId, setSelectedSignalementId] = useState<string>('sig-001');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('pikine-nord');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Application Data States (Alimentés 100% via API backend)
  const [signalements, setSignalements] = useState<Signalement[]>([]);
  const [zones, setZones] = useState<ZoneARisque[]>([]);
  const [agent, setAgent] = useState<AgentProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [broadcasts, setBroadcasts] = useState<NeighborhoodBroadcast[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  // Stat summary
  const [stats, setStats] = useState<StatSummary>({
    signalementsRecents: 0,
    zonesARisque: 0,
    interventionsEnCours: 0,
    alertesCitoyennes: 0
  });

  // Fetch dynamic data from Backend NestJS on mount
  const loadBackendData = async () => {
    try {
      setLoading(true);
      const [statsData, reportsData, zonesData, profileData, broadcastsData, notifsData] = await Promise.all([
        fetchDashboardStats(),
        fetchReports(),
        fetchZones(),
        fetchAgentProfile(),
        fetchBroadcasts(),
        fetchNotifications()
      ]);

      if (statsData) setStats(statsData);
      if (reportsData) setSignalements(reportsData);
      if (zonesData) setZones(zonesData);
      if (profileData) setAgent(profileData);
      if (broadcastsData) setBroadcasts(broadcastsData);
      if (notifsData) setNotifications(notifsData);

      setIsBackendConnected(true);
    } catch (err) {
      console.error('Erreur lors du chargement des données API', err);
      setIsBackendConnected(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBackendData();
  }, []);

  // Navigation handlers
  const handleNavigate = (view: ViewType) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendBroadcast = async (newBroadcast: NeighborhoodBroadcast) => {
    setBroadcasts(prev => [newBroadcast, ...prev]);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `📢 Diffusion : ${newBroadcast.title}`,
        message: `${newBroadcast.recipientsCount.toLocaleString()} personnes notifiées à ${newBroadcast.zoneName}.`,
        timestamp: 'À l’instant',
        type: newBroadcast.priority === 'haute' ? 'urgent' : 'info',
        read: false
      },
      ...prev
    ]);

    try {
      await sendNeighborhoodBroadcast(newBroadcast);
    } catch (error) {
      console.error('Erreur lors de l’envoi de la diffusion au backend:', error);
    }
  };

  const handleUpdateProfile = async (updated: AgentProfile) => {
    setAgent(updated);
    try {
      await updateAgentProfile(updated);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil agent:', error);
    }
  };

  const handleSelectSignalement = (id: string) => {
    setSelectedSignalementId(id);
    setActiveView('detail-signalement');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectZone = (zoneId: string) => {
    setSelectedZoneId(zoneId);
    setActiveView('detail-zone');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Signalement Action Handlers
  const handleTreatSignalement = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    // Optimistic local update
    setSignalements(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          status: 'resolu',
          resolvedAt: "Aujourd'hui, à l'instant",
          notes: [...(s.notes || []), "Intervention traitée et résolue par les équipes municipales."]
        };
      }
      return s;
    }));

    // Async sync to Backend API
    try {
      await updateReportStatus(id, {
        status: 'resolu',
        notes: "Intervention traitée et résolue par les équipes municipales."
      });
      // Refresh stats
      const newStats = await fetchDashboardStats();
      setStats(newStats);
    } catch (error) {
      console.error('Erreur de synchronisation backend pour la résolution', error);
    }
  };

  const handleAddNote = async (id: string, note: string) => {
    setSignalements(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          notes: [...(s.notes || []), note]
        };
      }
      return s;
    }));

    try {
      await updateReportStatus(id, { notes: note });
    } catch (error) {
      console.error('Erreur d\'ajout de note au backend', error);
    }
  };

  const handleAssignTeam = async (id: string, team: string) => {
    setSignalements(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          assignedTeam: team,
          status: 'en_cours',
          notes: [...(s.notes || []), `Équipe assignée : ${team}`]
        };
      }
      return s;
    }));

    try {
      await updateReportStatus(id, {
        status: 'en_cours',
        assignedTeam: team,
        notes: `Équipe assignée : ${team}`
      });
      const newStats = await fetchDashboardStats();
      setStats(newStats);
    } catch (error) {
      console.error('Erreur d\'assignation d\'équipe au backend', error);
    }
  };

  const currentAgent: AgentProfile = agent || {
    name: 'Agent Municipal',
    role: 'Service municipal',
    service: 'Mairie',
    commune: 'Commune de Dakar',
    matricule: 'AGT-001',
    phone: '',
    email: '',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    shift: 'Garde municipale',
    badgeNumber: 'BDG-001'
  };

  // Find currently selected objects
  const currentSignalement = signalements.find(s => s.id === selectedSignalementId) || signalements[0];
  const currentZone = zones.find(z => z.id === selectedZoneId) || zones[0];

  // Counts for badges
  const newReportsCount = signalements.filter(s => s.status === 'nouveau').length;
  const highRiskZonesCount = zones.filter(z => z.riskLevel === 'eleve').length;

  // View Switcher
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <AccueilMairie
            stats={stats}
            signalements={signalements}
            zones={zones}
            onNavigate={handleNavigate}
            onSelectSignalement={handleSelectSignalement}
            onSelectZone={handleSelectZone}
            onTreatSignalement={handleTreatSignalement}
            onFilterByCategory={(cat) => {
              setCategoryFilter(cat);
              handleNavigate('signalements');
            }}
            isBackendConnected={isBackendConnected}
          />
        );

      case 'signalements':
        return (
          <SignalementsMairie
            signalements={signalements}
            onSelectSignalement={handleSelectSignalement}
            onTreatSignalement={handleTreatSignalement}
            initialCategoryFilter={categoryFilter}
            onClearCategoryFilter={() => setCategoryFilter(null)}
          />
        );

      case 'prise-en-charge':
        return (
          <PriseEnChargeMairie
            zones={zones}
            broadcasts={broadcasts}
            onSendBroadcast={handleSendBroadcast}
          />
        );

      case 'detail-signalement':
        return (
          <DetailSignalement
            signalement={currentSignalement}
            onBack={() => handleNavigate('signalements')}
            onTreat={handleTreatSignalement}
            onAddNote={handleAddNote}
            onAssignTeam={handleAssignTeam}
          />
        );

      case 'zones':
        return (
          <ZonesARisque
            zones={zones}
            onSelectZone={handleSelectZone}
          />
        );

      case 'detail-zone':
        return (
          <DetailZoneARisque
            zone={currentZone}
            signalements={signalements}
            onBack={() => handleNavigate('zones')}
            onSelectSignalement={handleSelectSignalement}
            onNavigateToMap={() => handleNavigate('dashboard')}
            onTreatSignalement={handleTreatSignalement}
            onSendBroadcast={handleSendBroadcast}
          />
        );

      case 'profile':
        return (
          <ProfileMairie
            agent={currentAgent}
            onUpdateProfile={handleUpdateProfile}
          />
        );

      default:
        return (
          <AccueilMairie
            stats={stats}
            signalements={signalements}
            zones={zones}
            onNavigate={handleNavigate}
            onSelectSignalement={handleSelectSignalement}
            onSelectZone={handleSelectZone}
            onTreatSignalement={handleTreatSignalement}
            onFilterByCategory={(cat) => {
              setCategoryFilter(cat);
              handleNavigate('signalements');
            }}
            isBackendConnected={isBackendConnected}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* 1. Desktop Fixed Sidebar */}
      <div className="hidden lg:block h-full">
        <MairieSidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          newReportsCount={newReportsCount}
          highRiskZonesCount={highRiskZonesCount}
        />
      </div>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* TopBar */}
        <MairieTopbar
          activeView={activeView}
          agent={currentAgent}
          notifications={notifications}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
          onSelectNotificationSignalement={handleSelectSignalement}
        />

        {/* Scrollable Main View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeView={activeView}
        onNavigate={handleNavigate}
        newReportsCount={newReportsCount}
        highRiskZonesCount={highRiskZonesCount}
        agent={currentAgent}
      />
    </div>
  );
};

export default MairieUI;
