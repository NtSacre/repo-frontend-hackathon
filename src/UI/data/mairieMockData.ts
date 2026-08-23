import { Signalement, ZoneARisque, AgentProfile, NotificationItem, NeighborhoodBroadcast } from '../types';

// Deprecated mock file - all data is now loaded dynamically from NestJS Backend API
export const INITIAL_ZONES: ZoneARisque[] = [];

export const INITIAL_SIGNALEMENTS: Signalement[] = [];

export const INITIAL_AGENT_PROFILE: AgentProfile = {
  name: 'Agent Municipal',
  role: 'Service municipal',
  service: 'Mairie',
  commune: 'Commune',
  matricule: 'AGT-000',
  phone: '',
  email: '',
  avatarUrl: '',
  shift: '',
  badgeNumber: ''
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export const INITIAL_BROADCASTS: NeighborhoodBroadcast[] = [];
