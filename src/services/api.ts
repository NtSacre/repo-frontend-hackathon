import { StatSummary, Signalement, ZoneARisque, AgentProfile, NeighborhoodBroadcast, NotificationItem } from '../UI/types';

const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3000';

/**
 * Récupère les statistiques globales du tableau de bord depuis l'API backend
 */
export async function fetchDashboardStats(): Promise<StatSummary> {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des stats backend:', error);
    return {
      signalementsRecents: 0,
      zonesARisque: 0,
      interventionsEnCours: 0,
      alertesCitoyennes: 0,
    };
  }
}

/**
 * Récupère la liste de tous les signalements depuis l'API backend
 */
export async function fetchReports(): Promise<Signalement[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/reports`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des signalements backend:', error);
    return [];
  }
}

/**
 * Récupère la liste des zones à risque depuis l'API backend
 */
export async function fetchZones(): Promise<ZoneARisque[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/zones`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des zones backend:', error);
    return [];
  }
}

/**
 * Mettre à jour le statut, l'équipe assignée ou les notes d'un signalement
 */
export async function updateReportStatus(
  id: string,
  updateData: { status?: string; notes?: string; assignedTeam?: string }
): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la mise à jour du signalement:', error);
    throw error;
  }
}

/**
 * Créer un nouveau signalement
 */
export async function createReport(reportData: Partial<Signalement>): Promise<Signalement> {
  try {
    const response = await fetch(`${API_BASE_URL}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reportData),
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la création du signalement:', error);
    throw error;
  }
}

/**
 * Récupérer le profil de l'agent municipal depuis l'API backend
 */
export async function fetchAgentProfile(): Promise<AgentProfile> {
  try {
    const response = await fetch(`${API_BASE_URL}/users/profile`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération du profil agent backend:', error);
    return {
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
  }
}

/**
 * Mettre à jour le profil de l'agent municipal
 */
export async function updateAgentProfile(updatedProfile: Partial<AgentProfile>): Promise<AgentProfile> {
  try {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProfile),
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur de mise à jour du profil agent:', error);
    throw error;
  }
}

/**
 * Récupérer les diffusions de quartier
 */
export async function fetchBroadcasts(): Promise<NeighborhoodBroadcast[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/broadcasts`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des diffusions backend:', error);
    return [];
  }
}

/**
 * Envoyer une diffusion de quartier
 */
export async function sendNeighborhoodBroadcast(broadcastData: Partial<NeighborhoodBroadcast>): Promise<NeighborhoodBroadcast> {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/broadcasts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(broadcastData),
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de l’envoi de la diffusion:', error);
    throw error;
  }
}

/**
 * Récupérer les notifications municipales
 */
export async function fetchNotifications(): Promise<NotificationItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/notifications`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des notifications backend:', error);
    return [];
  }
}
