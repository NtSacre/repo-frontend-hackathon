// Mairie module type definitions
export type ViewType = 'dashboard' | 'signalements' | 'prise-en-charge' | 'detail-signalement' | 'zones' | 'detail-zone' | 'profile';

export type SignalementStatus = 'nouveau' | 'en_cours' | 'resolu' | 'rejete';

export type RiskLevel = 'eleve' | 'moyen' | 'faible';

export type SignalementCategory = 'inondation' | 'route_bloquee' | 'eau_stagnante' | 'alerte_sante' | 'moustique' | 'moustiques';

export interface Signalement {
  id: string;
  referenceNumber: string;
  category: SignalementCategory;
  title: string;
  location: string;
  zoneId: string;
  zoneName: string;
  timestamp: string;
  status: SignalementStatus;
  description: string;
  reportedBy: string;
  reporterPhone: string;
  imageUrl?: string;
  severity: RiskLevel;
  waterLevelCm?: number;
  coordinates: { lat: number; lng: number };
  notes?: string[];
  assignedTeam?: string;
  acceptedAt?: string;
  resolvedAt?: string;
}

export interface ZoneARisque {
  id: string;
  name: string;
  commune: string;
  riskLevel: RiskLevel;
  lastUpdate: string;
  description: string;
  populationEstimate: number;
  motopompesActive: number;
  stats: {
    inondations: number;
    routesBloquees: number;
    eauxStagnantes: number;
    moustiques: number;
    alertesSante: number;
  };
  criticalPoints: string[];
  coordinates: {
    lat: number;
    lng: number;
    mapX?: number;
    mapY?: number;
  };
}

export interface AgentProfile {
  name: string;
  role: string;
  service: string;
  commune: string;
  matricule: string;
  phone: string;
  email: string;
  avatarUrl: string;
  shift: string;
  badgeNumber: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'urgent' | 'success' | 'info' | string;
  read: boolean;
  signalementId?: string;
}

export interface NeighborhoodBroadcast {
  id: string;
  zoneId: string;
  zoneName: string;
  title: string;
  message: string;
  timestamp: string;
  interventionType: string;
  channels: {
    sms: boolean;
    pushApp: boolean;
    delegates: boolean;
    megaphones: boolean;
  };
  recipientsCount: number;
  priority: 'haute' | 'moyenne' | 'faible' | string;
  status: 'envoye' | 'en_attente' | string;
}

export interface StatSummary {
  signalementsRecents: number;
  zonesARisque: number;
  interventionsEnCours: number;
  alertesCitoyennes: number;
}
